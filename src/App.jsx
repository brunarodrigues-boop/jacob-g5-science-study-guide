import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Lesson from './pages/Lesson.jsx'
import Complete from './pages/Complete.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lesson/:num" element={<Lesson />} />
      <Route path="/complete" element={<Complete />} />
    </Routes>
  )
}
