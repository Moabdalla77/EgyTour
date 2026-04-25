function LoadingState({ label = "Loading", fullScreen = false }) {
  return (
    <div className={`loading-state${fullScreen ? " loading-state--screen" : ""}`}>
      <div className="loading-state__spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}

export default LoadingState;
