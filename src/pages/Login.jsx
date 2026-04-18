import React, { useState } from "react";
import "../assets/css/style.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      alert("Login Successful!");
      window.location.href = "/dashboard"; // redirect after login
    } else {
      alert("Please fill all fields");
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80"
          alt="Welcome"
          className="login-image"
        />
        <div className="welcome-text">
          <h1>Welcome to Visitor Management</h1>
          <p>
            Manage your visitors efficiently and securely. Login to access your
            dashboard and start managing.
          </p>
        </div>
      </div>

      <div className="login-right">
        <div className="logo">Visitor Management</div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-box">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-box">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
