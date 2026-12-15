import { Navigate, Route, Routes } from 'react-router'
import LinktreePage from './pages/LinktreePage.tsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LinktreePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
