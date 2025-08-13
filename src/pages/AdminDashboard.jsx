import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import FeedbackCard from "../components/FeedbackCard";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch Users
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/users", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("Error fetching users:", err));
  }, []);

  // Fetch Feedbacks
  useEffect(() => {
    fetch("http://localhost:5000/api/admin/feedbacks", {
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => setFeedbacks(data))
      .catch((err) => console.error("Error fetching feedbacks:", err));
  }, []);

  // Handle Logout
  const handleLogout = () => {
    fetch("http://localhost:5000/api/logout", {
      method: "POST",
      credentials: "include",
    })
      .then(() => {
        localStorage.removeItem("user");
        navigate("/login");
      })
      .catch((err) => console.error("Logout error:", err));
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <AdminSidebar onLogout={handleLogout} />

      {/* Main Content */}
      <div className="flex-1 p-6">
        <Routes>
          {/* Users Page */}
          <Route
            path="/users"
            element={
              <div>
                <h1 className="text-2xl font-bold mb-4">All Users</h1>
                <div className="overflow-x-auto bg-white rounded-lg shadow">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-violet-100">
                        <th className="p-3 border-b">Name</th>
                        <th className="p-3 border-b">Email</th>
                        <th className="p-3 border-b">Role</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="p-3 border-b">{user.name}</td>
                          <td className="p-3 border-b">{user.email}</td>
                          <td className="p-3 border-b capitalize">
                            {user.role}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            }
          />

          {/* Feedbacks Page */}
          <Route
            path="/feedbacks"
            element={
              <div>
                <h1 className="text-2xl font-bold mb-4">User Feedbacks</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {feedbacks.map((fb) => (
                    <FeedbackCard key={fb.id} feedback={fb} />
                  ))}
                </div>
              </div>
            }
          />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
