import { Suspense } from 'react';
import { Navigation } from './Navigation';
import { Dashboard } from '../microfrontends/Dashboard';
import { UsersList } from '../microfrontends/UsersList';
import { ProductsList } from '../microfrontends/ProductsList';

const MF = {
  dashboard: Dashboard,
  users: UsersList,
  products: ProductsList,
};

export function AppShell({ current, onNavigate }) {
  const Component = MF[current];

  return (
    <div>
      <div className="shell-header">
        <h1>🏗️ Host Shell</h1>
        <Navigation current={current} onNavigate={onNavigate} />
      </div>
      <div className="mf-container">
        <Suspense fallback={<div className="loading">Cargando microfrontend...</div>}>
          {Component && <Component />}
        </Suspense>
      </div>
    </div>
  );
}
