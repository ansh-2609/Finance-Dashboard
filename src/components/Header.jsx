import { NavLink, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "../store/roleSlice";
import { setTheme } from "../store/themeSlice";

function Header() {
  const role = useSelector((state) => state.role.role);
  const theme = useSelector((state) => state.theme.theme);
  const dispatch = useDispatch();

  const navLinkStyle = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive
        ? theme === "dark"
          ? "bg-gray-200 text-black"
          : "bg-white text-red-900 shadow"
        : theme === "dark"
          ? "text-gray-300 hover:bg-gray-700"
          : "text-white hover:bg-red-800"
    }`;

  return (
    <div
      className={`min-h-screen flex flex-col ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100"
      }`}
    >
      <nav
        className={`px-4 sm:px-6 py-4 flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center shadow-lg ${
          theme === "dark"
            ? "bg-gray-800"
            : "bg-linear-to-r from-red-900 via-red-800 to-red-700 text-white"
        }`}
      >
        <h1 className="text-base sm:text-lg font-semibold text-center sm:text-left">
          Finance Dashboard
        </h1>

        {/* <div className="flex items-center gap-3"> */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
          <NavLink to="/" className={navLinkStyle}>
            Dashboard
          </NavLink>
          <NavLink to="/transactions" className={navLinkStyle}>
            Transactions
          </NavLink>
          <NavLink to="/insights" className={navLinkStyle}>
            Insights
          </NavLink>
        </div>

        {/* theme & Role switchers */}
        {/* <div className="flex items-center gap-3"> */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-end">
          <button
            onClick={() =>
              dispatch(setTheme(theme === "dark" ? "light" : "dark"))
            }
            className={`px-3 py-1 rounded-md text-sm ${
              theme === "dark"
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-white text-black hover:bg-gray-200"
            }`}
          >
            {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
          </button>

          
          <select
            value={role}
            onChange={(e) => dispatch(setRole(e.target.value))}
            className={`px-3 py-1.5 rounded-md text-sm border ${
              theme === "dark"
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-gray-800 border-gray-300"
            }`}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1 p-4 sm:p-6">
        <div
          className={`max-w-6xl mx-auto rounded-xl shadow-md p-4 sm:p-6 ${
            theme === "dark" ? "bg-gray-800" : "bg-white"
          }`}
        >
          <Outlet context={{ role, theme }} />
        </div>
      </main>
    </div>
  );
}

export default Header;