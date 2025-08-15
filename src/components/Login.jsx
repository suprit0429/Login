import React, { useState } from 'react';
import './Login.css';
import { Facebook, Github } from 'lucide-react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { Link } from 'react-router-dom';
import { auth, googleProvider } from "./firebase";
import { signInWithPopup } from "firebase/auth";

const Login = () => {
    const[email,setEmail] = useState("");
    const [password, setPassword] = useState("");
    const[setError] = useState("");
    
    const handleLogin = async(e) => {
        e.preventDefault(); 
        try {
        await signInWithEmailAndPassword(auth,email, password);
        alert("Login successful!");
        } catch (err) {
            setError(err.message);
        }
    };
      const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Logged in with Google:", result.user);
      alert(`Welcome ${result.user.displayName}`);
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  return (
    <div className="login-wrapper">
      <div className="login-left">
        <div className="illustration">
          <h3>Login your Account to get full User Experience</h3>
          <p>Tip: Upgrade your account to get access to premium features.</p>
        </div>
      </div>
      <div className="login-right">
        <h1>Hello! <span>Welcome Back</span></h1>
        <h3>Login to your account</h3>

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input type="text" id="Email" placeholder="Email" required onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="input-group">
            <input type="password" id="password" placeholder="Password" required onChange={(e) => setPassword(e.target.value)} />
          </div>

          <p className="forgot"><a href="/forgot-password">Forgot password?</a></p>

          <button type="submit" className="login-btn">Login</button>
          <p className="create">Dont have one? <Link to='/register'>register</Link></p>
          <h3>OR</h3>
          <div className="social-buttons">
            <button type="button" className="google" onClick={handleGoogleLogin}>Google</button>
            <button className="facebook"><Facebook /></button>
            <button className="github"><Github /></button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
