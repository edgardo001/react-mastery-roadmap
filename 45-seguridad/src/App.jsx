import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import XSSDemo from './pages/XSSDemo'
import CSPPage from './pages/CSPPage'
import CSRFPage from './pages/CSRFPage'
import HeadersPage from './pages/HeadersPage'
import InjectionPage from './pages/InjectionPage'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/xss" element={<XSSDemo />} />
          <Route path="/csp" element={<CSPPage />} />
          <Route path="/csrf" element={<CSRFPage />} />
          <Route path="/headers" element={<HeadersPage />} />
          <Route path="/injection" element={<InjectionPage />} />
        </Routes>
      </main>
    </div>
  )
}
