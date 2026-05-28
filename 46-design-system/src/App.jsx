import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import { ToastProvider } from './components/ui/Toast';
import { TooltipProvider } from './components/ui/Tooltip';
import HomePage from './pages/HomePage';
import ShowcasePage from './pages/ShowcasePage';
import TokensPage from './pages/TokensPage';
import PlaygroundPage from './pages/PlaygroundPage';

export default function App() {
  return (
    <ToastProvider>
      <TooltipProvider>
        <div className="min-h-screen bg-white text-slate-900 font-sans">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/components" element={<ShowcasePage />} />
              <Route path="/tokens" element={<TokensPage />} />
              <Route path="/playground" element={<PlaygroundPage />} />
            </Routes>
          </main>
        </div>
      </TooltipProvider>
    </ToastProvider>
  );
}
