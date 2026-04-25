function EmptyState({ title, description, action }) {
  return (
    <div className="message-card">
      <h2>{title}</h2>
      <p>{description}</p>
      {action}
    </div>
  );
}

export default EmptyState;
