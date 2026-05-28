import { useState, useRef, useEffect, useCallback } from 'react';

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [accordionOpen, setAccordionOpen] = useState({ panel1: false, panel2: false });
  const [formErrors, setFormErrors] = useState({});
  const [formValues, setFormValues] = useState({ name: '', email: '' });
  const [liveMessage, setLiveMessage] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const firstFocusableRef = useRef(null);
  const lastFocusableRef = useRef(null);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  useEffect(() => {
    if (modalOpen) {
      firstFocusableRef.current?.focus();
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'Tab') {
          if (e.shiftKey && document.activeElement === firstFocusableRef.current) {
            e.preventDefault();
            lastFocusableRef.current?.focus();
          } else if (!e.shiftKey && document.activeElement === lastFocusableRef.current) {
            e.preventDefault();
            firstFocusableRef.current?.focus();
          }
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [modalOpen, closeModal]);

  const toggleAccordion = (panel) => {
    setAccordionOpen((prev) => ({ ...prev, [panel]: !prev[panel] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    if (!formValues.name.trim()) errors.name = 'El nombre es obligatorio';
    if (!formValues.email.trim()) errors.email = 'El correo es obligatorio';
    else if (!/\S+@\S+\.\S+/.test(formValues.email)) errors.email = 'Correo inválido';
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setLiveMessage('Formulario enviado con éxito');
      setFormValues({ name: '', email: '' });
    }
  };

  const tabs = ['HTML', 'CSS', 'JavaScript'];
  const tabContent = [
    'HTML (HyperText Markup Language) es el lenguaje estándar para crear páginas web.',
    'CSS (Cascading Style Sheets) describe cómo se presentan los elementos HTML.',
    'JavaScript es un lenguaje de programación que permite implementar funciones complejas.',
  ];

  return (
    <>
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>

      <header className="app-header">
        <h1>Demo de Accesibilidad Web</h1>
      </header>

      <nav aria-label="Navegación principal">
        <ul className="nav-list">
          <li><a href="#acordeon">Acordeón</a></li>
          <li><a href="#modal-section">Modal</a></li>
          <li><a href="#formulario">Formulario</a></li>
          <li><a href="#tabs">Tabs</a></li>
        </ul>
      </nav>

      <main id="main-content">
        <article id="acordeon" aria-labelledby="acordeon-title">
          <h2 id="acordeon-title">Acordeón</h2>
          <div className="accordion">
            <div className="accordion-item">
              <h3>
                <button
                  aria-expanded={accordionOpen.panel1}
                  aria-controls="panel1-content"
                  onClick={() => toggleAccordion('panel1')}
                >
                  Panel 1
                </button>
              </h3>
              <div
                id="panel1-content"
                role="region"
                aria-labelledby="panel1-content"
                hidden={!accordionOpen.panel1}
              >
                <p>Contenido del panel 1. Este contenido se muestra/oculta con aria-expanded.</p>
              </div>
            </div>
            <div className="accordion-item">
              <h3>
                <button
                  aria-expanded={accordionOpen.panel2}
                  aria-controls="panel2-content"
                  onClick={() => toggleAccordion('panel2')}
                >
                  Panel 2
                </button>
              </h3>
              <div
                id="panel2-content"
                role="region"
                aria-labelledby="panel2-content"
                hidden={!accordionOpen.panel2}
              >
                <p>Contenido del panel 2. La navegación por teclado funciona con Tab y Enter.</p>
              </div>
            </div>
          </div>
        </article>

        <article id="modal-section" aria-labelledby="modal-section-title">
          <h2 id="modal-section-title">Modal con foco atrapado</h2>
          <button onClick={() => setModalOpen(true)} aria-haspopup="dialog">Abrir modal</button>

          {modalOpen && (
            <div
              className="modal-overlay"
              onClick={closeModal}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <h2 id="modal-title">Confirmar acción</h2>
                <p>¿Estás seguro de que deseas continuar?</p>
                <div className="modal-actions">
                  <button ref={firstFocusableRef} onClick={closeModal}>Cancelar</button>
                  <button ref={lastFocusableRef} onClick={() => { closeModal(); setLiveMessage('Acción confirmada'); }}>
                    Confirmar
                  </button>
                </div>
              </div>
            </div>
          )}
        </article>

        <article id="formulario" aria-labelledby="form-title">
          <h2 id="form-title">Formulario accesible</h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="name">Nombre</label>
              <input
                id="name"
                value={formValues.name}
                onChange={(e) => setFormValues((v) => ({ ...v, name: e.target.value }))}
                aria-invalid={!!formErrors.name}
                aria-describedby={formErrors.name ? 'name-error' : undefined}
              />
              {formErrors.name && <p id="name-error" className="error" role="alert">{formErrors.name}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                type="email"
                value={formValues.email}
                onChange={(e) => setFormValues((v) => ({ ...v, email: e.target.value }))}
                aria-invalid={!!formErrors.email}
                aria-describedby={formErrors.email ? 'email-error' : undefined}
              />
              {formErrors.email && <p id="email-error" className="error" role="alert">{formErrors.email}</p>}
            </div>
            <button type="submit">Enviar</button>
          </form>
        </article>

        <div aria-live="polite" className="live-region" role="status">
          {liveMessage}
        </div>

        <article id="tabs" aria-labelledby="tabs-title">
          <h2 id="tabs-title">Panel de pestañas</h2>
          <div role="tablist" aria-label="Lenguajes web">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === i}
                aria-controls={`tabpanel-${i}`}
                id={`tab-${i}`}
                onClick={() => setActiveTab(i)}
                tabIndex={activeTab === i ? 0 : -1}
              >
                {tab}
              </button>
            ))}
          </div>
          {tabs.map((_, i) => (
            <div
              key={i}
              role="tabpanel"
              id={`tabpanel-${i}`}
              aria-labelledby={`tab-${i}`}
              hidden={activeTab !== i}
            >
              <p>{tabContent[i]}</p>
            </div>
          ))}
        </article>
      </main>

      <footer>
        <p>Demo de accesibilidad - WCAG 2.2</p>
      </footer>
    </>
  );
}

export default App;
