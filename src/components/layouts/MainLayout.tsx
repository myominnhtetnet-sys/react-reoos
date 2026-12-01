import { NavLink, Outlet } from "react-router-dom";
import { Navbar } from "./NavBar";

export function MainLayout() {
  const handleLogout = () => {
    // Add logout logic here
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <Navbar userName="Aye Aye" onLogout={handleLogout} />
      <div className="d-flex flex-grow-1">
        <aside className="border-end bg-white p-3" style={{ width: "240px" }}>
          <nav className="nav flex-column gap-1">
            <NavLink
              to="/courses"
              className={({ isActive }) =>
                `nav-link rounded fw-medium ${
                  isActive ? "bg-primary-subtle text-primary" : "text-dark"
                }`
              }
            >
              Courses
            </NavLink>

            <NavLink
              to="/calendar"
              className={({ isActive }) =>
                `nav-link rounded fw-medium ${
                  isActive ? "bg-primary-subtle text-primary" : "text-dark"
                }`
              }
            >
              Calendar
            </NavLink>
          </nav>
        </aside>
        <main className="flex-grow-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
