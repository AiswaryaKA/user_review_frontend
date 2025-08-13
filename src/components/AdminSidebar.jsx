import { Link, useLocation } from "react-router-dom";
import { FaUser, FaComments, FaSignOutAlt } from "react-icons/fa";

const AdminSidebar = ({ onLogout }) => {
  const location = useLocation();

  const menuItems = [
    { label: "Users", path: "/admin/users", icon: <FaUser /> },
    { label: "Feedbacks", path: "/admin/feedbacks", icon: <FaComments /> },
  ];

  return (
    <div className="w-64 h-screen bg-violet-700 text-white flex flex-col">
      <div className="p-4 text-2xl font-bold border-b border-violet-500">
        Admin Panel
      </div>
      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center p-3 rounded-md mb-2 hover:bg-violet-600 transition ${
              location.pathname === item.path ? "bg-violet-600" : ""
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <button
        onClick={onLogout}
        className="flex items-center p-3 m-4 bg-red-500 hover:bg-red-600 rounded-md transition"
      >
        <FaSignOutAlt className="mr-2" /> Logout
      </button>
    </div>
  );
};

export default AdminSidebar;
