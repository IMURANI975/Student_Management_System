import { NavLink } from "react-router-dom"

const links = [
  { path: "/classes", label: "Classes" },
  { path: "/students", label: "Students" },
  { path: "/results", label: "Results" },
  { path: "/reports", label: "Reports" },
]

const Nav = ({ user, handleLogout }) => {
  return (
    <nav className="border-b border-gray-200 bg-black text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold ">SSRMS</h1>
          <p className="text-sm text-gray-500">Student result management</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `rounded px-3 py-2 text-sm ${
                  isActive
                    ? " text-white"
                    : " hover:bg-gray-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="rounded ml-5 bg-red-900 p-1.5 text-white text-sm cursor-pointer text-white-700 hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Nav
