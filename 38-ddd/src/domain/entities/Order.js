import { OrderItem } from './OrderItem';

export class Order {
  constructor({ id, customerId, items, status }) {
    this.id = id;
    this.customerId = customerId;
    this.items = items || [];
    this.status = status || 'pending';
  }

  addItem(product, quantity) {
    if (this.status !== 'pending') throw new Error('No se puede modificar una orden confirmada');
    this.items.push(new OrderItem({
      productId: product.id,
      productName: product.name,
      quantity,
      unitPrice: product.price,
    }));
  }

  confirm() {
    if (this.items.length === 0) throw new Error('No se puede confirmar una orden vacía');
    this.status = 'confirmed';
    this.confirmedAt = new Date();
  }

  cancel() {
    if (this.status === 'shipped') throw new Error('No se puede cancelar una orden enviada');
    this.status = 'cancelled';
  }

  get total() {
    return this.items.reduce((sum, item) => sum + item.subtotal, 0);
  }
}
