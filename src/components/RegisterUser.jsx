import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterUser = () => {
  const logo = [
    "./logo1.png",
    "./logo2.png",
    "./logo3.png",
    "./logo4.png",
  ];
  const randomLogo = logo[Math.floor(Math.random() * logo.length)];

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    icon: randomLogo,
  });

  let navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post(`${import.meta.env.VITE_API_URL}/login`, data)
      .then(() => {
        alert("User Registered Successfully");
        navigate("/");
      })
      .catch(() => alert("Error registering user"));
  };

  return (
    <div className="h-screen w-screen flex bg-gray-50">
      <div className="border m-auto flex flex-col justify-center items-center rounded-lg shadow-md p-8 bg-white">
        <h1 className="text-3xl font-bold mb-6 text-gray-700">Register Page</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center space-y-4 w-full"
        >
          <img
            src={data.icon}
            alt="profile icon"
            className="w-20 h-20 rounded-full border mb-4"
          />
          <input
            type="text"
            placeholder="Enter your name"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={data.name}
            onChange={(e) => setData({ ...data, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Enter your email"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={data.email}
            onChange={(e) => setData({ ...data, email: e.target.value })}
          />
          <input
            type="password"
            placeholder="Enter your password"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={data.password}
            onChange={(e) => setData({ ...data, password: e.target.value })}
          />
          <input
            type="tel"
            placeholder="Enter your phone number"
            className="p-3 border rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={data.phone}
            onChange={(e) => setData({ ...data, phone: e.target.value })}
          />
          <button
            type="submit"
            className="p-3 w-80 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterUser;
