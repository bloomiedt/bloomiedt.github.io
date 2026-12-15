import { Navigate, Route, Routes } from 'react-router'
import LinktreePage from './pages/LinktreePage.tsx'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/links" element={<LinktreePage />} />
      <Route path="*" element={<Navigate to="/links" replace />} />
    </Routes>
  )
}

export default AppRoutes
