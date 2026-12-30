import React from 'react'

export const AdminLogo: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '8px',
      }}
    >
      <img
        src="/images/logo-himatik.png"
        alt="Logo HIMATIK STMIK BMP"
        style={{
          width: '96px',
          height: '96px',
          objectFit: 'contain',
          filter: 'drop-shadow(0 4px 12px rgba(0, 147, 221, 0.28))',
        }}
      />
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '0.06em',
            color: 'inherit',
          }}
        >
          HIMATIK STMIK BMP
        </div>
        <div style={{ fontSize: '12px', opacity: 0.75 }}>
          Panel Administrasi Konten &amp; Organisasi
        </div>
      </div>
    </div>
  )
}

export default AdminLogo
