import './Chip.css'

function Chip({ label, selected = false, variant = 'filter', onClick }) {
  const classes = ['chip', `chip--${variant}`]
  if (selected) classes.push('chip--selected')
  return (
    <button type="button" className={classes.join(' ')} aria-pressed={selected} onClick={onClick}>
      {label}
    </button>
  )
}

export default Chip
