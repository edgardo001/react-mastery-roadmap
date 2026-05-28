import { useState, useEffect } from 'react';

export default function SettingsPage() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [notifPermission, setNotifPermission] = useState(Notification.permission);
  const [cacheSize, setCacheSize] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handler = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if ('caches' in window) {
      caches.keys().then((names) => {
        let total = 0;
        Promise.all(
          names.map((name) =>
            caches.open(name).then((cache) =>
              cache.keys().then((keys) => {
                total += keys.length;
              })
            )
          )
        ).then(() => setCacheSize(total));
      });
    }
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const result = await installPrompt.userChoice;
    if (result.outcome === 'accepted') setIsInstalled(true);
    setInstallPrompt(null);
  };

  const handleClearCache = async () => {
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map((n) => caches.delete(n)));
      setCacheSize(0);
      alert('Caché limpiada correctamente');
    }
  };

  const handleNotificationToggle = async () => {
    if (notifPermission === 'granted') {
      new Notification('Notas PWA', {
        body: 'Notificaciones activadas',
        icon: '/icon-192x192.svg',
      });
      return;
    }
    const result = await Notification.requestPermission();
    setNotifPermission(result);
    if (result === 'granted') {
      new Notification('Notas PWA', {
        body: '¡Notificaciones activadas!',
        icon: '/icon-192x192.svg',
      });
    }
  };

  return (
    <div className="page settings-page">
      <h1>Ajustes</h1>

      <section className="settings-section">
        <h2>Instalación</h2>
        {isInstalled ? (
          <p className="setting-info">✓ App instalada en el dispositivo</p>
        ) : installPrompt ? (
          <button className="btn btn-primary" onClick={handleInstall}>
            Instalar app
          </button>
        ) : (
          <p className="setting-info">
            Abre esta página desde el navegador para instalar
          </p>
        )}
      </section>

      <section className="settings-section">
        <h2>Caché</h2>
        <p className="setting-info">
          Recursos en caché: <strong>{cacheSize}</strong>
        </p>
        <button className="btn btn-secondary" onClick={handleClearCache}>
          Limpiar caché
        </button>
      </section>

      <section className="settings-section">
        <h2>Notificaciones</h2>
        <p className="setting-info">
          Estado: <strong>{notifPermission}</strong>
        </p>
        <button className="btn btn-secondary" onClick={handleNotificationToggle}>
          {notifPermission === 'granted'
            ? 'Probar notificación'
            : 'Activar notificaciones'}
        </button>
      </section>

      <section className="settings-section">
        <h2>Información</h2>
        <p className="setting-info">App: Notas PWA</p>
        <p className="setting-info">Versión: 1.0.0</p>
        <p className="setting-info">Framework: React 19 + Vite 6</p>
        <p className="setting-info">Offline: IndexedDB + Service Worker</p>
      </section>
    </div>
  );
}
