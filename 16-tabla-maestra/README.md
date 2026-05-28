# 15 — Tabla Maestra: Ordenamiento, Paginación y Búsqueda

Las tablas de datos son el componente más común en aplicaciones empresariales. Aprenderás a construir una tabla reutilizable con búsqueda con debounce, ordenamiento por columnas, paginación configurable, selección de filas, y columna de acciones. Todo integrado con TanStack Query para manejo eficiente de datos del servidor.

Componente de tabla reutilizable con funcionalidades empresariales esenciales.

## Estructura del estado

```jsx
const [tableState, setTableState] = useState({
  data: [],
  total: 0,
  page: 1,
  pageSize: 10,
  search: "",
  sortField: "id",
  sortDirection: "asc",
  loading: false,
});
```

## Custom hook useTable

```jsx
const useTable = (fetchFn, initialParams = {}) => {
  const [params, setParams] = useState({
    page: 1,
    pageSize: 10,
    search: "",
    sortField: "id",
    sortDirection: "asc",
    ...initialParams,
  });

  const query = useQuery({
    queryKey: ['table', params],
    queryFn: () => fetchFn(params),
  });

  const debouncedSearch = useDebounce(params.search, 400);

  useEffect(() => {
    if (debouncedSearch !== params.search) {
      setParams(prev => ({ ...prev, search: debouncedSearch, page: 1 }));
    }
  }, [debouncedSearch]);

  const setPage = (page) => setParams(prev => ({ ...prev, page }));
  const setPageSize = (pageSize) => setParams(prev => ({ ...prev, pageSize, page: 1 }));
  const setSearch = (search) => setParams(prev => ({ ...prev, search }));
  const setSort = (field) => setParams(prev => ({
    ...prev,
    sortField: field,
    sortDirection: prev.sortField === field && prev.sortDirection === 'asc' ? 'desc' : 'asc',
  }));

  return {
    ...query,
    params,
    setPage,
    setPageSize,
    setSearch,
    setSort,
  };
};
```

## Componente DataTable

```jsx
const DataTable = ({ columns, data, total, params, onSort, onPageChange, loading }) => {
  const totalPages = Math.ceil(total / params.pageSize);

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} onClick={() => col.sortable && onSort(col.key)}>
                {col.label}
                {params.sortField === col.key && (
                  <span>{params.sortDirection === 'asc' ? ' ▲' : ' ▼'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={columns.length}>Cargando...</td></tr>
          ) : data.length === 0 ? (
            <tr><td colSpan={columns.length}>Sin resultados</td></tr>
          ) : (
            data.map(row => (
              <tr key={row.id}>
                {columns.map(col => (
                  <td key={col.key}>
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={params.page <= 1} onClick={() => onPageChange(params.page - 1)}>
          Anterior
        </button>
        <span>Página {params.page} de {totalPages}</span>
        <button disabled={params.page >= totalPages} onClick={() => onPageChange(params.page + 1)}>
          Siguiente
        </button>
      </div>
    </div>
  );
};
```

## Uso

```jsx
const columns = [
  { key: 'id', label: 'ID', sortable: true },
  { key: 'name', label: 'Nombre', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Rol', sortable: true },
  { key: 'actions', label: 'Acciones', render: (_, row) => <ActionsMenu row={row} /> },
];

const UserTable = () => {
  const { data, params, setSort, setPage, setSearch } = useTable(fetchUsers);

  return (
    <>
      <SearchBar value={params.search} onChange={setSearch} />
      <DataTable
        columns={columns}
        data={data?.items ?? []}
        total={data?.total ?? 0}
        params={params}
        onSort={setSort}
        onPageChange={setPage}
        loading={isLoading}
      />
    </>
  );
};
```

## Proyecto

Crea una tabla maestra completa con:
- Búsqueda con debounce (300ms)
- Ordenamiento por columnas (asc/desc)
- Paginación con selector de items por página (5, 10, 20, 50)
- Checkbox de selección múltiple
- Columna de acciones (editar/eliminar)
- Estados: loading, error, empty
- Total de registros encontrados

## Ejercicios

1. Agrega filtros avanzados (por rango de fechas, selects múltiples)
2. Implementa exportación a CSV
3. Agrega columnas personalizables (mostrar/ocultar)
4. Implementa vista móvil responsiva (cards en vez de tabla)
5. Agrega teclas de navegación (flechas para moverse entre filas)

## Cómo ejecutar

```bash
cd 16-tabla-maestra
npm install
npm run dev
```

Abre http://localhost:5173. La tabla usa datos simulados con 50+ registros.
