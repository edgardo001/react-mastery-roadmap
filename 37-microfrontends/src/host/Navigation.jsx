export function Navigation({ current, onNavigate }) {
  const items = ['dashboard', 'users', 'products'];

  return (
    <nav>
      {items.map(item => (
        <button key={item} className={current === item ? 'active' : ''} onClick={() => onNavigate(item)}>
          {item.charAt(0).toUpperCase() + item.slice(1)}
        </button>
      ))}
    </nav>
  );
}
