import { useState, useCallback, useMemo, useRef, useEffect } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { fetchUsers } from '../services/usersApi';

export function useTable() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortField, setSortField] = useState('id');
  const [sortDirection, setSortDirection] = useState('asc');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const debounceRef = useRef(null);

  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const queryKey = ['users', page, pageSize, debouncedSearch, sortField, sortDirection, roleFilter, statusFilter];

  const { data, isLoading, isError, error } = useQuery({
    queryKey,
    queryFn: () => fetchUsers({
      page, pageSize, search: debouncedSearch,
      sortField, sortDirection,
      role: roleFilter, status: statusFilter,
    }),
    placeholderData: keepPreviousData,
  });

  const toggleSort = useCallback((field) => {
    setSortField(prev => {
      if (prev === field) {
        setSortDirection(dir => dir === 'asc' ? 'desc' : 'asc');
        return prev;
      }
      setSortDirection('asc');
      return field;
    });
    setPage(1);
  }, []);

  const handlePageSizeChange = useCallback((newSize) => {
    setPageSize(newSize);
    setPage(1);
  }, []);

  const columns = useMemo(() => [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Rol', sortable: true },
    { key: 'status', label: 'Estado', sortable: true },
    { key: 'createdAt', label: 'Creado', sortable: true },
  ], []);

  return {
    page, setPage,
    pageSize, setPageSize: handlePageSizeChange,
    search, setSearch,
    sortField, sortDirection, toggleSort,
    roleFilter, setRoleFilter,
    statusFilter, setStatusFilter,
    columns,
    data: data || { data: [], total: 0, totalPages: 0, page: 1, pageSize: 10 },
    isLoading, isError, error,
  };
}
