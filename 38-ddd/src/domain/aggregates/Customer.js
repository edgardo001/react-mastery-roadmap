import { Email } from '../value-objects/Email';
import { Order } from '../entities/Order';
import { OrderPlacedEvent } from '../events/OrderPlacedEvent';

let nextId = 1;

export class Customer {
  constructor({ id, name, email, orders, loyaltyPoints }) {
    this.id = id || nextId++;
    this.name = name;
    this.email = email instanceof Email ? email : new Email(email);
    this.orders = orders || [];
    this.loyaltyPoints = loyaltyPoints || 0;
  }

  placeOrder(items, productMap) {
    const orderItems = items.map(item => {
      const product = productMap[item.productId];
      if (!product) throw new Error(`Producto ${item.productId} no encontrado`);
      return { productId: product.id, productName: product.name, quantity: item.quantity, unitPrice: product.price };
    });

    const order = new Order({
      id: Date.now(),
      customerId: this.id,
      items: orderItems,
    });

    this.orders.push(order);
    this.loyaltyPoints += Math.floor(order.total);
    this._domainEvent = new OrderPlacedEvent({ orderId: order.id, customerId: this.id });
    return order;
  }

  get lastDomainEvent() {
    return this._domainEvent;
  }
}
