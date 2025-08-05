import React from 'react';
import { LogOut, X, MessageSquare } from "lucide-react";
import { useAuth } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const profile = "/user.jpg";

const chatHistory = [
  { id: 1, title: "AI Project Ideas" },
  { id: 2, title: "React Debug Help" },
  { id: 3, title: "GPT Design Flow" },
];

function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [, setAuthUser] = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const { data } = await axios.get("http://localhost:4002/api/v1/user/logout", {
        withCredentials: true
      });

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      alert(data.message);
      setAuthUser(null);
      navigate("/login");
    } catch (error) {
      alert(error?.response?.data?.errors || "Logout Failed");
    }
  };

  return (
    <div className="w-64 h-screen flex flex-col bg-aurora bg-[length:400%] animate-background-pan text-white overflow-hidden">

      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Mayank's.ai</h1>
        <button><X className="text-white w-5 h-5" /></button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
        <button className="w-full bg-white/10 hover:bg-white/20 text-sm text-white py-2 px-4 rounded-lg transition">
          + New Chat
        </button>

        {chatHistory.length > 0 ? (
          chatHistory.map(chat => (
            <div
              key={chat.id}
              className="flex items-center gap-2 px-3 py-2 hover:bg-white/10 rounded-md transition cursor-pointer"
            >
              <MessageSquare size={18} />
              <span className="text-sm truncate">{chat.title}</span>
            </div>
          ))
        ) : (
          <div className="text-gray-300 text-sm mt-10 text-center">No Chat History</div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <img src={profile} alt="Profile" className="w-8 h-8 rounded-full" />
          <span className="text-sm">{user?.firstName || "User"}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-white text-sm px-3 py-2 rounded-md hover:bg-white/10 transition"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
