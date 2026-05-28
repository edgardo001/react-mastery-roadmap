# 19 — TanStack Query (React Query) Avanzado

TanStack Query es la librería estándar para manejar estado del servidor. Aprenderás conceptos avanzados: staleTime y cacheTime estratégicos, paginación con keepPreviousData, infinite scroll con useInfiniteQuery, optimistic updates con rollback, prefetching predictivo, queries dependientes, y persistencia de caché.

Manejo de estado del servidor: caching, sincronización, re-fetch, mutations.

## Conceptos clave

| Concepto | Descripción |
|----------|-------------|
| `queryKey` | Identificador único del cache (array) |
| `queryFn` | Función que retorna la promesa de datos |
| `staleTime` | Tiempo antes de considerar datos obsoletos |
| `cacheTime` | Tiempo que los datos permanecen en cache |
| `queryClient` | Cliente global: invalidar, prefetch, reset |

## Estrategias de staleTime

```jsx
// Datos que casi nunca cambian
useQuery({ queryKey: ['countries'], queryFn: fetchCountries, staleTime: Infinity });

// Datos que pueden cambiar moderadamente
useQuery({ queryKey: ['users'], queryFn: fetchUsers, staleTime: 1000 * 60 * 5 }); // 5 min

// Datos en tiempo real
useQuery({ queryKey: ['notifications'], queryFn: fetchNotifications, staleTime: 0 });
```

## Paginación con keepPreviousData

```jsx
const [page, setPage] = useState(0);

const { data, isPreviousData } = useQuery({
  queryKey: ['users', page],
  queryFn: () => fetchUsers(page),
  keepPreviousData: true, // mantiene datos anteriores mientras carga la siguiente página
});
```

## Infinite Scroll

```jsx
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ['users'],
  queryFn: ({ pageParam = 1 }) => fetchUsers(pageParam),
  getNextPageParam: (lastPage) => lastPage.nextPage ?? undefined,
});

// En el componente
<button onClick={fetchNextPage} disabled={!hasNextPage}>
  {isFetchingNextPage ? 'Cargando...' : hasNextPage ? 'Cargar más' : 'No hay más'}
</button>
```

## Mutations con optimistiс update

```jsx
const mutation = useMutation({
  mutationFn: (newUser) => api.post('/users', newUser),

  // Optimistic update: actualizar UI antes de la respuesta del server
  onMutate: async (newUser) => {
    await queryClient.cancelQueries({ queryKey: ['users'] });
    const previous = queryClient.getQueryData(['users']);
    queryClient.setQueryData(['users'], old => [...old, { ...newUser, id: 'temp' }]);
    return { previous };
  },

  // Rollback si falla
  onError: (err, newUser, context) => {
    queryClient.setQueryData(['users'], context.previous);
  },

  // Refetch para asegurar consistencia
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
});
```

## Prefetching

```jsx
// Precargar datos antes de navegar (hover en link)
const prefetchUsers = () => {
  queryClient.prefetchQuery({
    queryKey: ['users'],
    queryFn: () => api.get('/users'),
    staleTime: 1000 * 60,
  });
};

<Link to="/users" onMouseEnter={prefetchUsers}>Usuarios</Link>
```

## Queries dependientes

```jsx
const { data: user } = useQuery({
  queryKey: ['user', userId],
  queryFn: () => fetchUser(userId),
  enabled: !!userId, // no se ejecuta hasta que userId es truthy
});

const { data: posts } = useQuery({
  queryKey: ['posts', user?.id],
  queryFn: () => fetchPosts(user.id),
  enabled: !!user?.id, // depende de la query anterior
});
```

## Proyecto

Refactoriza el CRUD de usuarios para usar TanStack Query avanzado:
- Queries con staleTime configurable por tipo de dato
- Mutations con optimistic update
- Paginación con keepPreviousData
- Prefetching en hover de navegación
- Dependencia entre queries (cargar posts del usuario seleccionado)

## Ejercicios

1. Implementa un hook `useDebouncedQuery` para búsqueda con debounce
2. Implementa retry personalizado (3 intentos, con delay exponencial)
3. Implementa polling cada 30s para datos en tiempo real (`refetchInterval`)
4. Agrega indicador de "actualizando en background" (propiedad `isFetching`)
5. Implementa persistencia de cache en localStorage

## Cómo ejecutar

```bash
cd 20-react-query
npm install
npm run dev
```

Abre http://localhost:5173. Prueba las pestañas de paginación estándar e infinite scroll.
