import axios from "axios";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";

const Login = () => {
  const { setUsername } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const emailRef = useRef();
  useEffect(() => {
    localStorage.removeItem("login");
    localStorage.removeItem("user");
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res = await axios.get(`${import.meta.env.VITE_API_URL}/login`);
      let final_data = res.data;

      let find_data = final_data.find(
        (elem) => elem.email === email && elem.password === password,
      );

      if (find_data) {
        localStorage.setItem("login", JSON.stringify(true));
        localStorage.setItem("user", JSON.stringify(find_data));
        navigate("/home");
        setUsername(find_data.name)
      } else {
        alert("Login Failed");
      }
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert("Error connecting to server");
    }
  };

  return (
    <div className="h-screen w-screen flex bg-gray-50">
      <div className="border m-auto flex flex-col justify-center items-center rounded-lg shadow-md p-8 bg-white">
        <h1 className="text-3xl font-bold mb-6 text-gray-700">Login Page</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center space-y-4 w-full"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="p-3 w-80 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
          >
            Login
          </button>
        </form>
        <Link
          to="/register"
          className="mt-4 p-3 border rounded-lg w-80 text-center text-gray-700 hover:bg-gray-100 transition"
        >
          Register
        </Link>
      </div>
    </div>
  );
};

export default Login;
