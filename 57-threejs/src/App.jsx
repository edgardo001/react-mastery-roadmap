import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ShowroomPage from './pages/ShowroomPage'
import ConfiguratorPage from './pages/ConfiguratorPage'
import ParticlesPage from './pages/ParticlesPage'
import AnimationPage from './pages/AnimationPage'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ShowroomPage />} />
        <Route path="/configurator" element={<ConfiguratorPage />} />
        <Route path="/particles" element={<ParticlesPage />} />
        <Route path="/animated" element={<AnimationPage />} />
      </Routes>
    </>
  )
}
