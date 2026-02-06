export default function Footer() {
  return (
    <footer style={{ padding: '2rem 0', textAlign: 'center', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', background: 'var(--surface)' }}>
      <div className="container">
        <p style={{ marginBottom: '0.5rem' }}>Copyright © 2026 Mohamed Lotfy Youssef</p>
        <a href="#hero" style={{ fontSize: '0.875rem', opacity: 0.7, textDecoration: 'none', color: 'var(--primary)' }}>Back to Top</a>
      </div>
    </footer>
  )
}
