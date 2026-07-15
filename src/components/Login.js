import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./auth";

export const Login = () => {
    const [user, setUser] = useState('');
    const auth = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const redirectPath = location.state?.path || '/profile';

    const handleLogin = (event) => {
        event.preventDefault();

        if (!user.trim()) {
            return;
        }

        auth.login(user.trim());
        navigate(redirectPath, { replace: true });
    };

    return (
        <div className="login-page">
            <form className="login-card" onSubmit={handleLogin}>
                <h2>Welcome back</h2>
                <p>Sign in to access your profile.</p>
                <label className="login-field">
                    <span>Username</span>
                    <input
                        type="text"
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        placeholder="Enter your username"
                    />
                    <span>Password</span>
                    <input type="password" placeholder="Enter your password" />
                </label>
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;