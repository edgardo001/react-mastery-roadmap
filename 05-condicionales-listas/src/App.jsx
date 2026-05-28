import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ViewToggle from './components/ViewToggle';
import ProductList from './components/ProductList';
import Accordion from './components/Accordion';
import Pagination from './components/Pagination';

const productos = [
  { id: 1, name: 'Laptop Pro', category: 'Electrónica', price: 1299.99, image: '' },
  { id: 2, name: 'Mouse Inalámbrico', category: 'Accesorios', price: 34.99, image: '' },
  { id: 3, name: 'Teclado Mecánico', category: 'Accesorios', price: 89.99, image: '' },
  { id: 4, name: 'Monitor 27" 4K', category: 'Electrónica', price: 499.99, image: '' },
  { id: 5, name: 'Auriculares Bluetooth', category: 'Audio', price: 79.99, image: '' },
  { id: 6, name: 'Webcam HD', category: 'Electrónica', price: 59.99, image: '' },
  { id: 7, name: 'Silla Ergonómica', category: 'Muebles', price: 349.99, image: '' },
  { id: 8, name: 'Escritorio Eléctrico', category: 'Muebles', price: 599.99, image: '' },
];

const App = () => {
  const [search, setSearch] = useState('');
  const [view, setView] = useState('grid');

  const filtered = productos.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">Renderizado Condicional y Listas</h1>
      <p className="subtitle">filter, map, &&, ternario, if/else, key props</p>

      <section className="section">
        <h2>Lista de Productos con Filtro</h2>
        <div className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <ViewToggle view={view} onChange={setView} />
        </div>
        <ProductList products={filtered} view={view} />
      </section>

      <section className="section">
        <Accordion />
      </section>

      <section className="section">
        <Pagination />
      </section>
    </div>
  );
};

export default App;
