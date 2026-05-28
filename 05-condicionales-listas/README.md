# 05 — Renderizado Condicional y Listas

En toda aplicación necesitas mostrar u ocultar elementos según condiciones y renderizar listas de datos. Aprenderás las técnicas de renderizado condicional (if, ternario, &&), cómo transformar arrays con map para generar JSX, la importancia de la prop key, y cómo combinar filter + map para listas dinámicas.

## Renderizado Condicional

### if/else (fuera del JSX)
```jsx
const Saludo = ({ usuario }) => {
  if (!usuario) return <p>Inicia sesión</p>;
  return <p>Bienvenido {usuario.nombre}</p>;
};
```

### Ternario `cond ? expr1 : expr2`
```jsx
return (
  <div>
    {usuario ? <Dashboard /> : <Login />}
  </div>
);
```

### && (AND lógico)
```jsx
return (
  <div>
    {isAdmin && <AdminPanel />}
    {mensajes.length === 0 && <p>No hay mensajes</p>}
  </div>
);
```

### Variables intermedias
```jsx
const renderContent = () => {
  if (loading) return <Spinner />;
  if (error) return <Error message={error} />;
  return <Data data={data} />;
};

return <div>{renderContent()}</div>;
```

## Listas con .map()

```jsx
const usuarios = [
  { id: 1, nombre: "Ana" },
  { id: 2, nombre: "Luis" },
];

const ListaUsuarios = () => (
  <ul>
    {usuarios.map(user => (
      <li key={user.id}>{user.nombre}</li>
    ))}
  </ul>
);
```

### La prop `key` es obligatoria
- Ayuda a React a identificar qué elementos cambiaron
- Usa un ID único y estable (nunca el índice si el orden puede cambiar)
- `key={index}` solo es aceptable si la lista es estática

### Filtrar antes de mapear
```jsx
{usuarios
  .filter(u => u.activo)
  .map(u => <li key={u.id}>{u.nombre}</li>)
}
```

## Proyecto

Crea una lista de productos con:
- Un input de búsqueda que filtre en tiempo real
- Mostrar "No se encontraron resultados" si el filtro no coincide
- Botón para alternar entre vista grid / lista

## Ejercicios

1. Renderiza un mensaje de "Cargando..." que desaparezca después de 2 segundos (usa setTimeout con estado)
2. Dado un array de objetos `{id, titulo, completado}`, renderiza sólo los no completados
3. Implementa un **acordeón**: solo un elemento abierto a la vez usando estado
4. Lista paginada simple: muestra 3 items por página con botones "Anterior / Siguiente"

## ▶️ Cómo ejecutar

```bash
cd 05-condicionales-listas
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.
