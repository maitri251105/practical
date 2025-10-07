import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if(username=="admin" && password == "1234"){
    if (!username.trim()) {
      alert("Please enter a username");
      return;
    }

    localStorage.setItem("user", JSON.stringify({ username }));
    alert(`Welcome, ${username}!`);
    navigate("/movies");
  }else{
    alert("Invalid Username/Password")
  }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4">Login</h2>
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username:
          </label>
          <input
            id="username"
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username"
            autoFocus
          />
        </div>
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Password:
          </label>
          <input
            id="password"
            type="text"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}
