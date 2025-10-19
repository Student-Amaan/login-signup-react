import React, { useState } from "react";
import { Link, Outlet, useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFromData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, password } = formData;

    if (!name || !email || !password) {
      setError("All field are required");
      setSuccess("");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("inviled email formate");
      setSuccess("");
      return;
    }

    if (password.length < 6) {
      setError("password must at least 6 character");
      setSuccess("");
      return;
    }

    localStorage.setItem("user", JSON.stringify(formData));
    setError("");
    setSuccess("Registration successfully");
    

    setTimeout(() => navigate("/login"),500);
  };

  return (
    <div className="w-screen h-screen bg-black text-white flex justify-center items-center">
      <div>
        <Outlet />
      </div>
      <div className="w-auto h-auto  bg-white/35 rounded-2xl shadow-2xl ">
        <h1 className="text-center font-extrabold text-2xl"> Register page</h1>
        <form onSubmit={handleSubmit}>
          <label htmlFor="name" className="ml-3 text-2xl">
            Name:
          </label>
          <br />
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            type="text"
            placeholder="Name"
            className="p-1 rounded-2xl text-2xl ml-6 mt-2"
          />
          <br />
          <label htmlFor="email" className="ml-3 text-2xl">
            Email:
          </label>
          <br />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="text"
            placeholder="Email"
            className="p-1 rounded-2xl text-2xl ml-6 mt-2"
          />
          <br />
          <label htmlFor="password" className="text-2xl ml-3">
            Password:
          </label>
          <br />
          <input
            name="password"
            value={formData.password}
            onChange={handleChange}
            type="text"
            placeholder="Password"
            className="p-1 border-2 text-2xl rounded-2xl ml-6 mt-2"
          />

          {error && <p className="text-red-200 text-center">{error}</p>}
          {success && <p className="text-green-200 text-center">{success}</p>}

          <button
            type="submit"
            className="p-2 mt-2 bg-blue-800 text-white w-full mb-2 rounded-2xl text-2xl font-extrabold"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
