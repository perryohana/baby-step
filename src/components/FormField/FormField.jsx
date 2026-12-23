import './FormField.css'

function FormField({ label, placeholder, required = false, icon, hint, type = 'text' }) {
  return (
    <label className="form-field">
      <span className="form-field__label">
        {label}
        {required && (
          <span className="form-field__required" aria-label="שדה חובה">
            {' '}
            *
          </span>
        )}
      </span>
      <span className="form-field__control">
        <input
          className="form-field__input"
          type={type}
          placeholder={placeholder}
          required={required}
        />
        {icon && (
          <span className="material-symbols-outlined form-field__icon" aria-hidden="true">
            {icon}
          </span>
        )}
      </span>
      {hint && <span className="form-field__hint">{hint}</span>}
    </label>
  )
}

export default FormField
