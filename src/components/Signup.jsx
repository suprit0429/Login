import React, { useState } from "react";
import "./Signup.css";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { Link } from "react-router-dom";
import { auth } from "./firebase"; // Ensure you import the auth instance from your firebase.js

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  
const validatePassword = (pwd) => {
    const regex = /^(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
    return regex.test(pwd);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if(!validatePassword(password)) {
      setError("Password must be at least 8 characters long and contain a special character.");
      return;
    }
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registration successful!");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="register-page">
    <div className="register-wrapper">
      <div className="register-left">
        <div className="register-illustration">
          <h3>Create Your Account and Start Your Journey</h3>
          <p>Enjoy full access to our features after signing up.</p>
        </div>
      </div>
      <div className="register-right">
        <h1>Welcome <span>New User</span></h1>
        <h3>Create your account</h3>

        <form onSubmit={handleRegister}>
          <div className="register-input-group">
            <input
              type="email"
              placeholder="Email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="register-input-group">
            <input
              type="password"
              placeholder="Password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button type="submit" className="register-btn">Register</button>
        </form>

        <p className="register-link">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
    </div>
  );
};

export default Signup;
