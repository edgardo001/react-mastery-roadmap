export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const classes = `btn btn-${variant} ${size !== 'md' ? `btn-${size}` : ''} ${className}`.trim();
  return <button className={classes} {...props}>{children}</button>;
}
