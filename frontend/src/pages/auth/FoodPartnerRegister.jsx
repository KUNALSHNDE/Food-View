import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../styles/auth.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

    const response = await axios
      .post(
        "http://localhost:3000/api/auth/food-partner/register",
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
        },
        { withCredentials: true },
      )
      .then((response) => {
        console.log(response.data);
        navigate("/create-food"); // Redirect to create food page after successful registration
      })
      .catch((error) => {
        console.error("There was an error registering!", error);
      });
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Food Partner Register</h2>
          <p className="muted">Join as a food partner to grow your business</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="businessName">
            Business Name
            <input
              type="text"
              id="businessName"
              placeholder="Your business name"
            />
          </label>

          <label htmlFor="contactName">
            Contact Name
            <input
              type="text"
              id="contactName"
              placeholder="Primary contact name"
            />
          </label>

          <label htmlFor="email">
            Contact Email
            <input type="email" id="email" placeholder="contact@example.com" />
          </label>

          <label htmlFor="phone">
            Phone
            <input type="tel" id="phone" placeholder="+1 (555) 555-5555" />
          </label>

          <label htmlFor="address">
            Address
            <textarea
              id="address"
              placeholder="Street address, city, state, ZIP"
              rows="3"
            ></textarea>
          </label>

          <label htmlFor="password">
            Password
            <input
              type="password"
              id="password"
              placeholder="Create a password"
            />
          </label>

          <button className="btn-primary" type="submit">
            Register
          </button>

          <div className="auth-footer">
            <p className="muted">
              Already registered? <Link to="/food-partner/login">Sign in</Link>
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

export default FoodPartnerRegister;
