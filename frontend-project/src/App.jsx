
import { BrowserRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom"
import { useState } from "react"
import Nav from "./Components/Nav"
import Footer from "./Components/Footer"
import Login from "./Pages/login"
import Class from "./Pages/class"
import Students from "./Pages/students"
import Results from "./Pages/results"
import Reports from "./Pages/reports"
import UpdateResult from "./Pages/update/updateResults.jsx"

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token")

  if(!token){
    return <Navigate to="/" replace />
  }

  return children
}

const AppRoutes = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")))
  const navigate = useNavigate()

  const handleLogout = ()=>{
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setUser(null)
    navigate("/")
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Nav user={user} handleLogout={handleLogout} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={localStorage.getItem("token") ? <Navigate to="/classes" replace /> : <Login setUser={setUser} />}
          />
          <Route path="/classes" element={<ProtectedRoute><Class /></ProtectedRoute>} />
          <Route path="/students" element={<ProtectedRoute><Students /></ProtectedRoute>} />
          <Route path="/results" element={<ProtectedRoute><Results /></ProtectedRoute>} />
          <Route path="/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
          <Route path="/update/:id" element={<ProtectedRoute><UpdateResult /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
