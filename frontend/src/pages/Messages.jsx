import { useEffect, useState, useRef, useContext } from "react";
import api from "../lib/axios";
import io from "socket.io-client";
import ChatSidebar from "../components/ChatSidebar";
import { UserContext } from "../context/context";
import {
  Send,
  Image as ImageIcon,
  MoreVert,
  InfoOutlined,
  AttachFile
} from "@mui/icons-material";

const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5003");

const Messages = () => {
  const { user: currentUser } = useContext(UserContext);
  const [users, setUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [file, setFile] = useState(null);
  const [isSending, setIsSending] = useState(false);

  const scrollRef = useRef();
  const fileInputRef = useRef();
  const token = localStorage.getItem("token");

  // Fetch all users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/api/messages/user-profile");
        setUsers(res.data);
      } catch (err) {
        console.error("Failed to fetch users", err);
      }
    };
    fetchUsers();
  }, []);

  // Fetch messages for selected user
  const fetchMessages = async (userId) => {
    try {
      const res = await api.get(`/api/messages/${userId}`);
      setMessages(res.data);
    } catch (err) {
      console.error("Failed to fetch messages", err);
    }
  };

  // Listen for incoming messages
  useEffect(() => {
    socket.on("newMessage", (msg) => {
      if (activeUser && (msg.sender === activeUser._id || msg.receiver === activeUser._id)) {
        setMessages((prev) => [...prev, msg]);
      }
    });
    return () => {
      socket.off("newMessage");
    };
  }, [activeUser]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if ((!newMessage.trim() && !file) || isSending) return;

    setIsSending(true);
    try {
      const formData = new FormData();
      if (newMessage.trim()) formData.append("message", newMessage);
      if (file) formData.append("image", file);
      formData.append("receiver", activeUser._id);

      const res = await api.post("/api/messages", formData);

      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");
      setFile(null);
    } catch (err) {
      console.error("Send message error", err);
    } finally {
      setIsSending(false);
    }
  };

  const handleSelectUser = (user) => {
    setActiveUser(user);
    fetchMessages(user._id);
  };

  return (
    <div className="flex justify-center bg-gray-100 h-[calc(100vh-64px)] p-0 md:p-4 overflow-hidden">
      <div className="flex w-full max-w-6xl bg-white shadow-xl rounded-none md:rounded-lg overflow-hidden h-full">

        {/* Sidebar */}
        <ChatSidebar
          users={users}
          activeUser={activeUser}
          onSelectUser={handleSelectUser}
        />

        {/* Chat Window */}
        <div className="flex flex-col flex-1 bg-white">
          {activeUser ? (
            <>
              {/* Chat Header */}
              <div className="px-6 py-3 border-b flex justify-between items-center bg-white">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={activeUser.profilePic || "https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg"}
                      alt=""
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 leading-tight">{activeUser.name}</h3>
                    <p className="text-xs text-gray-500">{activeUser.job || "Active now"}</p>
                  </div>
                </div>
                <div className="flex gap-3 text-gray-500">
                  <InfoOutlined className="cursor-pointer hover:text-blue-600 transition-colors" />
                  <MoreVert className="cursor-pointer hover:text-blue-600 transition-colors" />
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 p-6 overflow-y-auto bg-[#f8f9fb] space-y-4">
                {messages.length > 0 ? (
                  messages.map((msg) => {
                    const isOwnMessage = msg.sender === currentUser?._id;
                    return (
                      <div
                        key={msg._id}
                        className={`flex flex-col ${isOwnMessage ? "items-end" : "items-start"}`}
                      >
                        <div
                          className={`max-w-[75%] px-4 py-2.5 rounded-2xl shadow-sm ${
                            isOwnMessage
                              ? "bg-blue-600 text-white rounded-tr-none"
                              : "bg-white text-gray-800 rounded-tl-none border border-gray-100"
                          }`}
                        >
                          {msg.image && (
                            <img
                              src={msg.image}
                              alt="attachment"
                              className="max-w-full rounded-lg mb-2 cursor-pointer hover:opacity-95 transition-opacity"
                              onClick={() => window.open(msg.image, '_blank')}
                            />
                          )}
                          {msg.message && <p className="text-sm leading-relaxed">{msg.message}</p>}
                        </div>
                        <span className="text-[10px] text-gray-400 mt-1 px-1">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    );
                  })
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400">
                    <div className="bg-gray-100 p-4 rounded-full mb-3">
                      <ImageIcon className="!text-4xl text-gray-300" />
                    </div>
                    <p className="text-sm">No messages yet. Say hi!</p>
                  </div>
                )}
                <div ref={scrollRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white border-t">
                {file && (
                  <div className="mb-3 p-2 bg-gray-50 rounded-lg flex items-center justify-between border border-dashed border-gray-300">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <ImageIcon className="text-blue-500" />
                      <span className="text-xs text-gray-600 truncate">{file.name}</span>
                    </div>
                    <button
                      onClick={() => setFile(null)}
                      className="text-xs text-red-500 font-bold hover:underline px-2"
                    >
                      Remove
                    </button>
                  </div>
                )}

                <form onSubmit={handleSend} className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current.click()}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-all"
                    >
                      <AttachFile />
                    </button>
                    <input
                      type="file"
                      hidden
                      ref={fileInputRef}
                      onChange={(e) => setFile(e.target.files[0])}
                    />
                  </div>

                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Write a message..."
                      className="w-full bg-gray-100 border-none rounded-full py-2.5 px-5 text-sm focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={(!newMessage.trim() && !file) || isSending}
                    className={`p-2.5 rounded-full shadow-md transition-all ${
                      (!newMessage.trim() && !file) || isSending
                        ? "bg-gray-200 text-gray-400"
                        : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                    }`}
                  >
                    <Send className="!text-xl" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center bg-gray-50 p-10 text-center">
              <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
                <Send className="!text-5xl text-blue-200 -rotate-45" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Messages</h2>
              <p className="text-gray-500 max-w-xs mx-auto">
                Send private photos and messages to a friend or group.
              </p>
              <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                Send Message
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;
