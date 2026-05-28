# 21 — TypeScript + React

TypeScript lleva React a otro nivel: detección de errores en tiempo de compilación, autocompletado inteligente, y documentación viva del código. Aprenderás a tipar props, hooks, eventos, contextos y custom hooks con genéricos. También verás tipos avanzados como Omit, Pick, Partial y patrones de componentes genéricos.

## Instalación

```bash
npm create vite@latest . -- --template react-ts
```

## Tipado de props

```tsx
// Interfaces vs Types — usa interface por defecto, type cuando necesites uniones
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button = ({ variant = 'primary', size = 'md', children, ...props }: ButtonProps) => {
  return <button className={`btn ${variant} ${size}`} {...props}>{children}</button>;
};
```

## Tipado de hooks

```tsx
// useState con inferencia (no necesita tipo explícito)
const [count, setCount] = useState(0); // type: number

// useState con tipo explícito
const [user, setUser] = useState<User | null>(null);

// useRef
const inputRef = useRef<HTMLInputElement>(null);
const divRef = useRef<HTMLDivElement>(null);

// useEffect (tipado implícito)
useEffect(() => {
  // ...
}, []);
```

## Tipado de eventos

```tsx
// Eventos de formulario
const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

// Eventos de mouse
const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {};
const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {};

// Eventos de teclado
const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter') { /* ... */ }
};
```

## Tipado de context

```tsx
interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

## Tipado de custom hooks

```tsx
interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const useFetch = <T,>(url: string): UseFetchResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // ...

  return { data, loading, error };
};

// Uso — el tipo se infiere
interface User { id: number; name: string; email: string; }
const { data: users } = useFetch<User[]>('/api/users');
```

## Genéricos en componentes

```tsx
interface ListProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string | number;
}

const List = <T,>({ items, renderItem, keyExtractor }: ListProps<T>) => (
  <ul>
    {items.map((item, index) => (
      <li key={keyExtractor(item)}>{renderItem(item, index)}</li>
    ))}
  </ul>
);

// Uso
<List
  items={users}
  keyExtractor={(user) => user.id}
  renderItem={(user) => <span>{user.name}</span>}
/>
```

## Tipado de props con children

```tsx
interface Props {
  children: React.ReactNode;            // cualquier cosa renderizable
  // children: React.ReactElement;      // solo un elemento JSX
  // children: React.ReactElement[];    // solo array de elementos
  // children: (data: T) => ReactNode;  // render prop
}
```

## Tipado avanzado: Omit, Pick, Partial

```tsx
interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

// Para crear usuario (sin id ni createdAt)
type CreateUserDto = Omit<User, 'id' | 'createdAt'>;

// Para editar (todos opcionales)
type UpdateUserDto = Partial<CreateUserDto>;

// Solo algunos campos
type UserBasic = Pick<User, 'id' | 'name'>;
```

## Proyecto

Migra el proyecto completo de JSX a TSX:
- Tipado de todas las props
- Tipado de contextos (AuthContext, ThemeContext)
- Tipado de hooks custom (genéricos)
- Tipado del store de Zustand
- Tipado de las respuestas de API
- Tipado del router (params, loader data)

## Ejercicios

1. Crea tipos para todas las respuestas de API (`ApiResponse<T>`, `PaginatedResponse<T>`)
2. Implementa un HOC (High Order Component) tipado con genéricos
3. Tipifica el interceptor de axios con tipos genéricos
4. Crea un tipo `DeepPartial<T>` que haga opcionales todas las propiedades anidadas
5. Implementa type guards para diferenciar tipos de errores

## Cómo ejecutar

```bash
cd 22-typescript-react
npm install
npm run dev
```

Abre http://localhost:5173. Todo el código está en TypeScript (.tsx).
