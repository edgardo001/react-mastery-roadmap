import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ChatPage from './pages/ChatPage'
import RAGPage from './pages/RAGPage'
import PresetsPage from './pages/PresetsPage'
import PlaygroundPage from './pages/PlaygroundPage'

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<ChatPage />} />
          <Route path="/rag" element={<RAGPage />} />
          <Route path="/presets" element={<PresetsPage />} />
          <Route path="/playground" element={<PlaygroundPage />} />
        </Routes>
      </main>
    </div>
  )
}
