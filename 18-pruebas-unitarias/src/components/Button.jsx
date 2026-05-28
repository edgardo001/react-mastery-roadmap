export default function Button({ children, onClick, disabled, variant = 'primary' }) {
  return (
    <button className={`btn btn-${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}
