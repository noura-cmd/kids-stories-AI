import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { GiGhost, GiTreasureMap, GiClown } from "react-icons/gi";

export default function Home() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [language, setLanguage] = useState("English");
  const navigate = useNavigate();
  const section2Ref = useRef(null);

  const types = [
    { type: "Funny", image: "funny-image.png", icon: GiClown, iconColor: "text-red-900", textColor: "text-black", bgColor: "bg-yellow-200", hoverBg: "hover:bg-yellow-300" },
    { type: "Scary", image: "scary.gif", icon: GiGhost, iconColor: "text-black", textColor: "text-black", bgColor: "bg-purple-200", hoverBg: "hover:bg-purple-300" },
    { type: "Adventure", image: "ad-image.jpg", icon: GiTreasureMap, iconColor: "text-yellow-500", textColor: "text-black", bgColor: "bg-green-200", hoverBg: "hover:bg-green-300" },
  ];

  const goToStory = (storyType) => {
    const ageNum = parseInt(age);

    if (!name || isNaN(ageNum) || ageNum < 4 || ageNum > 9) {
      alert("Please enter a valid name and an age between 4 and 9.");
      return;
    }

    navigate(`/generate/${storyType}/${name}/${ageNum}/${language}`);
  };

  const scrollToSection2 = () => {
    section2Ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div 
    className="w-screen overflow-y-scroll snap-y snap-mandatory p-0 m-0">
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

      {/* ========== SECTION 1 | HERO ========== */}
      <section
        className="w-screen h-screen flex flex-col items-center justify-center text-center snap-start"
        style={{
          backgroundImage: "url('bg-home.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundColor: "black",
        }}
      >
        <div className="p-4 md:p-8">
          <h1 className="text-gray-200 text-3xl sm:text-4xl md:text-5xl font-extrabold drop-shadow-lg">
            The{" "}
            <span
              className="text-[#23717B]"
              style={{
                textShadow: `
                  0 0 5px #00fff7,
                  0 0 10px #00fff7,
                  0 0 20px #00fff7,
                  0 0 40px #00fff7
                `,
              }}
            >
              Magical
            </span>{" "}
            Land!
          </h1>

          <h1 className="text-[#82b9c0] text-xl lg:text-4xl sm:text-4xl md:text-2xl drop-shadow-md mt-7 font-medium">
             أرض السحر والعجائب
          </h1>

          <p className="text-[#82b9c0] text-xl sm:text-xl md:text-2xl drop-shadow-md mt-4">
            A place for little readers to explore <span className="text-yellow-200">fun</span>, <span className="text-[#b18dff]">scary</span>, and <span className="text-[#48dbc0]">adventurous</span> stories!
          </p>

          <button
            onClick={scrollToSection2}
            className="w-38 mt-6 sm:mt-8 px-6 sm:px-8 py-2 sm:py-3 bg-white text-black rounded-2xl font-bold shadow-lg hover:scale-105 transform transition-transform duration-300"
          >
            Start
          </button>
        </div>
      </section>

      <section
        className="w-screen min-h-screen flex flex-col items-center justify-center snap-start bg-gradient-to-b from-black to-[#0f2a2d]"
      >
        <h2 className="text-[#82b9c0] lg:text-4xl text-2xl font-medium sm:text-2xl md:text-3xl drop-shadow-md mt-4">
          عِش أجواء الأرض السحرية باللغة التي تفضلها
        </h2>

        <p className="text-gray-300 text-xl text-center max-w-2xl mb-10 mt-4">
           .عالم من القصص الممتعة، حيث يلتقي الخيال بالمغامرة، والضحك بالتشويق
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <img className="w-68 lg:w-90 lg:h-90 h-68 object-cover mb-3 rounded-xl shadow-2xl border-2 border-[#23717B] transform hover:scale-105 transition-transform duration-300"
             src="boy-image.jpg" alt="" />

              <img className="w-68 lg:w-90 lg:h-90 h-68 object-cover mb-3 rounded-xl shadow-2xl border-2 border-[#23717B] transform hover:scale-105 transition-transform duration-300"
             src="space.gif" alt="" />
        </div>
      </section>

      {/* ========== SECTION 2 | ========== */}
      <section
        ref={section2Ref}
        className="w-screen min-h-screen flex flex-col items-center justify-center snap-start bg-black"
      >
        <div className="p-8 w-full max-w-screen-xl flex flex-col items-center gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xl">
            <input
              className="border border-gray-700 bg-black text-white px-3 py-2 rounded w-full sm:w-1/2 focus:outline-none focus:ring-2 focus:ring-[#23717B]"
              placeholder="Child's Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="number"
              className="border border-gray-700 bg-black text-white px-3 py-2 rounded w-full sm:w-1/4 focus:outline-none focus:ring-2 focus:ring-[#23717B]"
              placeholder="Age (4-9)"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              min="4"
              max="9"
            />
            <select
              className="border border-gray-700 bg-black text-white px-3 py-2 rounded w-full sm:w-1/4 focus:outline-none focus:ring-2 focus:ring-[#23717B]"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="English">English</option>
              <option value="Somali">Somali</option>
              <option value="Arabic">عربي</option>
            </select>
          </div>

          <h2 className="text-[#82b9c0] text-3xl font-bold mt-4">
            Choose a Story Type :
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-6xl">
            {types.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.type} className="flex flex-col items-center p-2">
                  <img
                    src={t.image}
                    className="w-40 lg:w-68 lg:h-68 md:w-28 h-40 object-cover mb-3 rounded-xl shadow-2xl border-2 border-[#23717B] transform hover:scale-105 transition-transform duration-300"
                    alt={t.type}
                  />
                  <button
                    onClick={() => goToStory(t.type)}
                    className={`flex items-center justify-center gap-2 w-full max-w-xs px-4 py-2 rounded-xl shadow-xl shadow-gray-800 transform transition-transform  duration-300 hover:scale-105 ${t.bgColor} ${t.hoverBg}`}
                  >
                    <Icon className={`w-5 h-5 float-slow ${t.iconColor}`} />
                    <span className={`text-sm sm:text-base font-extrabold ${t.textColor}`}>
                      {t.type}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
