import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const modes = [
    { id: 1, name: "1 VS 1", maxSlots: 4 },
    { id: 2, name: "2 VS 2", maxSlots: 4 },
    { id: 3, name: "3 VS 3", maxSlots: 4 },
    { id: 4, name: "4 VS 4", maxSlots: 4 },
  ];

  const [slots, setSlots] = useState({
    1: [null, null, null, null],
    2: [null, null, null, null],
    3: [null, null, null, null],
    4: [null, null, null, null],
  });

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-extrabold text-center mb-10">
          <span className="text-[#ff5c1c]">FT CS</span> TOURNAMENT MODES
        </h1>

        {/* Mode Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {modes.map((mode) => (
            <div
              key={mode.id}
              className="bg-[#141414] border border-[#ff5c1c]/40 rounded-2xl p-6 shadow-[0_0_20px_#ff5c1c20] hover:shadow-[0_0_25px_#ff5c1c40] transition-all duration-300"
            >
              <h2 className="text-2xl font-bold mb-4 text-center text-[#ff5c1c]">
                {mode.name}
              </h2>

              {/* Slots */}
              <div className="grid grid-cols-2 gap-4">
                {slots[mode.id].map((player, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-center h-20 bg-[#1c1c1c] border border-[#ff5c1c]/30 rounded-xl shadow-inner hover:bg-[#1f1f1f] transition"
                  >
                    {player ? (
                      <span className="text-white font-semibold">{player}</span>
                    ) : (
                      <span className="text-[#ff5c1c]/70">Empty Slot</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Button */}
              <div className="mt-6 text-center">
                <Link
                  to={`/mode/${mode.id}`}
                  className="inline-block bg-[#ff5c1c] hover:bg-[#ff7333] text-white font-semibold px-6 py-2 rounded-xl shadow-lg shadow-[#ff5c1c]/30 transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
