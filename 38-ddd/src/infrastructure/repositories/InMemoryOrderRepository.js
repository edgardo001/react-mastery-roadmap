export class InMemoryOrderRepository {
  constructor() {
    this.orders = [];
  }

  async findById(id) {
    return this.orders.find(o => o.id === id) || null;
  }

  async findByCustomerId(customerId) {
    return this.orders.filter(o => o.customerId === customerId);
  }

  async save(order) {
    this.orders.push(order);
    return order;
  }

  async delete(id) {
    const idx = this.orders.findIndex(o => o.id === id);
    if (idx !== -1) this.orders.splice(idx, 1);
  }
}
