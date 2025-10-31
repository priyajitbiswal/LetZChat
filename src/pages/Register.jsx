import axios from "axios";
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const location = useLocation();

  const { email = "", password = "" } = location.state || {};

  const [user, setUser] = useState({
    name: "",
    email: email,
    password: password,
  });

  function handleChange(e) {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleRegist(e) {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3000/register", user);
      if (response.status === 200) {
        alert("Thanks for Registering, Please Login");
        navigate(`/`);
      }
    } catch (error) {
      if (error?.response?.data?.error === "User Exists") {
        alert("User Already Exists, Please Login");
        navigate("/");
      } else {
        alert("Something went wrong. Please try again.");
        console.error(error);
      }
    }
  }

  return (
    <div className="login-container">
      <div className="login-btn-container">
        <button onClick={() => navigate("/")} className="btn small-btn">
          Login
        </button>
      </div>

      <h2 className="heading">
        Create your <span className="highlight">LetZChat</span> account
      </h2>

      <div className="form-wrapper">
        <form onSubmit={handleRegist}>
          <label className="label">Name</label>
          <input
            name="name"
            type="text"
            className="input"
            value={user.name}
            onChange={handleChange}
            required
          />

          <label className="label">Mail-ID</label>
          <input
            type="email"
            name="email"
            className="input"
            value={user.email}
            onChange={handleChange}
            required
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            value={user.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}
