import { useState, useEffect } from 'react';

export default function UpdatePrompt() {
  const [waitingWorker, setWaitingWorker] = useState(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (event) => {
      const reg = event.detail;
      if (reg.waiting) {
        setWaitingWorker(reg.waiting);
        setShow(true);
      }
    };

    window.addEventListener('sw-update', handler);
    return () => window.removeEventListener('sw-update', handler);
  }, []);

  const handleUpdate = () => {
    if (waitingWorker) {
      waitingWorker.postMessage('SKIP_WAITING');
      setShow(false);
      window.location.reload();
    }
  };

  if (!show) return null;

  return (
    <div className="update-prompt">
      <p>Nueva versión disponible</p>
      <div className="update-actions">
        <button onClick={handleUpdate} className="btn btn-primary">Actualizar</button>
      </div>
    </div>
  );
}
