import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useTable } from './hooks/useTable';
import DataTable from './components/DataTable';
import SearchBar from './components/SearchBar';
import Pagination from './components/Pagination';
import TableFilters from './components/TableFilters';

const queryClient = new QueryClient({
  defaultOptions: { queries: { refetchOnWindowFocus: false, retry: 1 } },
});

function TableDemo() {
  const table = useTable();

  return (
    <div className="container">
      <h1>Tabla Maestra</h1>
      <div className="toolbar">
        <SearchBar value={table.search} onChange={table.setSearch} />
        <TableFilters
          role={table.roleFilter}
          status={table.statusFilter}
          onRoleChange={table.setRoleFilter}
          onStatusChange={table.setStatusFilter}
        />
      </div>
      <DataTable
        columns={table.columns}
        data={table.data.data}
        sortField={table.sortField}
        sortDirection={table.sortDirection}
        onSort={table.toggleSort}
        isLoading={table.isLoading}
      />
      <Pagination
        page={table.data.page}
        totalPages={table.data.totalPages}
        total={table.data.total}
        pageSize={table.data.pageSize}
        onPageChange={table.setPage}
        onPageSizeChange={table.setPageSize}
      />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TableDemo />
    </QueryClientProvider>
  );
}
