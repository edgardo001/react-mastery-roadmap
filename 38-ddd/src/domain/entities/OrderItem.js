export class OrderItem {
  constructor({ productId, productName, quantity, unitPrice }) {
    this.productId = productId;
    this.productName = productName;
    this.quantity = quantity;
    this.unitPrice = unitPrice;
  }

  get subtotal() {
    return this.quantity * this.unitPrice;
  }
}
