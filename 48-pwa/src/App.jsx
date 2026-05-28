import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import InstallPrompt from './components/InstallPrompt';
import UpdatePrompt from './components/UpdatePrompt';
import NotesListPage from './pages/NotesListPage';
import NoteEditorPage from './pages/NoteEditorPage';
import OfflinePage from './pages/OfflinePage';
import SettingsPage from './pages/SettingsPage';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <InstallPrompt />
      <UpdatePrompt />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<NotesListPage />} />
          <Route path="/notes/new" element={<NoteEditorPage />} />
          <Route path="/notes/:id" element={<NoteEditorPage />} />
          <Route path="/offline" element={<OfflinePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
}
