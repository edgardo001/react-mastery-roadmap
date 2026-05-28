import { useState, useCallback } from 'react';

export default function useCounter(initial = 0) {
  const [value, setValue] = useState(initial);

  const increment = useCallback((step = 1) => setValue(v => v + step), []);
  const decrement = useCallback((step = 1) => setValue(v => v - step), []);
  const reset = useCallback(() => setValue(initial), [initial]);

  return { value, increment, decrement, reset };
}
