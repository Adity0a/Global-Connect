import { useEffect, useState } from "react";
import Card from "../components/Card";
import ProfileCard from "../components/ProfileCard";
import Post from "../components/Post";
import Modal from "../components/Modal";
import AddModal from "../components/AddModal";
import AIChatbot from "../components/AIChatbot";
import TrendingSection from "../components/TrendingSection";
import api from "../lib/axios";
import { jwtDecode } from "jwt-decode";
import { Photo, YouTube, EventNote, Assignment } from "@mui/icons-material";

const Feeds = () => {
  const [addPostModal, setAddPostModal] = useState(false);
  const [posts, setPosts] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");

  const openAdd = () => setAddPostModal(true);
  const closeAdd = () => setAddPostModal(false);

  useEffect(() => {
    (async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const { id } = jwtDecode(token);
        setCurrentUserId(id);

        const res = await api.get("/api/posts/feed", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const normalized = res.data.map((p) => ({
          ...p,
          likes: p.likes || [],
          comments: p.comments || [],
        }));
        setPosts(normalized);
      } catch (e) {
        console.error("feed load failed", e);
      }
    })();
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [
      { ...newPost, likes: newPost.likes || [], comments: newPost.comments || [] },
      ...prev,
    ]);
  };

  const handlePostUpdated = (updated) => {
    setPosts((prev) => prev.map((p) => (p._id === updated._id ? updated : p)));
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((p) => p._id !== postId));
  };

  return (
    <div className="px-5 xl:px-48 py-6 flex gap-5 w-full mt-4 bg-[#f3f2ef]">
      {/* Left Sidebar */}
      <div className="w-[20%] hidden lg:block space-y-4 sticky top-20 h-fit">
        <ProfileCard />
        <Card padding={3}>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-gray-500 font-bold">Profile viewers</span>
              <span className="text-blue-600 font-bold">124</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-gray-500 font-bold">Post impressions</span>
              <span className="text-blue-600 font-bold">1,452</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Feed */}
      <div className="flex-1 max-w-full lg:max-w-[50%] flex flex-col gap-4">
        <Card padding={3}>
          <div className="flex gap-3 items-center mb-3">
             <div
              onClick={openAdd}
              className="flex-1 border border-gray-300 py-2 px-4 rounded-full text-sm font-semibold text-gray-500 hover:bg-gray-100 cursor-pointer transition-all"
            >
              Start a post
            </div>
          </div>
          <div className="flex justify-around items-center">
            <div className="flex items-center gap-1.5 cursor-pointer hover:bg-gray-100 p-1.5 rounded transition-all">
              <Photo className="!text-sm text-blue-400" />
              <span className="text-[10px] font-bold text-gray-500">Media</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:bg-gray-100 p-1.5 rounded transition-all">
              <YouTube className="!text-sm text-green-500" />
              <span className="text-[10px] font-bold text-gray-500">Video</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:bg-gray-100 p-1.5 rounded transition-all">
              <EventNote className="!text-sm text-orange-400" />
              <span className="text-[10px] font-bold text-gray-500">Event</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-pointer hover:bg-gray-100 p-1.5 rounded transition-all">
              <Assignment className="!text-sm text-red-400" />
              <span className="text-[10px] font-bold text-gray-500">Article</span>
            </div>
          </div>
        </Card>

        <div className="flex items-center gap-1">
          <hr className="flex-1 border-gray-300" />
          <span className="text-[10px] text-gray-500">Sort by: <span className="font-bold text-black cursor-pointer">Top</span></span>
        </div>

        <div className="w-full flex flex-col gap-4">
          {posts.length ? (
            posts.map((p) => (
              <Post
                key={p._id}
                post={p}
                currentUserId={currentUserId}
                onUpdated={handlePostUpdated}
                onDeleted={handlePostDeleted}
              />
            ))
          ) : (
            <Card padding={4}><div className="text-center text-gray-500 text-xs">No posts yet</div></Card>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-[25%] hidden md:flex flex-col gap-4 sticky top-20 h-fit">
        <TrendingSection />
        <AIChatbot />

        <div className="px-4 text-[9px] text-gray-500 flex flex-wrap gap-x-3 gap-y-1 justify-center mt-2">
          <span className="hover:underline cursor-pointer">About</span>
          <span className="hover:underline cursor-pointer">Help Center</span>
          <span className="hover:underline cursor-pointer">Privacy & Terms</span>
          <div className="w-full text-center mt-1">
             <span className="font-bold text-blue-700">Global Connect</span> © 2026
          </div>
        </div>
      </div>

      {addPostModal && (
        <Modal closeModal={closeAdd} title="Create Post">
          <AddModal onClose={closeAdd} onCreated={handlePostCreated} />
        </Modal>
      )}
    </div>
  );
};

export default Feeds;
