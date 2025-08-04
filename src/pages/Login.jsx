import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveToken } from "../utils/auth"; // Optional if you want to save token

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const dummyEmail = "sejal@gmail.com";
    const dummyPassword = "123456";

    if (email === dummyEmail && password === dummyPassword) {
      // ✅ Optional: save a dummy token
      saveToken("fake-jwt-token");

      // ✅ Mark user as logged in (can also use Context or Redux later)
      localStorage.setItem("isLoggedIn", "true");

      setMessage("✅ Login successful!");

      setTimeout(() => {
        navigate("/register");
      }, 1000);
    } else {
      setMessage("❌ Invalid credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 rounded shadow-md w-80 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center ">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Login
        </button>

        {message && (
          <p className="text-center text-sm font-medium text-red-500">{message}</p>
        )}
      </form>
    </div>
  );
};

export default Login;
