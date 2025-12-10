import { useEffect, useState } from "react";
import { FiHome  } from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import StoryCard from "./StoryCard.jsx";
import API from "../services/api.js";

export default function Stories() {
  const { childName, age } = useParams();
  const [stories, setStories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get(`/stories/${childName}`)
      .then((res) => setStories(res.data))
      .catch(() => alert("خطاء في تحميل القصص"));
  }, [childName]);

  const handleDelete = async (id) => {
  try {
    await API.delete(`/stories/${id}`);

    setStories(prev => prev.filter(story => story._id !== id));
  } catch (error) {
    console.error("Error deleting story:", error);
  }
};

 return (
  <div className="w-screen min-h-screen overflow-y-scroll bg-gradient-to-b from-black to-[#0f2a2d] p-0 m-0 flex flex-col items-center pt-6">
    <style>{`
      body, html { margin: 0; padding: 0; overflow-x: hidden; } 
      @keyframes floatY {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
        100% { transform: translateY(0px); }
      }
      .float-slow {
        animation: floatY 3s ease-in-out infinite;
      }
      section { margin: 0 !important; padding: 0 !important; }
    `}</style>

    <h1 
    className="text-yellow-200 text-2xl sm:text-3xl md:text-4xl font-extrabold drop-shadow-lg mb-6 text-center"
      style={{
                textShadow: `
                  0 0 5px #00fff7,
                  0 0 10px #00fff7,
                  0 0 20px #00fff7,
                  0 0 40px #00fff7
                `,
              }}>
      {childName} Stories
    </h1>

    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 w-full max-w-6xl ml-4 mb-4">
      {stories.map((story) => (
        <StoryCard
          key={story._id}
          story={story}
          onDelete={handleDelete}
        />
      ))}
    </div>

    <button
      className="fixed top-4 right-4 
        w-10 sm:w-12 md:w-12 lg:w-14
        aspect-square 
        bg-[#23717B] text-black
        flex justify-center items-center
        rounded-2xl font-bold
        shadow-lg hover:scale-105
        border-2 border-[#7fd3df] hover:border-[#caeff4]
        transform transition-transform duration-300
        z-50 mr-5"
      onClick={() => navigate("/")}
    >
      <FiHome className="w-1/2 h-1/2" />
    </button>
  </div>
);
}