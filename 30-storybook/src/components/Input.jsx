function Input({ label, error, helperText, ...props }) {
  return (
    <div className="input-group">
      {label && <label>{label}</label>}
      <input className={error ? 'input-error' : ''} {...props} />
      {error && <p className="error-text">{error}</p>}
      {helperText && !error && <p className="helper-text">{helperText}</p>}
    </div>
  );
}
export default Input;
