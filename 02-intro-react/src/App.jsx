import { Fragment } from 'react';

const tecnologias = [
  'React', 'JavaScript ES6+', 'Vite', 'CSS Moderno',
  'Node.js', 'Git', 'HTML5', 'TypeScript'
];

const today = new Date();
const fechaActual = today.toLocaleDateString('es-ES', {
  weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
});

const App = () => {
  return (
    <Fragment>
      <div className="profile">
        <div className="avatar">
          <span className="avatar-letter">D</span>
        </div>
        <h1 className="name">Desarrollador React</h1>
        <p className="tagline">Full-Stack Developer | Entusiasta del ecosistema React</p>

        <section className="section">
          <h2>Tecnologías que manejo</h2>
          <ul className="tech-list">
            {tecnologias.map((tech, i) => (
              <li key={i} className="tech-item">{tech}</li>
            ))}
          </ul>
        </section>

        <section className="section">
          <h2>Hoy</h2>
          <p className="date">{fechaActual}</p>
        </section>

        <section className="section">
          <h2>Contador JSX</h2>
          <p className="counter-demo">
            {' → '.repeat(3)} Esto es JSX puro sin estado {' ← '.repeat(3)}
          </p>
        </section>

        <footer className="footer">
          <p>Creado con React {React.version} + Vite</p>
        </footer>
      </div>
    </Fragment>
  );
};

export default App;
