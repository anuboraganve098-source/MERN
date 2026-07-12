import React, { useState } from "react";
import "./login.css";
import { Link } from "react-router";
import Swal from "sweetalert2";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const logincheck = async () => {
    try {
      const response = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      Swal.fire({
        title: "Success!",
        text: `${response.data} ❤️`,
        icon: "success",
      });

      navigate("/body");
    } catch (e) {
      Swal.fire({
        title: "Login Failed",
        text: e.response?.data || e.message,
        icon: "error",
      });
    }
  };

  return (
    <div className="main-container">

      <div className="login-box">

        <h1 className="login-title">BookVerse</h1>

        <p className="login-subtitle">
          Welcome Back 👋
        </p>

        <label>Email</label>

        <input
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="login-button-style"
          onClick={logincheck}
        >
          Login
        </button>

        <p className="para-style-dont-have-acc">
          Don't have an account?

          <Link to="/signin"> Sign Up</Link>
        </p>

      </div>

    </div>
  );
};

export default Login;