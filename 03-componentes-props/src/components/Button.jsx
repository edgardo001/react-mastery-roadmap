const variants = {
  primary: { bg: '#38bdf8', color: '#0f172a' },
  secondary: { bg: '#334155', color: '#e2e8f0' },
  danger: { bg: '#ef4444', color: '#fff' },
  success: { bg: '#22c55e', color: '#0f172a' },
};

const Button = ({
  text = 'Click',
  color,
  onClick,
  variant = 'primary',
  disabled = false,
}) => {
  const variantStyle = variants[variant] || variants.primary;
  const style = {
    backgroundColor: color || variantStyle.bg,
    color: color ? '#fff' : variantStyle.color,
    padding: '0.6rem 1.5rem',
    border: 'none',
    borderRadius: '8px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontWeight: 600,
    fontSize: '0.9rem',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.2s',
  };

  return (
    <button style={style} onClick={onClick} disabled={disabled}>
      {text}
    </button>
  );
};

export default Button;
