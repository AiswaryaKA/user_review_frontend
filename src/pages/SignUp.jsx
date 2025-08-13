import React, { useState } from "react";
import { registerUser } from "../services/authService";
import { useNavigate } from "react-router-dom";

export default function SignUp() {

  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await loginUser(formData);

    // Assuming backend returns { token: "...", user: {...} }
    localStorage.setItem("token", res.data.token); // Store token
    localStorage.setItem("user", JSON.stringify(res.data.user)); // Store user data

    alert("Login successful");
    navigate("/feedback");
  } catch (err) {
    alert(err.response?.data?.message || "Error logging in");
  }
};

  return (
    <div className="max-w-md mx-auto bg-white p-6 shadow mt-10">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 w-full" />
        <input name="email" placeholder="Email" onChange={handleChange} className="border p-2 w-full" />
        <input name="password" placeholder="Password" type="password" onChange={handleChange} className="border p-2 w-full" />
        <button type="submit" className="px-4 py-2 bg-amber-800 rounded-md text-white font-monospace">Register</button>
      </form>
    </div>
  );
}
