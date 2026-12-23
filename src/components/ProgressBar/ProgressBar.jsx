import './ProgressBar.css'

function ProgressBar({ stepLabel, percent }) {
  return (
    <div className="progress-bar">
      <div className="progress-bar__labels">
        <span className="progress-bar__step">{stepLabel}</span>
        <span className="progress-bar__percent">{percent}%</span>
      </div>
      <div
        className="progress-bar__track"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
