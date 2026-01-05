import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "#" },
  { name: "Applications", path: "#" },
  { name: "Notes", path: "#" },
  { name: "Settings", path: "#" },
];

function Sidebar() {
  return (
    <aside className="w-64 bg-white rounded-r-2xl shadow p-4">
      <h1 className="text-xl font-bold mb-6">Developer Career OS</h1>

      <nav className="space-y-2">
        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg font-medium ${
                isActive
                  ? "bg-blue-100 text-blue-700"
                  : "hover:bg-gray-100"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
