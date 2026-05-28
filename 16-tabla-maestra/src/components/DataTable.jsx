export default function DataTable({ columns, data, sortField, sortDirection, onSort, isLoading }) {
  if (isLoading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>Cargando datos...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
        <p>No se encontraron usuarios</p>
      </div>
    );
  }

  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col.key} onClick={col.sortable ? () => onSort(col.key) : undefined}>
              {col.label}
              {col.sortable && (
                <span className="sort-icon">
                  {sortField === col.key ? (sortDirection === 'asc' ? '▲' : '▼') : '⇅'}
                </span>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map(user => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td><span className={`badge ${user.role}`}>{user.role}</span></td>
            <td><span className={`badge ${user.status}`}>{user.status}</span></td>
            <td>{user.createdAt}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
