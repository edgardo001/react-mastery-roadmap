class DomainEvent {
  constructor() {
    this.occurredAt = new Date();
  }
}

export class OrderPlacedEvent extends DomainEvent {
  constructor({ orderId, customerId }) {
    super();
    this.type = 'order.placed';
    this.orderId = orderId;
    this.customerId = customerId;
  }
}
