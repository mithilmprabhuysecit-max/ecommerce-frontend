import React from "react";
import Navbar from "./Navbar";

const Profile = () => {
  const userdata = JSON.parse(localStorage.getItem("user"));

  if (!userdata) {
    return (
      <div>
        <Navbar />
        <div className="text-center mt-12">
          <p className="text-lg font-medium text-gray-600">No user logged in</p>
          <p className="text-gray-400 text-sm mt-1">Please log in to view your details.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      
      <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-xl p-6 mt-12 shadow-sm">
        <h2 className="text-xl font-bold text-gray-800 text-center mb-6">
          Account Profile
        </h2>
        
        <div className="flex flex-col items-center mb-6">
          <img
            src={userdata.icon}
            alt="profile icon"
            className="w-20 h-20 rounded-full border border-gray-200 object-cover mb-2"
          />
          <h3 className="text-lg font-semibold text-gray-800">{userdata.name}</h3>
        </div>

        <div className="space-y-4 border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between py-1">
            <span className="text-gray-400 font-medium text-sm w-24">Email</span>
            <span className="text-gray-700 text-sm text-right flex-1 break-all font-medium">
              {userdata.email}
            </span>
          </div>
          
          <div className="flex items-center justify-between py-1">
            <span className="text-gray-400 font-medium text-sm w-24">Phone</span>
            <span className="text-gray-700 text-sm text-right flex-1 font-medium">
              {userdata.phone || "Not Provided"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
