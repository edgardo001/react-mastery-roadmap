import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PipelinePage from './pages/PipelinePage';
import StrategiesPage from './pages/StrategiesPage';
import ConfigPage from './pages/ConfigPage';
import HealthPage from './pages/HealthPage';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pipeline" element={<PipelinePage />} />
          <Route path="/strategies" element={<StrategiesPage />} />
          <Route path="/config" element={<ConfigPage />} />
          <Route path="/health" element={<HealthPage />} />
        </Routes>
      </main>
    </div>
  );
}
