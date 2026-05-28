class EventBus {
  constructor() {
    this.subscribers = new Map();
  }

  subscribe(event, handler) {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, []);
    }
    this.subscribers.get(event).push(handler);
    return () => this.unsubscribe(event, handler);
  }

  unsubscribe(event, handler) {
    const handlers = this.subscribers.get(event);
    if (handlers) {
      this.subscribers.set(event, handlers.filter(h => h !== handler));
    }
  }

  emit(event, payload) {
    const handlers = this.subscribers.get(event) || [];
    handlers.forEach(handler => {
      try { handler(payload); } catch (err) { console.error(err); }
    });
  }

  clear() {
    this.subscribers.clear();
  }
}

export const eventBus = new EventBus();
