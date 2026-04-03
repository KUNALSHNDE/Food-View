import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      },
    );

    console.log(response.data);

    navigate("/");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>User Login</h2>
          <p className="muted">Welcome back — please sign in</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">
            Email
            <input type="email" id="email" placeholder="you@example.com" />
          </label>
          <label htmlFor="password">
            Password
            <input type="password" id="password" placeholder="Your password" />
          </label>

          <button className="btn-primary">Sign in</button>

          <div className="auth-footer">
            <p className="muted">
              Don't have an account?{" "}
              <Link to="/user/register">Register as a user</Link>
            </p>
            <p className="muted">
              Or{" "}
              <Link to="/food-partner/register">
                Register as a food partner
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserLogin;
