import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import UsersTable from "./pages/UsersTable";
import TeachersTable from "./pages/TeachersTable";

function App() {
  return (
    <BrowserRouter>
      <nav className="main-nav">
        <Link to="/register" className="nav-link">
          Register
        </Link>
        <Link to="/login" className="nav-link">
          Login
        </Link>
        <Link to="/users" className="nav-link">
          Users
        </Link>
        <Link to="/teachers" className="nav-link">
          Teachers
        </Link>
      </nav>
      <div className="main-content">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<UsersTable />} />
          <Route path="/teachers" element={<TeachersTable />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
