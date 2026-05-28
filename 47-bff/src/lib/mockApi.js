const delay = () =>
  new Promise((r) => setTimeout(r, 300 + Math.random() * 500));

let nextUserId = 4;
let nextOrderId = 7;

const users = [
  { id: 1, name: 'Ana García', email: 'ana@example.com', role: 'admin', password: 'secret1', internalNotes: 'ok' },
  { id: 2, name: 'Carlos López', email: 'carlos@example.com', role: 'editor', password: 'secret2', internalNotes: 'premium' },
  { id: 3, name: 'María Torres', email: 'maria@example.com', role: 'viewer', password: 'secret3', internalNotes: 'trial' },
];

const products = [
  { id: 1, name: 'Laptop Pro', price: 25000, stock: 10, category: 'electronica', internalCode: 'LP-001' },
  { id: 2, name: 'Teclado Mecánico', price: 3500, stock: 25, category: 'accesorios', internalCode: 'TM-002' },
  { id: 3, name: 'Monitor 27"', price: 12000, stock: 8, category: 'electronica', internalCode: 'MN-003' },
  { id: 4, name: 'Mouse Inalámbrico', price: 1800, stock: 40, category: 'accesorios', internalCode: 'MI-004' },
  { id: 5, name: 'Audífonos Bluetooth', price: 4500, stock: 15, category: 'audio', internalCode: 'AB-005' },
];

const orders = [
  { id: 1, userId: 1, productId: 1, quantity: 1, status: 'entregado', date: '2026-05-01', internalNote: 'urgente' },
  { id: 2, userId: 2, productId: 2, quantity: 2, status: 'enviado', date: '2026-05-10', internalNote: '' },
  { id: 3, userId: 1, productId: 3, quantity: 1, status: 'pendiente', date: '2026-05-15', internalNote: 'revisar' },
  { id: 4, userId: 3, productId: 4, quantity: 3, status: 'entregado', date: '2026-04-20', internalNote: '' },
  { id: 5, userId: 2, productId: 5, quantity: 1, status: 'cancelado', date: '2026-05-12', internalNote: 'cliente devolucion' },
  { id: 6, userId: 3, productId: 1, quantity: 1, status: 'pendiente', date: '2026-05-18', internalNote: '' },
];

export function getUsers() {
  return delay().then(() => [...users]);
}

export function getUserById(id) {
  return delay().then(() => users.find((u) => u.id === id) || null);
}

export function getOrders() {
  return delay().then(() => [...orders]);
}

export function getOrderById(id) {
  return delay().then(() => orders.find((o) => o.id === id) || null);
}

export function getProducts() {
  return delay().then(() => [...products]);
}

export function getProductById(id) {
  return delay().then(() => products.find((p) => p.id === id) || null);
}

export function getOrdersByUser(userId) {
  return delay().then(() => orders.filter((o) => o.userId === userId));
}

export function addUser(user) {
  return delay().then(() => {
    const newUser = { id: nextUserId++, ...user };
    users.push(newUser);
    return newUser;
  });
}

export function addOrder(order) {
  return delay().then(() => {
    const newOrder = { id: nextOrderId++, ...order };
    orders.push(newOrder);
    return newOrder;
  });
}
