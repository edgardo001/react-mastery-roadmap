class MicroEventBus {
  constructor() {
    if (typeof window !== 'undefined') {
      window.__events = window.__events || new Map();
    }
  }

  on(event, callback) {
    if (typeof window !== 'undefined') {
      window.__events.set(event, callback);
    }
  }

  emit(event, data) {
    if (typeof window !== 'undefined') {
      const handler = window.__events.get(event);
      if (handler) handler(data);
    }
  }

  off(event) {
    if (typeof window !== 'undefined') {
      window.__events.delete(event);
    }
  }
}

export const microBus = new MicroEventBus();
