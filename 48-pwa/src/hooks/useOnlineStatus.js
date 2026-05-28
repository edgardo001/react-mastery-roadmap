import { useState, useEffect, useCallback, useRef } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const wasOffline = useRef(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      wasOffline.current = true;
      setTimeout(() => { wasOffline.current = false; }, 3000);
    };
    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const checkNow = useCallback(() => {
    setIsOnline(navigator.onLine);
  }, []);

  return { isOnline, wasOffline: wasOffline.current, checkNow };
}
