import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Login = ({ setUser }) => {
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("admin")
  const [message, setMessage] = useState("")
  const navigate = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault()

    try {
      const url = isSignup
        ? "http://localhost:4500/api/ssrms/user/signup"
        : "http://localhost:4500/api/ssrms/user/signin"

      const data = isSignup
        ? { name, email, password, role }
        : { email, password }

      const response = await axios.post(url, data)
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.data || { email }))
      setUser(response.data.data || { email })
      setMessage("")
      navigate("/classes")
      console.log(response.data)
    } catch (error) {
      console.log(error)
      setMessage(error.response?.data?.mssg || error.response?.data?.error || "Request failed")
    }
  }

  return (
    <section className="mx-auto max-w-sm">
      <div className="rounded border border-gray-200 bg-white p-5">
        <h2 className="mb-1 text-xl font-semibold">{isSignup ? "Signup" : "Login"}</h2>
        <p className="mb-5 text-sm text-gray-600">Enter your account details.</p>

        {message && <p className="mb-4 text-sm text-gray-700">{message}</p>}

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <label className="mb-3 block">
              <span className="mb-1 block text-sm text-gray-700">Name</span>
              <input
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
                onChange={(e)=>setName(e.target.value)}
                value={name}
              />
            </label>
          )}

          <label className="mb-3 block">
            <span className="mb-1 block text-sm text-gray-700">Email</span>
            <input
              type="email"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setEmail(e.target.value)}
              value={email}
            />
          </label>

          <label className="mb-4 block">
            <span className="mb-1 block text-sm text-gray-700">Password</span>
            <input
              type="password"
              className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
              onChange={(e)=>setPassword(e.target.value)}
              value={password}
            />
          </label>

          {isSignup && (
            <label className="mb-4 block">
              <span className="mb-1 block text-sm text-gray-700">Role</span>
              <input
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-gray-700"
                onChange={(e)=>setRole(e.target.value)}
                value={role}
              />
            </label>
          )}

          <button type="submit" className="w-full cursor-pointer rounded bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800">
            {isSignup ? "Signup" : "Login"}
          </button>
        </form>

        <button
          type="button"
          className="mt-4 text-sm text-gray-700 underline"
          onClick={()=>setIsSignup(!isSignup)}
        >
          {isSignup ? "Already have an account? Login" : "Create account"}
        </button>
      </div>
    </section>
  )
}

export default Login
