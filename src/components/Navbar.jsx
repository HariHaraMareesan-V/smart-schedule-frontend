import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand d-flex align-items-center" to="/">
        <img src="/logo.png" alt="Logo" height="40" className="me-2" />
        Smart Schedule
      </Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">Signup</Link>
        <Link className="nav-link" to="/login">Login</Link>
        <Link className="nav-link" to="/admin">Admin</Link>
        <Link className="nav-link" to="/faculty">Faculty</Link>
        <Link className="nav-link" to="/student">Student</Link>
      </div>
    </nav>
  );
}
