import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();

  const linkClass = ({ isActive }) =>
    isActive
      ? "bg-black text-white px-4 py-2 rounded-xl"
      : "text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-xl transition";

  async function handleLogout() {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Logout failed");
    }
  }

  return (
    <nav className="bg-white/90 backdrop-blur border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink to="/" className="text-2xl font-extrabold text-black tracking-tight">
          RestoApp
        </NavLink>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/" className={linkClass}>
            Home
          </NavLink>

          <NavLink to="/plates" className={linkClass}>
            Plates
          </NavLink>

          {!token ? (
            <>
              <NavLink to="/login" className={linkClass}>
                Login
              </NavLink>

              <NavLink to="/register" className={linkClass}>
                Register
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/profile" className={linkClass}>
                Profile
              </NavLink>

              <span className="px-4 py-2 text-sm font-semibold text-gray-700">
                {user ? `Bonjour, ${user.name}` : "Connecté"}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

//frontend