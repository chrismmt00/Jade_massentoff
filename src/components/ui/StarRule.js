export default function StarRule({ className = "" }) {
  return (
    <div className={`star-rule ${className}`} aria-hidden="true">
      <svg viewBox="0 0 20 28" fill="currentColor">
        <path d="M10 0L11.6 12.4L20 14L11.6 15.6L10 28L8.4 15.6L0 14L8.4 12.4Z" />
      </svg>
    </div>
  );
}
