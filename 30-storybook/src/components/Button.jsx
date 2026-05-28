function Button({ variant = 'primary', size = 'md', disabled = false, loading = false, children, ...props }) {
  const className = `btn btn-${variant} btn-${size}` + (loading ? ' btn-loading' : '');
  return (
    <button className={className} disabled={disabled || loading} {...props}>
      {loading ? '⏳ ' : ''}{children}
    </button>
  );
}
export default Button;
