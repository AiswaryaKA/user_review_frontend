import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-yellow-600 text-white p-4 shadow">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="font-bold text-lg">
          AI + React App
        </Link>
        <div className="space-x-4">
          
          <Link to="/signup"><button className="p-2 bg-amber-800 rounded-md font-medium">Sign Up</button></Link>
          <Link to="/signin" className="font-medium">Sign In</Link>
        </div>
      </div>
    </nav>
  );
}
