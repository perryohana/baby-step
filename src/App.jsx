// Temporary token check — replaced once real components are built.
const swatches = [
  { label: 'primary', color: 'var(--color-primary)', text: 'var(--color-on-primary)' },
  { label: 'secondary', color: 'var(--color-secondary)', text: 'var(--color-on-secondary)' },
  {
    label: 'secondary-container',
    color: 'var(--color-secondary-container)',
    text: 'var(--color-on-secondary-container)',
  },
  {
    label: 'surface-container',
    color: 'var(--color-surface-container)',
    text: 'var(--color-on-surface)',
  },
  { label: 'error', color: 'var(--color-error)', text: 'var(--color-on-error)' },
]

function App() {
  return (
    <main style={{ padding: 'var(--space-page-margin)' }}>
      <h1
        style={{
          fontFamily: 'var(--text-display-lg-font)',
          fontSize: 'var(--text-display-lg-size)',
          fontWeight: 'var(--text-display-lg-weight)',
          lineHeight: 'var(--text-display-lg-line-height)',
          letterSpacing: 'var(--text-display-lg-letter-spacing)',
          margin: 0,
        }}
      >
        Baby Step
      </h1>
      <p
        style={{
          fontFamily: 'var(--text-body-lg-font)',
          marginBlock: 'var(--space-gutter-lg)',
        }}
      >
        ברוכים הבאים! כאן מלווים אתכם צעד אחר צעד בשבועות הראשונים עם התינוק.
      </p>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 'var(--space-gutter-sm)',
        }}
      >
        {swatches.map((s) => (
          <div
            key={s.label}
            style={{
              background: s.color,
              color: s.text,
              borderRadius: 'var(--radius-md)',
              padding: 'var(--space-gutter-md)',
              minWidth: '120px',
              fontFamily: 'var(--text-label-md-font)',
              fontSize: 'var(--text-label-md-size)',
              fontWeight: 'var(--text-label-md-weight)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            {s.label}
          </div>
        ))}
      </div>
    </main>
  )
}

export default App
