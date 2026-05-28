export function createEventBus() {
  const subscribers = new Map();
  return {
    subscribe(event, handler) {
      if (!subscribers.has(event)) subscribers.set(event, []);
      subscribers.get(event).push(handler);
      return () => {
        const handlers = subscribers.get(event);
        if (handlers) subscribers.set(event, handlers.filter(h => h !== handler));
      };
    },
    emit(event, payload) {
      (subscribers.get(event) || []).forEach(handler => {
        try { handler(payload); } catch (err) { console.error(err); }
      });
    },
  };
}

export const eventBus = createEventBus();
