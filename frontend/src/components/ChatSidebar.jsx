import React, { useState } from "react";
import Conversation from "./Conversation";
import { Search } from "@mui/icons-material";

const ChatSidebar = ({ users, activeUser, onSelectUser }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full md:w-80 flex flex-col bg-white border-r border-gray-200">
      {/* Search Header */}
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Messaging</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="Search messages"
            className="w-full bg-gray-100 border-none rounded-md py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400 !text-lg" />
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gray-200">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <Conversation
              key={user._id}
              user={user}
              active={activeUser?._id === user._id}
              online={Math.random() > 0.3} // Placeholder for actual online status
              onClick={() => onSelectUser(user)}
            />
          ))
        ) : (
          <div className="text-center py-10 text-gray-400 text-sm">
            No users found
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;
