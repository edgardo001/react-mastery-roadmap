import { useState } from 'react';

const initialItems = [
  { id: 1, title: '¿Qué es React?', content: 'React es una biblioteca de JavaScript para construir interfaces de usuario. Fue creada por Meta (Facebook) y es mantenida por una comunidad de desarrolladores.' },
  { id: 2, title: '¿Qué es JSX?', content: 'JSX es una extensión de sintaxis para JavaScript que permite escribir HTML dentro de JavaScript. Se compila a llamadas de React.createElement().' },
  { id: 3, title: '¿Qué es un componente?', content: 'Un componente es una función que retorna JSX. Los componentes permiten dividir la UI en piezas independientes, reutilizables y encapsuladas.' },
  { id: 4, title: '¿Qué son las props?', content: 'Las props (propiedades) son los argumentos que recibe un componente. Son de solo lectura y permiten pasar datos de padres a hijos.' },
];

const AccordionItem = ({ item, isOpen, onClick }) => {
  return (
    <div className={`accordion-item ${isOpen ? 'open' : ''}`}>
      <button className="accordion-header" onClick={onClick}>
        <span>{item.title}</span>
        <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="accordion-content">
          <p>{item.content}</p>
        </div>
      )}
    </div>
  );
};

const Accordion = () => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <div className="accordion">
      <h3 className="accordion-title">Acordeón (solo uno abierto)</h3>
      {initialItems.map(item => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onClick={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
};

export default Accordion;
