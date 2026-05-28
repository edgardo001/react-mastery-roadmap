function Card({ title, children }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 20, background: 'white', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      {title && <h2 style={{ marginTop: 0 }}>{title}</h2>}
      <div>{children}</div>
    </div>
  );
}
export default Card;
