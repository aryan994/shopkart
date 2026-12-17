import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('USER');

    const navigate = useNavigate();

    function handleRegister(e) {
        e.preventDefault();

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const exists = users.find((u) => u.email === email);

        if (exists) {
            alert("Email already registered!");
            return;
        }

        const newUser = {
            name,
            email,
            password,
            role
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        alert("Registration Successful!");

        navigate("/login");
    }

    return (
        <div className="container mt-5">

            <div className="card p-4 shadow mx-auto" style={{maxWidth: "450px"}}>

                <h2 className="text-center mb-4">Register</h2>

                <form onSubmit={handleRegister}>

                    <div className="mb-3">
                        <label>Name</label>
                        <input
                            type="text"
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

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

                    <div className="mb-3">
                        <label>Role</label>
                        <select
                            className="form-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="USER">User</option>
                            <option value="ADMIN">Admin</option>
                        </select>
                    </div>

                    <button className="btn btn-success w-100">
                        Register
                    </button>

                </form>

            </div>
        </div>
    );
}

export default Register;