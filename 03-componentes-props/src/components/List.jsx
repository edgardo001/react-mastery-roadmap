const List = ({ items = [], renderItem }) => {
  if (!items.length) {
    return <p className="list-empty">No hay elementos</p>;
  }

  return (
    <ul className="list">
      {items.map((item, index) => (
        <li key={item.id ?? index} className="list-item">
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
};

export default List;
