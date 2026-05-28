# 36 — Arquitectura Orientada a Eventos (Event-Driven)

En la arquitectura orientada a eventos, los componentes se comunican mediante eventos en lugar de llamadas directas. Cuando algo sucede, se emite un evento y cualquier componente interesado reacciona. Ideal para sistemas desacoplados, escalables y con flujos asíncronos.

## Conceptos

### Event Bus (implementación simple)

```js
// shared/lib/EventBus.js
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
}

export const eventBus = new EventBus();
```

### Eventos de dominio

```js
// events/UserEvents.js
class UserRegistered {
  static TYPE = 'user.registered';
  constructor({ userId, email, name }) {
    this.type = UserRegistered.TYPE;
    this.userId = userId;
    this.email = email;
    this.name = name;
    this.timestamp = new Date();
  }
}

class OrderPlaced {
  static TYPE = 'order.placed';
  constructor({ orderId, userId, total, items }) {
    this.type = OrderPlaced.TYPE;
    this.orderId = orderId;
    this.userId = userId;
    this.items = items;
    this.total = total;
    this.timestamp = new Date();
  }
}
```

### Emisores

```js
// modules/orders/application/PlaceOrderUseCase.js
import { OrderPlaced } from '../../../events/OrderEvents';
import { eventBus } from '../../../shared/lib/EventBus';

class PlaceOrderUseCase {
  constructor(orderRepo, productRepo) {
    this.orderRepo = orderRepo;
    this.productRepo = productRepo;
  }

  async execute(data) {
    const order = await this.orderRepo.save(data);
    
    eventBus.emit(new OrderPlaced({
      orderId: order.id,
      userId: data.userId,
      items: data.items,
      total: data.total,
    }));

    return order;
  }
}
```

### Suscriptores

```js
// modules/notifications/subscribers/OrderSubscribers.js
import { eventBus } from '../../../shared/lib/EventBus';

export const initOrderSubscribers = () => {
  eventBus.subscribe('order.placed', async (event) => {
    await sendEmail({
      to: getUserEmail(event.userId),
      subject: 'Pedido confirmado',
      body: `Tu pedido #${event.orderId} por $${event.total} fue recibido.`,
    });
  });
};

// modules/inventory/subscribers/InventorySubscribers.js
eventBus.subscribe('order.placed', async (event) => {
  for (const item of event.items) {
    await updateStock(item.productId, -item.quantity);
  }
});

// modules/analytics/subscribers/AnalyticsSubscribers.js
eventBus.subscribe('order.placed', async (event) => {
  await trackEvent('purchase', {
    revenue: event.total,
    items: event.items.length,
  });
});
```

### Patrón SAGA (orquestación de eventos)

```js
class CreateOrderSaga {
  async execute(data) {
    // Paso 1: Validar stock
    eventBus.emit('saga:validate-stock', data);
  }
}

eventBus.subscribe('stock:validated', async (event) => {
  // Paso 2: Reservar inventario
  eventBus.emit('saga:reserve-inventory', event);
});

eventBus.subscribe('inventory:reserved', async (event) => {
  // Paso 3: Procesar pago
  eventBus.emit('saga:process-payment', event);
});

eventBus.subscribe('payment:completed', async (event) => {
  // Paso 4: Confirmar pedido
  eventBus.emit('saga:confirm-order', event);
});

eventBus.subscribe('saga:confirm-order', async (event) => {
  // Si algo falla, emitir evento de compensación
  eventBus.emit('saga:compensate', errorEvent);
});
```

## Cuándo usar Event-Driven
- Múltiples sistemas necesitan reaccionar al mismo evento
- Necesitas desacoplar emisores de receptores
- Flujos asíncronos con varios pasos
- Sistemas de auditoría, notificaciones, analytics

## ▶️ Cómo ejecutar

```bash
cd 36-event-driven
npm install
npm run dev
```
