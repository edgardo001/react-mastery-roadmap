export default function Pagination({ page, totalPages, total, pageSize, onPageChange, onPageSizeChange }) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="pagination">
      <div className="pagination-info">
        Mostrando {start}–{end} de {total} resultados
      </div>
      <div className="pagination-controls">
        <button disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Anterior</button>
        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
          let pageNum;
          if (totalPages <= 5) {
            pageNum = i + 1;
          } else if (page <= 3) {
            pageNum = i + 1;
          } else if (page >= totalPages - 2) {
            pageNum = totalPages - 4 + i;
          } else {
            pageNum = page - 2 + i;
          }
          return (
            <button key={pageNum} className={page === pageNum ? 'active' : ''} onClick={() => onPageChange(pageNum)}>
              {pageNum}
            </button>
          );
        })}
        <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)}>Siguiente</button>
      </div>
      <div className="page-size">
        <label>Filas:</label>
        <select value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))}>
          {[5, 10, 20, 50].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
    </div>
  );
}
