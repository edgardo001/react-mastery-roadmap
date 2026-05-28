import { useState, useCallback } from 'react';
import { Customer } from '../../domain/aggregates/Customer';
import { InMemoryOrderRepository } from '../../infrastructure/repositories/InMemoryOrderRepository';
import { PlaceOrderUseCase } from '../../application/use-cases/PlaceOrderUseCase';
import { eventBus } from '../../shared/lib/EventBus';

const orderRepo = new InMemoryOrderRepository();
const placeOrderUseCase = new PlaceOrderUseCase(orderRepo);

const PRODUCTS = {
  1: { id: 1, name: 'Laptop Pro', price: 2400 },
  2: { id: 2, name: 'Mouse', price: 45 },
  3: { id: 3, name: 'Teclado', price: 120 },
  4: { id: 4, name: 'Monitor 27"', price: 450 },
};

export function useCustomerOrders() {
  const [customer] = useState(() => new Customer({
    id: 1, name: 'Juan Pérez', email: 'juan@test.com',
  }));
  const [orders, setOrders] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const placeOrder = useCallback(async (items) => {
    const order = await placeOrderUseCase.execute({ customer, items, productMap: PRODUCTS });
    const allOrders = await orderRepo.findByCustomerId(customer.id);
    setOrders([...allOrders]);
    setNotifications(prev => [...prev, `Pedido #${order.id} creado — total: $${order.total}`]);
    setTimeout(() => setNotifications(prev => prev.slice(1)), 3000);
    return order;
  }, [customer]);

  const loadOrders = useCallback(async () => {
    const allOrders = await orderRepo.findByCustomerId(customer.id);
    setOrders([...allOrders]);
  }, [customer.id]);

  return { customer, orders, notifications, placeOrder, loadOrders, products: PRODUCTS, eventBus };
}
