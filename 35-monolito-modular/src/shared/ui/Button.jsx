export function Button({ children, variant = 'primary', className = '', ...props }) {
  const cls = variant === 'danger' ? 'danger' : variant === 'secondary' ? 'secondary' : '';
  return <button className={cls} {...props}>{children}</button>;
}
