# 38 — Domain-Driven Design (DDD) en React

DDD es una metodología de diseño donde el dominio (la lógica de negocio) es el centro de todo. El código refleja el lenguaje ubicuo del negocio. Aunque DDD nació para backend, sus principios se aplican al frontend para modelar dominios complejos.

## Conceptos Clave

### Lenguaje Ubicuo
El equipo de negocio y el equipo técnico usan las mismas palabras en conversaciones, documentación y código.

> *"El cliente cancela una orden"* → `order.cancel()` no `order.delete()`

### Value Objects

```js
// domain/value-objects/Email.js
class Email {
  constructor(value) {
    if (!value?.includes('@')) throw new DomainError('Email inválido');
    this.value = value;
  }

  get domain() { return this.value.split('@')[1]; }
  equals(other) { return this.value === other.value; }
  toString() { return this.value; }
}

// domain/value-objects/Money.js
class Money {
  constructor(amount, currency = 'USD') {
    if (amount < 0) throw new DomainError('El monto no puede ser negativo');
    this.amount = amount;
    this.currency = currency;
  }

  add(other) {
    if (other.currency !== this.currency) throw new DomainError('Divisas diferentes');
    return new Money(this.amount + other.amount, this.currency);
  }

  toString() { return `${this.amount} ${this.currency}`; }
}
```

### Entities (con identidad)

```js
// domain/entities/Order.js
class Order {
  constructor({ id, customerId, items, status }) {
    this.id = id;           // identidad única
    this.customerId = customerId;
    this.items = items;
    this.status = status || 'pending';
  }

  // Comportamiento del dominio (no solo getters/setters)
  addItem(product, quantity) {
    if (this.status !== 'pending') throw new DomainError('No se puede modificar una orden confirmada');
    this.items.push(new OrderItem({ product, quantity, unitPrice: product.price }));
  }

  confirm() {
    if (this.items.length === 0) throw new DomainError('No se puede confirmar una orden vacía');
    this.status = 'confirmed';
    this.confirmedAt = new Date();
  }

  cancel() {
    if (this.status === 'shipped') throw new DomainError('No se puede cancelar una orden enviada');
    this.status = 'cancelled';
  }

  get total() {
    return this.items.reduce((sum, item) => sum.add(item.subtotal), new Money(0));
  }
}
```

### Aggregate Root

```js
// domain/aggregates/Customer.js
class Customer extends AggregateRoot {
  constructor({ id, name, email, orders, loyaltyPoints }) {
    super();
    this.id = id;
    this.name = name;
    this.email = new Email(email);
    this.orders = orders || [];
    this.loyaltyPoints = loyaltyPoints || 0;
  }

  placeOrder(items) {
    const order = new Order({
      id: generateId(),
      customerId: this.id,
      items,
    });
    this.orders.push(order);
    this.loyaltyPoints += Math.floor(order.total.amount);
    this.addDomainEvent(new OrderPlacedEvent({ orderId: order.id, customerId: this.id }));
    return order;
  }
}
```

### Repository Pattern

```js
// domain/repositories/OrderRepository.js
class OrderRepository {
  async findById(id) { throw new Error('Not implemented'); }
  async findByCustomerId(customerId) { throw new Error('Not implemented'); }
  async save(order) { throw new Error('Not implemented'); }
  async delete(id) { throw new Error('Not implemented'); }
}
```

### Domain Events

```js
// domain/events/OrderPlacedEvent.js
class DomainEvent {
  constructor() {
    this.occurredAt = new Date();
  }
}

class OrderPlacedEvent extends DomainEvent {
  constructor({ orderId, customerId }) {
    super();
    this.type = 'order.placed';
    this.orderId = orderId;
    this.customerId = customerId;
  }
}
```

### Casos de uso en React

```jsx
// application/use-cases/PlaceOrderUseCase.js
class PlaceOrderUseCase {
  constructor(orderRepo, productRepo, eventBus) {
    this.orderRepo = orderRepo;
    this.productRepo = productRepo;
    this.eventBus = eventBus;
  }

  async execute({ customer, productIds }) {
    const items = await Promise.all(
      productIds.map(id => this.productRepo.findById(id))
    );
    const order = customer.placeOrder(items);
    await this.orderRepo.save(order);
    this.eventBus.emit(new OrderPlacedEvent({ orderId: order.id, customerId: customer.id }));
    return order;
  }
}
```

### UI reflejando el dominio

```jsx
// presentation/pages/CustomerOrdersPage.jsx
const CustomerOrdersPage = ({ customerId }) => {
  const { customer } = useCustomer(customerId);
  const { orders } = useOrders(customerId);
  const placeOrder = usePlaceOrder();

  const handlePlaceOrder = async (productIds) => {
    await placeOrder.execute({ customer: customer.data, productIds });
  };

  return (
    <section>
      <h1>{customer.name}</h1>
      <p>Puntos de fidelidad: {customer.loyaltyPoints}</p>
      <p>Email: {customer.email.toString()}</p>
      
      <h2>Órdenes</h2>
      {orders.map(order => (
        <article key={order.id}>
          <h3>Orden #{order.id}</h3>
          <p>Estado: {order.status}</p>
          <p>Total: {order.total.toString()}</p>
          {order.status === 'pending' && (
            <button onClick={() => order.cancel()}>Cancelar</button>
          )}
        </article>
      ))}
    </section>
  );
};
```

### Estructura de carpetas DDD

```
src/
├── domain/
│   ├── entities/
│   ├── value-objects/
│   ├── aggregates/
│   ├── repositories/  (interfaces)
│   ├── events/
│   └── services/
├── application/
│   └── use-cases/
├── infrastructure/
│   ├── repositories/  (implementaciones)
│   ├── http/
│   └── persistence/
└── presentation/
    ├── pages/
    ├── components/
    └── hooks/
```

## ▶️ Cómo ejecutar

```bash
cd 38-ddd
npm install
npm run dev
```
