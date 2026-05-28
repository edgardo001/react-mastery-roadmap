import { useState } from 'react';

const ITEMS_PER_PAGE = 3;

const allItems = [
  { id: 1, text: 'Item 1 - Aprender los fundamentos de React' },
  { id: 2, text: 'Item 2 - Dominar componentes y props' },
  { id: 3, text: 'Item 3 - Gestionar estado con hooks' },
  { id: 4, text: 'Item 4 - Trabajar con efectos secundarios' },
  { id: 5, text: 'Item 5 - Formularios y validación' },
  { id: 6, text: 'Item 6 - React Router para navegación' },
  { id: 7, text: 'Item 7 - Consumo de APIs' },
  { id: 8, text: 'Item 8 - Testing de componentes' },
];

const Pagination = () => {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(allItems.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const currentItems = allItems.slice(start, start + ITEMS_PER_PAGE);

  return (
    <div className="pagination-section">
      <h3>Paginación Simple</h3>
      <div className="pagination-list">
        {currentItems.map(item => (
          <div key={item.id} className="pagination-item">{item.text}</div>
        ))}
      </div>
      <div className="pagination-controls">
        <button
          onClick={() => setPage(prev => Math.max(1, prev - 1))}
          disabled={page === 1}
        >
          ← Anterior
        </button>
        <span className="page-info">
          Página {page} de {totalPages}
        </span>
        <button
          onClick={() => setPage(prev => Math.min(totalPages, prev + 1))}
          disabled={page === totalPages}
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
};

export default Pagination;
