import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target.fullName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/user/register",
      {
        fullName,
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
          <h2>User Register</h2>
          <p className="muted">Create your account to get started</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="fullName">
            Name
            <input type="text" id="fullName" placeholder="John Doe" />
          </label>
          <label htmlFor="email">
            Email
            <input type="email" id="email" placeholder="you@example.com" />
          </label>
          <label htmlFor="password">
            Password
            <input
              type="password"
              id="password"
              placeholder="Create a password"
            />
          </label>

          <button className="btn-primary">Create account</button>

          <div className="auth-footer">
            <p className="muted">
              Already have an account? <Link to="/user/login">Sign in</Link>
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

export default UserRegister;
