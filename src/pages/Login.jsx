import axios from "axios";
import React, { useRef, useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const passwordRef = useRef(null);
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  useEffect(() => {
    const existingUser = localStorage.getItem("user");
    if (existingUser) navigate("/home");
  }, []);

  function handleChange(e) {
    setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleLogin(e) {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/login", user);
      if (response.status === 200) {
        const { id, name, email } = response.data;
        localStorage.setItem("user", JSON.stringify({ id, name, email }));
        navigate("/home");
      }
    } catch (error) {
      if (error?.response?.data?.error === "No user Found") {
        alert("User does not exist, please create an account");
        navigate("/register", {
          state: { email: user.email, password: user.password },
        });
      } else if (error?.response?.data?.error === "Incorrect Password") {
        alert("Incorrect Password");
        passwordRef.current?.focus();
        setUser((prev) => ({ ...prev, password: "" }));
      }
    }
  }

  return (
    <div className="login-container">
      <h2 className="heading">
        Sign in to your <span className="highlight">LetZChat</span> account
      </h2>

      <div className="form-wrapper">
        <form onSubmit={handleLogin}>
          <label className="label">Email Address</label>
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
            ref={passwordRef}
            required
          />

          <button type="submit" className="btn">
            Sign in
          </button>

          <Link to="/register" className="register-link">
            register
          </Link>
        </form>
      </div>
    </div>
  );
}
