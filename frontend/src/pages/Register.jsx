import React, { useState } from "react";
import API from "../api";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    first_name: "",
    last_name: "",
    password: "",
    university_name: "",
    gender: "Male",
    year_joined: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/register", form);
      alert("Registration successful");
    } catch (err) {
      alert(err.response?.data?.message || "Error");
    }
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Register</h2>
      <form className="styled-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>First Name</label>
          <input
            name="first_name"
            placeholder="First Name"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>Last Name</label>
          <input
            name="last_name"
            placeholder="Last Name"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>University</label>
          <input
            name="university_name"
            placeholder="University"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select name="gender" onChange={handleChange} className="form-input">
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
        <div className="form-group">
          <label>Year Joined</label>
          <input
            name="year_joined"
            placeholder="Year Joined"
            onChange={handleChange}
            className="form-input"
          />
        </div>
        <button type="submit" className="form-btn">
          Register
        </button>
      </form>
    </div>
  );
}
