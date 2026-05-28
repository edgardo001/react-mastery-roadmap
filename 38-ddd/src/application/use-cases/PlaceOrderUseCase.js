import { eventBus } from '../../shared/lib/EventBus';

export class PlaceOrderUseCase {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async execute({ customer, items, productMap }) {
    const order = customer.placeOrder(items, productMap);
    await this.orderRepo.save(order);
    const event = customer.lastDomainEvent;
    if (event) {
      eventBus.emit(event.type, event);
    }
    return order;
  }
}
