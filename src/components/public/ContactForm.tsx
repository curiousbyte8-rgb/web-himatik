'use client'

import { CheckCircle2, CornerDownLeft, Loader2, AlertCircle } from 'lucide-react'
import React, { useEffect, useState } from 'react'

type FieldErrors = Record<string, string[] | undefined>

export const ContactForm: React.FC = () => {
  const [namaPengirim, setNamaPengirim] = useState('')
  const [email, setEmail] = useState('')
  const [subjek, setSubjek] = useState('')
  const [isiPesan, setIsiPesan] = useState('')
  const [website, setWebsite] = useState('') // Honeypot anti-spam
  const [formStartedAt, setFormStartedAt] = useState<number | undefined>(undefined)

  const [submitting, setSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})

  useEffect(() => {
    setFormStartedAt(Date.now())
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setSuccessMsg(null)
    setErrorMsg(null)
    setFieldErrors({})

    try {
      const res = await fetch('/api/kontak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          namaPengirim,
          email,
          subjek,
          isiPesan,
          website,
          formStartedAt,
        }),
      })

      const json = (await res.json()) as {
        ok?: boolean
        message?: string
        errors?: FieldErrors
      }

      if (!res.ok || !json.ok) {
        setErrorMsg(json.message || 'Gagal mengirim pesan. Periksa kembali isian Anda.')
        if (json.errors) setFieldErrors(json.errors)
        return
      }

      setSuccessMsg(json.message || 'Pesan berhasil dikirim ke admin.')
      setNamaPengirim('')
      setEmail('')
      setSubjek('')
      setIsiPesan('')
      setFormStartedAt(Date.now())
    } catch {
      setErrorMsg('Koneksi bermasalah. Silakan coba lagi.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#DEDEDC] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-[#1F1A17]">
          Kirim Pesan ke Pengurus
        </h2>
        <p className="mt-1 text-sm text-[#1F1A17]/75">
          Pesan yang Anda kirim bersifat rahasia dan hanya dapat dibaca oleh admin.
        </p>
      </div>

      {/* Honeypot anti-spam: tersembunyi dari pengguna manusia */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="namaPengirim" className="block text-sm font-medium text-[#1F1A17]">
            Nama Lengkap <span className="text-[#0093DD]">*</span>
          </label>
          <input
            id="namaPengirim"
            name="namaPengirim"
            type="text"
            required
            minLength={2}
            maxLength={100}
            value={namaPengirim}
            onChange={(e) => setNamaPengirim(e.target.value)}
            placeholder="Nama Anda"
            className="mt-1.5 w-full rounded-md border border-[#DEDEDC] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#1F1A17] focus:border-[#0093DD] focus:outline-none focus:ring-2 focus:ring-[#0093DD]/20"
          />
          {fieldErrors.namaPengirim?.[0] && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.namaPengirim[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-[#1F1A17]">
            Alamat Email <span className="text-[#0093DD]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={150}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="mt-1.5 w-full rounded-md border border-[#DEDEDC] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#1F1A17] focus:border-[#0093DD] focus:outline-none focus:ring-2 focus:ring-[#0093DD]/20"
          />
          {fieldErrors.email?.[0] && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="subjek" className="block text-sm font-medium text-[#1F1A17]">
          Subjek <span className="text-[#0093DD]">*</span>
        </label>
        <input
          id="subjek"
          name="subjek"
          type="text"
          required
          minLength={3}
          maxLength={150}
          value={subjek}
          onChange={(e) => setSubjek(e.target.value)}
          placeholder="Topik pesan Anda"
          className="mt-1.5 w-full rounded-md border border-[#DEDEDC] bg-white px-3.5 py-2.5 min-h-[44px] text-sm text-[#1F1A17] focus:border-[#0093DD] focus:outline-none focus:ring-2 focus:ring-[#0093DD]/20"
        />
        {fieldErrors.subjek?.[0] && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.subjek[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="isiPesan" className="block text-sm font-medium text-[#1F1A17]">
          Isi Pesan <span className="text-[#0093DD]">*</span>
        </label>
        <textarea
          id="isiPesan"
          name="isiPesan"
          required
          rows={5}
          minLength={10}
          maxLength={3000}
          value={isiPesan}
          onChange={(e) => setIsiPesan(e.target.value)}
          placeholder="Tulis pertanyaan, saran, atau keperluan Anda..."
          className="mt-1.5 w-full rounded-md border border-[#DEDEDC] bg-white px-3.5 py-2.5 text-sm text-[#1F1A17] focus:border-[#0093DD] focus:outline-none focus:ring-2 focus:ring-[#0093DD]/20"
        />
        {fieldErrors.isiPesan?.[0] && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.isiPesan[0]}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-md border border-[#0093DD] bg-[#0093DD] px-6 py-3 min-h-[44px] text-sm font-semibold text-white shadow-[0_3px_0_0_#1F1A17] hover:bg-[#007bb9] disabled:opacity-60 transition-all cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Mengirim...</span>
          </>
        ) : (
          <>
            <span>Kirim Pesan</span>
            <span className="inline-flex items-center gap-1 rounded border border-white/30 bg-black/15 px-1.5 py-0.5 text-[11px] font-mono uppercase">
              Enter
              <CornerDownLeft className="h-3.5 w-3.5" />
            </span>
          </>
        )}
      </button>
    </form>
  )
}
