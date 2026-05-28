import { useState, useEffect, useCallback } from 'react';

export function useYjsText(yText) {
  const [text, setLocalText] = useState('');

  useEffect(() => {
    if (!yText) return;
    setLocalText(yText.toString());

    const handler = (event, transaction) => {
      if (transaction.origin !== 'local') {
        setLocalText(yText.toString());
      }
    };

    yText.observe(handler);
    return () => yText.unobserve(handler);
  }, [yText]);

  const setText = useCallback(
    (newText) => {
      if (!yText) return;
      const oldText = yText.toString();
      if (newText === oldText) return;

      const doc = yText.doc;
      doc.transact(() => {
        yText.delete(0, yText.length);
        yText.insert(0, newText);
      }, 'local');
      setLocalText(newText);
    },
    [yText]
  );

  return [text, setText];
}
