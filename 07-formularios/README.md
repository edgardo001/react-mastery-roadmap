# 07 — Formularios

Los formularios son la principal forma de entrada de datos del usuario. Aprenderás desde componentes controlados básicos hasta formularios complejos con validación usando react-hook-form y Zod. Cubriremos manejo de errores, estados de carga, y buenas prácticas para formularios empresariales.

## Componente Controlado

React controla el valor del input a través del estado:

```jsx
const [email, setEmail] = useState("");

return (
  <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />
);
```

## Formulario completo

```jsx
const [form, setForm] = useState({
  nombre: "",
  email: "",
  password: "",
});

const handleChange = (e) => {
  const { name, value } = e.target;
  setForm(prev => ({ ...prev, [name]: value }));
};

const handleSubmit = async (e) => {
  e.preventDefault();
  // validar y enviar
};
```

## react-hook-form (recomendado para apps reales)

```bash
npm install react-hook-form
```

```jsx
import { useForm } from 'react-hook-form';

const Formulario = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => console.log(data);

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("nombre", { required: "El nombre es obligatorio" })} />
      {errors.nombre && <span>{errors.nombre.message}</span>}

      <input {...register("email", {
        required: true,
        pattern: /^\S+@\S+$/i
      })} />
      {errors.email && <span>Email inválido</span>}

      <button type="submit">Enviar</button>
    </form>
  );
};
```

## Validación con Zod

```bash
npm install zod @hookform/resolvers
```

```jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
});

const { register, handleSubmit, formState: { errors } } = useForm({
  resolver: zodResolver(schema),
});
```

## Proyecto

Formulario de registro con:
- Nombre, email, password, confirmar password, país (select), términos (checkbox)
- Validación completa con Zod
- Mensajes de error inline
- Estado de "enviando..." con botón deshabilitado
- Simular envío a API (setTimeout)

## Ejercicios

1. Formulario de login con validación básica
2. Formulario multi-paso (paso 1: datos personales, paso 2: dirección, paso 3: resumen)
3. Input de teléfono con máscara (formatear mientras escribe)
4. Subir archivo con drag & drop y preview

## ▶️ Cómo ejecutar

```bash
cd 07-formularios
npm install
npm run dev
```

Abre http://localhost:5173 en tu navegador.

Incluye react-hook-form, @hookform/resolvers y zod. Se instalan automáticamente con npm install.
