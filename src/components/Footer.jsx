import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-200 text-center p-4 mt-8">
      <p>© {new Date().getFullYear()} AI + React Screening Test</p>
    </footer>
  );
}
