export default function HomePage() {
  const owaspFrontend = [
    { id: 'A01', title: 'Broken Access Control', desc: 'Usuarios acceden a recursos no autorizados. En frontend: rutas protegidas, UI condicional.' },
    { id: 'A02', title: 'Cryptographic Failures', desc: 'Datos sensibles expuestos. En frontend: HTTPS, no almacenar secrets en localStorage.' },
    { id: 'A03', title: 'Injection', desc: 'XSS, SQLi, NoSQLi. En frontend: sanitizar inputs, escaped JSX, evitar innerHTML.' },
    { id: 'A04', title: 'Insecure Design', desc: 'Falta de controles de seguridad en el diseño. Rate limiting, validación del lado servidor.' },
    { id: 'A05', title: 'Security Misconfiguration', desc: 'Headers faltantes, CORS mal configurado, debug habilitado en producción.' },
    { id: 'A06', title: 'Vulnerable Components', desc: 'npm audit, Snyk, Dependabot. Mantener dependencias actualizadas.' },
    { id: 'A07', title: 'Identification & Auth Failures', desc: 'JWT mal implementado, session management débil, falta de MFA.' },
    { id: 'A08', title: 'Data Integrity Failures', desc: 'Actualizaciones inseguras, CI/CD sin firma, dependencias sin integrity hashes.' },
    { id: 'A09', title: 'Security Logging & Monitoring', desc: 'Falta de logging de eventos de seguridad, detección tardía de incidentes.' },
    { id: 'A10', title: 'SSRF', desc: 'Server-Side Request Forgery. Validar URLs del lado servidor, no confiar en input del cliente.' },
  ]

  return (
    <div>
      <div className="hero">
        <h1>🔐 Seguridad en Aplicaciones Web</h1>
        <p>
          Aprende los fundamentos de seguridad web con OWASP, XSS, CSRF, CSP y más.
          Este módulo interactivo te muestra ataques reales y cómo defenderte.
        </p>
      </div>

      <section>
        <h2>OWASP Top 10 — Vista Frontend</h2>
        <p>
          El <strong>OWASP Top 10</strong> es una lista de los riesgos de seguridad más críticos en aplicaciones web.
          Como desarrollador frontend en React, debes conocer cómo cada uno aplica en tu código.
        </p>
        <div className="owasp-grid">
          {owaspFrontend.map(item => (
            <div key={item.id} className="owasp-item">
              <h4><span className="badge warning">{item.id}</span> {item.title}</h4>
              <p style={{ fontSize: '0.9rem', color: '#8b949e' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>¿Por qué es importante?</h2>
        <div className="grid-3">
          <div className="card">
            <h3>🛡️ Protege a tus usuarios</h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Los ataques web pueden robar datos personales, credenciales e información financiera.
              Una app segura protege la confianza de tus usuarios.
            </p>
          </div>
          <div className="card">
            <h3>📋 Cumplimiento legal</h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Regulaciones como GDPR, CCPA y PCI DSS exigen medidas de seguridad.
              Las brechas de datos pueden resultar en multas millonarias.
            </p>
          </div>
          <div className="card">
            <h3>🏗️ Es parte del desarrollo</h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              La seguridad no es un añadido. Debe integrarse desde el diseño.
              "Shift Left" — detecta vulnerabilidades temprano en el ciclo de desarrollo.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>Navegación del módulo</h2>
        <div className="grid-3">
          <div className="card">
            <h3><a href="/xss">XSS →</a></h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Cross-Site Scripting. Demostración de XSS reflejado, almacenado y DOM-based.
              Comparativa entre renderizado peligroso, seguro y sanitizado.
            </p>
          </div>
          <div className="card">
            <h3><a href="/csp">CSP →</a></h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Content Security Policy. Constructor interactivo de políticas CSP.
              Aprende a mitigar XSS con cabeceras HTTP.
            </p>
          </div>
          <div className="card">
            <h3><a href="/csrf">CSRF →</a></h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Cross-Site Request Forgery. SameSite cookies, tokens CSRF,
              y cómo proteger formularios y APIs.
            </p>
          </div>
          <div className="card">
            <h3><a href="/headers">Headers →</a></h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              Dashboard de cabeceras de seguridad. Genera y visualiza
              las cabeceras HTTP esenciales para proteger tu app.
            </p>
          </div>
          <div className="card">
            <h3><a href="/injection">Inyección →</a></h3>
            <p style={{ color: '#8b949e', fontSize: '0.9rem' }}>
              SQL y NoSQL Injection. Patrones seguros vs inseguros.
              Validación de inputs con simulación de consultas.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
