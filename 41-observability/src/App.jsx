import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ErrorDemo from './pages/ErrorDemo';
import MonitorDashboard from './pages/MonitorDashboard';
import VitalsPage from './pages/VitalsPage';
import LogsPage from './pages/LogsPage';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/monitor" element={<MonitorDashboard />} />
          <Route path="/errors" element={<ErrorDemo />} />
          <Route path="/vitals" element={<VitalsPage />} />
          <Route path="/logs" element={<LogsPage />} />
        </Routes>
      </main>
    </div>
  );
}
