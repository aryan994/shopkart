import React from 'react';
import { useForm } from 'react-hook-form';
function Form() {

    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    function onSubmit(data) {
        console.log(data);
        alert("Registration Successful!");
    }

    return (
        <div className="container mt-5 mb-5">
            <div className="card p-4 shadow">

                <h2 className="text-center mb-4">
                    Student Registration
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>

                    {/* Full Name */}
                    <div className="mb-3">
                        <label>Full Name</label>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter Full Name"
                            {...register("fullName", {
                                required: "Full Name is required",
                                pattern: {
                                    value: /^[A-Za-z]+(?: [A-Za-z]+)+$/,
                                    message: "Enter your first and last name using letters only"
                                }
                            })}
                        />
                        <p className="text-danger">
                            {errors.fullName?.message}
                        </p>
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter Email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Enter a valid email address"
                                }
                            })}
                        />
                        <p className="text-danger">
                            {errors.email?.message}
                        </p>
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label>Password</label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Enter Password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters"
                                },
                                pattern: {
                                    value: /^(?=.*[A-Z])(?=.*[!@#$%^&*]).+$/,
                                    message: "Password must contain one capital letter and one special symbol"
                                }
                            })}
                        />
                        <p className="text-danger">
                            {errors.password?.message}
                        </p>
                    </div>

                    {/* Phone Number */}
                    <div className="mb-3">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            className="form-control"
                            placeholder="Enter 10 Digit Phone Number"
                            {...register("phone", {
                                required: "Phone Number is required",
                                pattern: {
                                    value: /^[0-9]{10}$/,
                                    message: "Phone Number must contain exactly 10 digits"
                                }
                            })}
                        />
                        <p className="text-danger">
                            {errors.phone?.message}
                        </p>
                    </div>

                    {/* Age */}
                    <div className="mb-3">
                        <label>Age</label>
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Enter Age"
                            {...register("age", {
                                required: "Age is required",
                                valueAsNumber: true,
                                min: {
                                    value: 18,
                                    message: "Minimum age must be 18"
                                },
                                max: {
                                    value: 60,
                                    message: "Maximum age must be 60"
                                }
                            })}
                        />
                        <p className="text-danger">
                            {errors.age?.message}
                        </p>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Register
                    </button>

                </form>
            </div>
        </div>
    );
}

export default Form;