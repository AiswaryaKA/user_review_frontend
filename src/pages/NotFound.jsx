import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
      <Link to="/" className="text-blue-600 underline mt-4 block">
        Go back to home
      </Link>
    </div>
  );
}
