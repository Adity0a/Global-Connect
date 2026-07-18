import React from "react";

const Conversation = ({ user, active, online, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center w-full cursor-pointer transition-all duration-200 gap-3 p-3 mb-1 rounded-lg hover:bg-gray-100 ${
        active ? "bg-blue-50 border-l-4 border-blue-600 shadow-sm" : ""
      }`}
    >
      <div className="relative shrink-0">
        <img
          className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
          src={
            user.profilePic ||
            "https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg"
          }
          alt={user.name}
        />
        <span
          className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
            online ? "bg-green-500" : "bg-gray-400"
          }`}
          title={online ? "Online" : "Offline"}
        />
      </div>
      <div className="overflow-hidden flex-1">
        <div className="flex justify-between items-center">
          <div className={`text-sm font-semibold truncate ${active ? "text-blue-700" : "text-gray-900"}`}>
            {user.name}
          </div>
        </div>
        <div className="text-xs text-gray-500 truncate mt-0.5 italic">
          {user.job || "Tap to chat"}
        </div>
      </div>
    </div>
  );
};

export default Conversation;
