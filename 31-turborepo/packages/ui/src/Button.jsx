function Button({ children, ...props }) {
  return <button {...props} style={{ padding: '10px 20px', background: '#4a90d9', color: 'white', border: 'none', borderRadius: 6, cursor: 'pointer' }}>{children}</button>;
}
export default Button;
