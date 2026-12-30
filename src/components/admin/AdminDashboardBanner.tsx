import Link from 'next/link'
import React from 'react'

type BannerProps = {
  user?: {
    nama?: string
    email?: string
    peran?: string
  } | null
}

export const AdminDashboardBanner: React.FC<BannerProps> = ({ user }) => {
  const roleLabel = user?.peran === 'superadmin' ? 'Superadmin' : 'Editor'
  const isSuper = user?.peran === 'superadmin'

  return (
    <div
      style={{
        marginBottom: '24px',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #0093DD',
        backgroundColor: 'rgba(0, 147, 221, 0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 700 }}>
            Selamat datang{user?.nama ? `, ${user.nama}` : ''}
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '13px', opacity: 0.85 }}>
            Peran aktif: <strong>{roleLabel}</strong> —{' '}
            {isSuper
              ? 'Akses penuh ke seluruh data, manajemen pengguna admin, dan penghapusan pesan masuk.'
              : 'Akses pengelolaan konten publik (periode, divisi, pengurus, kegiatan, berita, galeri, profil) & pembacaan pesan masuk.'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <Link
            href="/admin/globals/profil-himpunan"
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              backgroundColor: '#0093DD',
              color: '#FFFFFF',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            Lengkapi Profil Himpunan
          </Link>
          <Link
            href="/"
            style={{
              padding: '8px 14px',
              borderRadius: '6px',
              border: '1px solid #DEDEDC',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
              color: 'inherit',
            }}
          >
            Lihat Website Publik
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboardBanner
