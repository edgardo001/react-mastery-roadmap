import { OrderForm } from './modules/orders/OrderForm';
import { OrderList } from './modules/orders/OrderList';
import { NotificationPanel } from './modules/notifications/NotificationPanel';
import { AnalyticsPanel } from './modules/analytics/AnalyticsPanel';

function App() {
  return (
    <div>
      <h1>Arquitectura Orientada a Eventos</h1>
      <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
        Los módulos se comunican mediante eventos — sin imports directos entre ellos.
      </p>

      <NotificationPanel />

      <div className="flex-row">
        <div className="card" style={{ flex: 1 }}>
          <OrderForm />
        </div>
        <div className="card" style={{ flex: 1 }}>
          <OrderList />
        </div>
      </div>

      <AnalyticsPanel />
    </div>
  );
}

export default App;
