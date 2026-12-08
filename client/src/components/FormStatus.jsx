// Announced to screen readers. Success uses role=status, errors use role=alert.
export default function FormStatus({ status, message }) {
  if (!status || !message) return <div aria-live="polite" className="sr-only" />;
  const isError = status === 'error';
  return (
    <div
      className={`form-status ${isError ? 'is-error' : 'is-success'}`}
      role={isError ? 'alert' : 'status'}
    >
      {message}
    </div>
  );
}
