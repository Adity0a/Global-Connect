import { useEffect, useState } from "react";
import Card from "./Card";
import api from "../lib/axios";
import {jwtDecode} from "jwt-decode";

const ProfileCard = () => {
  const [profile, setProfile] = useState(null);

  const getUserProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found");
        return;
      }

      const decoded = jwtDecode(token);
      const userId = decoded.id;

      const res = await api.get(`/api/users/${userId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProfile(res.data);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  useEffect(() => {
    getUserProfile();
  }, []);

  if (!profile) {
    return <Card padding={2}><div className="text-center text-gray-400 text-xs">Loading...</div></Card>;
  }

  return (
    <Card padding={0}>
      <div className="relative">
        <div className="w-full h-14 rounded-t-md overflow-hidden bg-blue-700">
          <img
            src="https://thumbs.dreamstime.com/b/abstract-network-vector-concept-world-globe-internet-global-connection-background-abstract-network-vector-concept-103318227.jpg"
            className="w-full h-full object-cover opacity-70"
            alt="Banner"
          />
        </div>
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
          <img
            src={profile.profilePic || "https://static.vecteezy.com/system/resources/previews/000/439/863/non_2x/vector-users-icon.jpg"}
            className="rounded-full h-14 w-14 border-2 border-white shadow-md object-cover bg-white"
            alt={profile.name}
          />
        </div>
      </div>
      <div className="pt-8 pb-3 px-4 text-center border-b border-gray-100">
        <div className="text-sm font-bold text-gray-800 hover:text-blue-700 hover:underline cursor-pointer transition-colors">
          {profile.name}
        </div>
        <div className="text-[10px] text-gray-500 mt-1 leading-tight px-1 italic">
          {profile.bio ? (profile.bio.length > 60 ? profile.bio.substring(0, 60) + "..." : profile.bio) : "Global Connect User"}
        </div>
      </div>
      <div className="p-3 space-y-2 bg-white">
        <div className="flex justify-between items-center text-[10px]">
          <span className="text-gray-400 font-bold uppercase tracking-tighter">Location</span>
          <span className="text-gray-700 font-bold">{profile.location || "N/A"}</span>
        </div>
        <div className="flex justify-between items-center text-[10px]">
          <span className="text-gray-400 font-bold uppercase tracking-tighter">Company</span>
          <span className="text-blue-600 font-bold truncate max-w-[100px] text-right">
            {profile.company || "N/A"}
          </span>
        </div>
      </div>
      <div className="p-2 bg-gray-50 rounded-b-md border-t border-gray-100 text-center">
         <span className="text-[10px] font-bold text-blue-600 cursor-pointer hover:text-blue-800 transition-colors">
           View Profile
         </span>
      </div>
    </Card>
  );
};

export default ProfileCard;
