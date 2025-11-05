import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import MetaPage from './pages/MetaPage'
import Gastos from './pages/Gastos'
import Contas from './pages/Contas'
import NotFound from './pages/NotFound'
import ProtectedRoute from './components/ProtectedRoute'

export default function App(){
  return (
    <Router>
      <Navbar />
      <main className="app-container">
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={
            <ProtectedRoute><Home/></ProtectedRoute>
          } />
          <Route path="/meta" element={
            <ProtectedRoute><MetaPage/></ProtectedRoute>
          } />
          <Route path="/gastos" element={
            <ProtectedRoute><Gastos/></ProtectedRoute>
          } />
          <Route path="/contas" element={
            <ProtectedRoute><Contas/></ProtectedRoute>
          } />
          <Route path="/404" element={<NotFound/>} />
          <Route path="*" element={<Navigate to='/404' replace />} />
        </Routes>
      </main>
    </Router>
  )
}
