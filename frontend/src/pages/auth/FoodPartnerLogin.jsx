import React from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await axios.post(
      "http://localhost:3000/api/auth/food-partner/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      },
    );
    console.log(response.data);
    navigate("/create-food");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Food Partner Login</h2>
          <p className="muted">Sign in to manage your listings</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">
            Email
            <input type="email" id="email" placeholder="contact@example.com" />
          </label>
          <label htmlFor="password">
            Password
            <input type="password" id="password" placeholder="Your password" />
          </label>

          <button className="btn-primary">Sign in</button>

          <div className="auth-footer">
            <p className="muted">
              Don't have an account?{" "}
              <Link to="/food-partner/register">
                Register as a food partner
              </Link>
            </p>
            <p className="muted">
              Or <Link to="/user/register">Register as a normal user</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
