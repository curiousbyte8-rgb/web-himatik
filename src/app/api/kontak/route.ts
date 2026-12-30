import config from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import { z } from 'zod'
import { checkMemoryRateLimit, hashClientIp } from '@/lib/rateLimit'

const contactSchema = z.object({
  namaPengirim: z
    .string()
    .trim()
    .min(2, 'Nama minimal 2 karakter.')
    .max(100, 'Nama maksimal 100 karakter.'),
  email: z
    .string()
    .trim()
    .email('Format email tidak valid.')
    .max(150, 'Email maksimal 150 karakter.'),
  subjek: z
    .string()
    .trim()
    .min(3, 'Subjek minimal 3 karakter.')
    .max(150, 'Subjek maksimal 150 karakter.'),
  isiPesan: z
    .string()
    .trim()
    .min(10, 'Pesan minimal 10 karakter.')
    .max(3000, 'Pesan maksimal 3000 karakter.'),
  // Field honeypot: harus kosong pada pengirim manusia
  website: z.string().optional().default(''),
  // Timestamp ms saat form dibuka di browser untuk deteksi pengiriman bot instan
  formStartedAt: z.number().optional(),
})

function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim()
    if (first) return first
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown'
}

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Format data tidak valid.' },
      { status: 400 },
    )
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    const firstError = parsed.error.errors[0]?.message || 'Input tidak valid.'
    return NextResponse.json(
      {
        ok: false,
        message: firstError,
        errors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    )
  }

  const data = parsed.data

  // Anti-spam 1: Honeypot terisi
  if (data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: 'Pesan berhasil dikirim.',
    })
  }

  // Anti-spam 2: Pengisian terlalu cepat (< 2 detik)
  if (typeof data.formStartedAt === 'number' && Date.now() - data.formStartedAt < 2000) {
    return NextResponse.json(
      { ok: false, message: 'Pengiriman terlalu cepat. Silakan periksa kembali pesan Anda.' },
      { status: 400 },
    )
  }

  // Anti-spam 3: Rate limit per IP hash (memori + cek database 15 menit terakhir)
  const ipHash = hashClientIp(extractClientIp(req))
  const memLimit = checkMemoryRateLimit(ipHash)
  if (!memLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Terlalu banyak percobaan. Silakan coba lagi dalam ${memLimit.retryAfterSeconds} detik.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(memLimit.retryAfterSeconds) },
      },
    )
  }

  try {
    const payload = await getPayload({ config })
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000).toISOString()

    const recentByIp = await payload.count({
      collection: 'pesan-masuk',
      overrideAccess: true,
      where: {
        and: [
          { ipHash: { equals: ipHash } },
          { createdAt: { greater_than_equal: fifteenMinutesAgo } },
        ],
      },
    })

    if (recentByIp.totalDocs >= 5) {
      return NextResponse.json(
        {
          ok: false,
          message: 'Batas pengiriman pesan tercapai. Silakan tunggu beberapa menit.',
        },
        { status: 429 },
      )
    }

    await payload.create({
      collection: 'pesan-masuk',
      overrideAccess: true,
      data: {
        namaPengirim: data.namaPengirim,
        email: data.email,
        subjek: data.subjek,
        isiPesan: data.isiPesan,
        statusBaca: 'belum_dibaca',
        ipHash,
      },
    })

    return NextResponse.json(
      { ok: true, message: 'Pesan Anda telah diterima dan hanya dapat dibaca oleh admin.' },
      { status: 201 },
    )
  } catch (error) {
    console.error('[api/kontak] Gagal menyimpan pesan masuk:', error)
    return NextResponse.json(
      { ok: false, message: 'Terjadi gangguan pada server saat menyimpan pesan.' },
      { status: 500 },
    )
  }
}
