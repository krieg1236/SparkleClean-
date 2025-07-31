import React from 'react';
import './LoadingSpinner.css';

const LoadingSpinner = ({
  size = 'medium',
  message = 'Loading...',
  fullScreen = false,
  overlay = false
}) => {
  const spinnerClass = `loading-spinner ${size} ${fullScreen ? 'fullscreen' : ''} ${overlay ? 'overlay' : ''}`;

  return (
    <div className={spinnerClass}>
      <div className="spinner-container">
        <div className="spinner"></div>
        {message && <p className="loading-message">{message}</p>}
      </div>
    </div>
  );
};

export default LoadingSpinner;