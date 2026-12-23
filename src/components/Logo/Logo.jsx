import './Logo.css'

function Logo({ size = 'md' }) {
  return (
    <span className={`logo logo--${size}`} aria-label="לוגו Baby Step">
      <svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
        <g transform="rotate(-10 12 17)">
          <path d="M12.2 12.5c2 0 3.2 1.6 3 3.8-.2 1.8-.9 3.2-.7 4.7.2 1.2.6 2.1.2 3.1-.4 1-1.6 1.5-2.7 1.4-1.2-.1-2.1-.9-2.2-2.2-.1-1.3.4-2.4.2-4-.2-1.7-1.1-3.1-.7-4.8.3-1.2 1.4-2 2.9-2z" />
          <circle cx="9.1" cy="10.6" r="1.05" />
          <circle cx="10.9" cy="9.6" r="0.95" />
          <circle cx="12.7" cy="9.4" r="0.9" />
          <circle cx="14.4" cy="9.8" r="0.8" />
          <circle cx="15.8" cy="10.6" r="0.7" />
        </g>
        <g transform="rotate(10 24 20)">
          <path d="M23.8 14.5c-2 0-3.2 1.6-3 3.8.2 1.8.9 3.2.7 4.7-.2 1.2-.6 2.1-.2 3.1.4 1 1.6 1.5 2.7 1.4 1.2-.1 2.1-.9 2.2-2.2.1-1.3-.4-2.4-.2-4 .2-1.7 1.1-3.1.7-4.8-.3-1.2-1.4-2-2.9-2z" />
          <circle cx="26.9" cy="12.6" r="1.05" />
          <circle cx="25.1" cy="11.6" r="0.95" />
          <circle cx="23.3" cy="11.4" r="0.9" />
          <circle cx="21.6" cy="11.8" r="0.8" />
          <circle cx="20.2" cy="12.6" r="0.7" />
        </g>
      </svg>
    </span>
  )
}

export default Logo
