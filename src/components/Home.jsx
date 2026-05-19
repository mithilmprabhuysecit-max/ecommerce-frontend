import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-gray-200 rounded-xl p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Welcome to MyShop
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            Manage your account details and view your personal information.
          </p>
          
          <Link to="/profile">
            <button className="w-full bg-gray-800 text-white font-medium py-2.5 px-6 rounded-lg hover:bg-gray-900 transition duration-200 text-sm">
              View Profile
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
