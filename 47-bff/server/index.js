import express from 'express';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import {
  getUsers,
  getUserById,
  getOrders,
  getOrderById,
  getProducts,
  getProductById,
  getOrdersByUser,
} from '../src/lib/mockApi.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Demasiadas solicitudes. Intenta de nuevo más tarde.' },
});

app.use('/api/bff', limiter);

function bffHeader(req, res, next) {
  res.setHeader('X-BFF-Version', '1.0.0');
  next();
}

app.use('/api/bff', bffHeader);

app.get('/api/bff/dashboard', async (req, res, next) => {
  try {
    const [users, orders, products] = await Promise.all([
      getUsers(),
      getOrders(),
      getProducts(),
    ]);

    const recentOrders = orders
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
      .map((o) => ({
        id: o.id,
        product: products.find((p) => p.id === o.productId)?.name || 'Desconocido',
        userName: users.find((u) => u.id === o.userId)?.name || 'Desconocido',
        status: o.status,
        date: o.date,
      }));

    const productSales = {};
    orders
      .filter((o) => o.status !== 'cancelado')
      .forEach((o) => {
        const p = products.find((pr) => pr.id === o.productId);
        if (!p) return;
        if (!productSales[o.productId]) {
          productSales[o.productId] = { productId: o.productId, name: p.name, sold: 0, revenue: 0 };
        }
        productSales[o.productId].sold += o.quantity;
        productSales[o.productId].revenue += o.quantity * p.price;
      });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.sold - a.sold);

    const totalRevenue = topProducts.reduce((sum, p) => sum + p.revenue, 0);

    res.json({
      totalUsers: users.length,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalRevenue,
      recentOrders,
      topProducts,
    });
  } catch (err) {
    next(err);
  }
});

app.get('/api/bff/users', async (req, res, next) => {
  try {
    const users = await getUsers();
    const safe = users.map(({ password, internalNotes, ...u }) => u);
    res.json(safe);
  } catch (err) {
    next(err);
  }
});

app.get('/api/bff/users/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const user = await getUserById(id);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const orders = await getOrdersByUser(id);
    const products = await getProducts();
    const ordersWithProducts = orders.map((o) => ({
      ...o,
      product: products.find((p) => p.id === o.productId)?.name || 'Desconocido',
    }));

    const { password, internalNotes, ...safe } = user;
    res.json({ ...safe, orders: ordersWithProducts });
  } catch (err) {
    next(err);
  }
});

app.get('/api/bff/orders', async (req, res, next) => {
  try {
    const [orders, users, products] = await Promise.all([
      getOrders(),
      getUsers(),
      getProducts(),
    ]);

    const enriched = orders.map((o) => ({
      id: o.id,
      product: products.find((p) => p.id === o.productId)?.name || 'Desconocido',
      userName: users.find((u) => u.id === o.userId)?.name || 'Desconocido',
      quantity: o.quantity,
      total: o.quantity * (products.find((p) => p.id === o.productId)?.price || 0),
      status: o.status,
      date: o.date,
    }));

    res.json(enriched);
  } catch (err) {
    next(err);
  }
});

app.get('/api/bff/orders/:id', async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const order = await getOrderById(id);
    if (!order) return res.status(404).json({ error: 'Orden no encontrada' });

    const [users, products] = await Promise.all([
      getUsers(),
      getProducts(),
    ]);

    res.json({
      ...order,
      product: products.find((p) => p.id === order.productId)?.name || 'Desconocido',
      userName: users.find((u) => u.id === order.userId)?.name || 'Desconocido',
      total: order.quantity * (products.find((p) => p.id === order.productId)?.price || 0),
    });
  } catch (err) {
    next(err);
  }
});

app.post('/api/bff/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email y contraseña requeridos' });
  }

  res.cookie('session', Buffer.from(`${email}:${Date.now()}`).toString('base64'), {
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.json({ ok: true, email });
});

app.post('/api/bff/auth/logout', (req, res) => {
  res.clearCookie('session');
  res.json({ ok: true });
});

app.get('/api/bff/auth/me', (req, res) => {
  if (!req.cookies.session) {
    return res.status(401).json({ error: 'No autenticado' });
  }
  const email = Buffer.from(req.cookies.session, 'base64').toString().split(':')[0];
  res.json({ email });
});

app.use((err, req, res, next) => {
  console.error('[BFF Error]', err);
  res.status(500).json({ error: 'Error interno del BFF' });
});

app.listen(PORT, () => {
  console.log(`BFF Server corriendo en http://localhost:${PORT}`);
});
