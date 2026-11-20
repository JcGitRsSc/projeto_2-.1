import { Navigate, Route, Routes } from 'react-router-dom'
import Lanches from './pages/Lanches'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/lanches" replace />} />
      <Route path="/lanches" element={<Lanches />} />
      <Route path="*" element={<Navigate to="/lanches" replace />} />
    </Routes>
  )
}
