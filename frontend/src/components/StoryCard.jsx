import { useState } from "react";
import API from "../services/api";

export default function StoryCard({ story, onDelete }) {
  const [open, setOpen] = useState(false);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this story?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/stories/${id}`);
      onDelete(id);
    } catch (error) {
      console.error("Error deleting story:", error);
    }
  };

  return (
    <div className="bg-red">
      <div
        onClick={() => setOpen(true)}
        className="relative bg-[#23717B] p-3 rounded-2xl cursor-pointer hover:scale-105 transition transform md:w-60 md:h-48 w-40 h-36 overflow-hidden"
      >

        <h2 className="font-bold text-white text-center">{story.name}</h2>
        <p className="text-xs text-white mt-1 text-center">Age: {story.age}</p>
        <p className="text-xs text-white mt-2 line-clamp-3">{story.story}</p>
        <p className="text-[10px] text-[#e4df4c] mt-2 text-center"> Tap to see full story</p>
      </div>

      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#23717B] w-[90%] max-w-lg p-6 rounded-3xl relative text-white animate-scaleIn">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-4 text-xl text-red-400 hover:text-red-600"
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-1 text-center">{story.name}</h2>
            <p className="text-sm mb-3 text-center">Age: {story.age}</p>
            <div className="max-h-[60vh] overflow-y-auto text-sm leading-relaxed">{story.story}</div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete(story._id);
          }}
          className="
            absolute top-5 left-7 
            px-2 py-0.5 text-xs font-bold
            text-red-300
            border border-red-400
            rounded-md
            shadow-[0_0_5px_#ff4d4d,0_0_15px_#ff4d4d]
            hover:bg-red-500
            hover:text-white
            hover:shadow-[0_0_10px_#ff0000,0_0_25px_#ff0000]
            transition-all duration-300
          "
        >
          DELETE
        </button>
          </div>
        </div>
      )}
    </div>
  );
}
