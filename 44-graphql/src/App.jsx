import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import UsersPage from './pages/UsersPage'
import PostsPage from './pages/PostsPage'
import CreatePostPage from './pages/CreatePostPage'
import TaskManagerPage from './pages/TaskManagerPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/posts" element={<PostsPage />} />
          <Route path="/create-post" element={<CreatePostPage />} />
          <Route path="/tasks" element={<TaskManagerPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
