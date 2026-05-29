import { Routes, Route, Navigate } from 'react-router-dom'
import Register from './components/Register'
import Login from './components/Login'
import Users from './components/Users'

function App() {
  return (
    <Routes>
      {/* default route */}
      <Route path="/" element={<Navigate to="/signup" />} />

      {/* pages */}
      <Route path="/signup" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  )
}

export default App