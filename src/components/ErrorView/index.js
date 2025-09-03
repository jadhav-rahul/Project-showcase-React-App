import './index.css'

const ErrorView = ({onRetry}) => (
  <div className="error-view">
    <img
      src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
      alt="failure view"
      className="error-image"
    />
    <h1 className="error-title">Oops! Something Went Wrong</h1>
    <p className="error-message">
      We cannot seem to find the page you are looking for.
    </p>
    <button type="button" className="retry-button" onClick={onRetry}>
      Retry
    </button>
  </div>
)

export default ErrorView
