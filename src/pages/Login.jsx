import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handlLogedIn = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!email || !password) {
      setError("Both field are required");
      setSuccess("");
      return;
    }

    if (!storedUser) {
      setError("No Registered User Found ");
      setSuccess("");
      return;
    }

    if (storedUser.email === email && storedUser.password === password) {
      setError("");
      setSuccess("Login successfully");

      localStorage.setItem("isLoggedin", true);

      setTimeout(() => navigate("/todo"), 500);
    } else {
      setError("invalid Email or password");
      setSuccess("");
    }
  };

  return (
    <div className="w-screen h-screen bg-black text-white flex justify-center items-center">
      <div className="w-auto h-auto  bg-white/35  rounded-2xl shadow-2xl ">
        <h1 className="text-center font-extrabold text-2xl"> login page</h1>
        <form onSubmit={handlLogedIn}>
          <label htmlFor="email" className="ml-3 text-2xl">
            Email:
          </label>
          <br />
          <input
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="p-1 rounded-2xl text-2xl ml-6 mt-2"
          />
          <br />
          <label htmlFor="password" className="text-2xl ml-3">
            Password:
          </label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="p-1 border-2 text-2xl rounded-2xl ml-6 mt-2"
          />
          {error && <p className="text-red-300 text-center mb-2">{error}</p>}
          {success && (
            <p className="text-green-300 text-center mb-2">{success}</p>
          )}

          <button
            type="submit"
            className="p-2 mt-2 bg-blue-800 text-white w-full mb-2 rounded-2xl text-2xl font-extrabold"
          >
            Login
          </button>
        </form>
        <p className="m-3 text-2xl text-center">
          Please register from{" "}
          <Link to="/register" className="text-blue-600">
            here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
