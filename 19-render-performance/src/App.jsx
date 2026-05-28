import { useState, useRef, useCallback, lazy, Suspense } from 'react';
import ExpensiveList from './components/ExpensiveList';
import VirtualList from './components/VirtualList';
import PerformanceDashboard from './components/PerformanceDashboard';

const LazySection = lazy(() => import('./components/LazySection'));

function TabButton({ active, onClick, children, extra }) {
  return (
    <button className={`tab-btn ${active ? 'active' : ''}`} onClick={onClick}>
      {children}
      {extra != null && <span className="badge">{extra}</span>}
    </button>
  );
}

export default function App() {
  const [tab, setTab] = useState('expensive');
  const [renderCount, setRenderCount] = useState(1);
  const [showLazy, setShowLazy] = useState(false);
  const countRef = useRef(1);

  const forceRerender = useCallback(() => {
    countRef.current += 1;
    setRenderCount(countRef.current);
  }, []);

  return (
    <div className="container">
      <h1>Render Performance</h1>
      <p className="subtitle">Comparativa: Lista normal (1000) vs Virtualizada (10000) vs Dashboard vs Lazy Loading</p>

      <div className="tabs">
        <TabButton active={tab === 'expensive'} onClick={() => setTab('expensive')} extra="1k">
          Lista Normal
        </TabButton>
        <TabButton active={tab === 'virtual'} onClick={() => setTab('virtual')} extra="10k">
          Virtualizada
        </TabButton>
        <TabButton active={tab === 'dashboard'} onClick={() => setTab('dashboard')}>
          Dashboard
        </TabButton>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <button className="tab-btn" onClick={forceRerender}>Re-render padre (#{renderCount})</button>
      </div>

      {tab === 'expensive' && <ExpensiveList renderCount={renderCount} />}
      {tab === 'virtual' && <VirtualList renderCount={renderCount} />}
      {tab === 'dashboard' && <PerformanceDashboard />}

      <div style={{ marginTop: '1.5rem' }}>
        <button className="tab-btn" onClick={() => setShowLazy(s => !s)}>
          {showLazy ? 'Ocultar' : 'Mostrar'} Lazy Section
        </button>
        {showLazy && (
          <Suspense fallback={<div className="placeholder-card">Cargando sección diferida...</div>}>
            <LazySection />
          </Suspense>
        )}
      </div>
    </div>
  );
}
