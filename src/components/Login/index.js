import React, { Component } from "react";
import "./index.css";

class Login extends Component {
  state = {
    username: "",
    password: ""
  };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  login = async () => {
    try {
      const res = await fetch("http://localhost:5000/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: this.state.username,
          password: this.state.password
        })
      });

      if (res.status === 403) {
        alert("Already logged in on another device");
        return;
      }

      if (!res.ok) {
        alert("Invalid username/password");
        return;
      }

      const data = await res.json();
      localStorage.setItem("token", data.token);

      // 🔑 NO setState, NO Redirect
      window.location.href = "/items";
    } catch {
      alert("Server error");
    }
  };

  render() {
    return (
      <div className="login-page">
        <div className="login-card">
          <div className="login-left">
            <div className="left-content">
              <h2>Look Me</h2>
              <p>Create your Corporate Profile</p>
            </div>
          </div>

          <div className="login-right">
            <h3>Login</h3>

            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={this.handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              onChange={this.handleChange}
            />

            <button onClick={this.login}>Login</button>
          </div>
        </div>
      </div>
    );
  }
}

export default Login;
