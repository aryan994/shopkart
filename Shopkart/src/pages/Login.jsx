import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    function handleLogin(e) {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {

            localStorage.setItem("user", JSON.stringify(user));

            alert("Login Successful!");

            navigate("/");

            window.location.reload();

        } else {
            alert("Invalid Email or Password");
        }
    }

    return (
        <div className="container mt-5">

            <div className="card p-4 shadow mx-auto" style={{maxWidth: "450px"}}>

                <h2 className="text-center mb-4">Login</h2>

                <form onSubmit={handleLogin}>

                    <div className="mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button className="btn btn-primary w-100">
                        Login
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Login;