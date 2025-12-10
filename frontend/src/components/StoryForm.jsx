import { useState } from "react";
import { FiHome  } from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api.js";

export default function StoryForm() {
  const { type, childName, age, language } = useParams();
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);
  const [generated, setGenerated] = useState(false);
  const navigate = useNavigate();

  const typeImage = {
    "Funny": "/f-space.gif",
    "Scary": "/scary2.gif",
    "Adventure": "/adv.gif",
  };

  const generateStory = async () => {
    if (generated) return; 
    setGenerated(true);

    try {
      setLoading(true);

      const res = await API.post("/generate-story", {
        name: childName,
        age,
        type,
        childName,
        language,
      });

      setStory(res.data.story);
    } catch (error) {
      alert("Error generating story");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="w-screen min-h-screen flex flex-col items-center justify-center snap-start bg-gradient-to-b from-black to-[#0f2a2d]"
      
    >
      <h1 className="text-xl font-bold mb-4 text-center">
        {childName}'s {type} Story
      </h1>

      <img src={typeImage[type]} className="w-64 h-64 object-cover mb-4 rounded-2xl shadow-lg hover:scale-105 transform transition-transform duration-300 border-2 border-[#23717B] hover:border-[#55b1bd]" />

   <button
  onClick={generateStory}
  disabled={loading || generated}
  className="relative px-6 py-3 text-white font-bold rounded-lg border-2 border-[#23717B] bg-black overflow-hidden shadow-lg hover:shadow-[0_0_25px_rgba(0,255,255,0.6)] transition-shadow duration-300 flex items-center justify-center h-12 w-48"
>
  {loading ? (
  <div className="flex gap-1 w-16 justify-center">
    <span className="w-3 h-3 bg-pink-500 rounded animate-pulse"></span>
    <span className="w-3 h-3 bg-purple-500 rounded animate-pulse delay-150"></span>
    <span className="w-3 h-3 bg-cyan-400 rounded animate-pulse delay-300"></span>
    <span className="w-3 h-3 bg-yellow-400 rounded animate-pulse delay-450"></span>
  </div>
  ) : generated ? (
    "Story Generated"
  ) : (
    "Generate Story"
  )}

  <span className="absolute top-2 left-3 w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
  <span className="absolute bottom-3 left-10 w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
  <span className="absolute top-6 left-14 w-1 h-1 bg-yellow-300 rounded-full animate-pulse"></span>

  <span className="absolute top-3 left-20 w-2 h-1 bg-gradient-to-r from-pink-500 to-yellow-400 rounded-full opacity-70 animate-moveGalaxy2"></span>
  <span className="absolute bottom-8 left-12 w-3 h-1 bg-gradient-to-r from-blue-400 to-teal-400 rounded-full opacity-70 animate-moveGalaxy3"></span>
</button>

      {story && (
        <div className="bg-[#23717B] p-4 rounded text-xl font-medium shadow w-full max-w-md leading-6 mt-4 border-2 border-[#113d43] ">
          {story}
        </div>
      )}

      <button
        className="w-38 h-12 mt-6 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 bg-[#FFDB58] text-black flex items-center rounded-2xl border-2 border-[#dfd9c1] hover:border-[#f8f7f7] font-extrabold shadow-lg hover:scale-105 transform transition-transform duration-300"
        onClick={() => navigate(`/stories/${childName}`)}
      >
        My Stories 
      </button>

      <button
        className="w-28 h-10 mt-6 sm:mt-8 px-6 sm:px-8 py-1 mb-10 sm:py-3 bg-[#23717B] text-black text-sm flex justify-center items-center rounded-2xl font-bold shadow-lg hover:scale-105 border-2 border-[#7fd3df] hover:border-[#caeff4] transform transition-transform duration-300"
        onClick={() => navigate("/")}
      >
      <FiHome size={20} />
      </button>
    </div>
  );
}
