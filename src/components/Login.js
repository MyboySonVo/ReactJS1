import React, { useState } from 'react';
import './Login.css';

const Login = () => {
    const [isSignIn, setIsSignIn] = useState(true);

    // thêm 2 dòng này
    const [passwordVisible, setPasswordVisible] = useState(false);
    const togglePassword = () => setPasswordVisible(!passwordVisible);

    const toggleForm = () => {
        setIsSignIn(!isSignIn);
    };

    return (
        <div className="login-container">
            <div className="login-form">
                <h1>Gradiator</h1>

                <h2>{isSignIn ? "Welcome Back Creative!" : "Create an Account"}</h2>
                <p>We Are Happy To See You Again</p>

                <div className="toggle-container">
                    <button 
                        className={`toggle-button ${isSignIn ? 'active' : ''}`} 
                        onClick={toggleForm}
                    >
                        Sign in
                    </button>
                    <button 
                        className={`toggle-button ${!isSignIn ? 'active' : ''}`} 
                        onClick={toggleForm}
                    >
                        Sign up
                    </button>
                </div>

                {/* Email Input */}
                <div className="input-container">
                    <input type="email" placeholder="Enter your email" />
                    <i className="fas fa-envelope input-icon"></i>
                </div>

                {/* Password Input */}
                <div className="input-container">
                    <input 
                        type={passwordVisible ? "text" : "password"} 
                        placeholder="Enter your password" 
                    />
                    <i 
                        className={`fas ${passwordVisible ? "fa-eye-slash" : "fa-eye"} input-icon`} 
                        onClick={togglePassword}
                        style={{ cursor: "pointer" }}
                    ></i>
                </div>

                <div className="remember-me-container">
                    <div className="remember-me">
                        <input type="checkbox" id="remember" />
                        <label htmlFor="remember">Remember me</label>
                    </div>
                    <a href="#">Forgot Password?</a>
                </div>

                <button className="login-button">Login</button>
                <div className="or-divider">OR</div>
                <div className="social-login">
                    <button className="button button-apple">Log in with Apple</button>
                    <button className="button button-google">Log in with Google</button>
                </div>
            </div>

            {/* Copyright */}
            <div className="copyright">
                <p>© 2025 Gradiator. All rights reserved.</p>
                <p>Unauthorized use or reproduction of any content is prohibited. For more information, visit Terms of Service.</p>
            </div>
        </div>
    );
};

export default Login;
