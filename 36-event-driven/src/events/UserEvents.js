export class OrderPlaced {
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
