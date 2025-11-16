import React, { useState, useEffect } from "react";

export default function Players() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:4000/api/players")
      .then((res) => res.json())
      .then((data) => {
        setPlayers(data.players);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetch players:", err);
        setLoading(false);
      });
  }, []);

  const formatDate = (datetime) => {
    const d = new Date(datetime);
    return d.toLocaleString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-[#0b0b0f] text-white pt-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-wide text-white drop-shadow-lg">
            🏆 Daftar <span className="text-[#ff5c1c]">Pemain Turnamen</span>
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Data peserta yang telah terdaftar dan diverifikasi
          </p>
        </div>

        {/* Container utama */}
        <div className="bg-[#141414]/80 backdrop-blur-md border border-[#ff5c1c]/30 rounded-2xl shadow-[0_0_25px_#ff5c1c20] overflow-hidden">
          <div className="overflow-x-auto">
            {loading ? (
              <p className="text-center py-10 text-gray-400 text-lg">
                Memuat data pemain...
              </p>
            ) : players.length === 0 ? (
              <p className="text-center py-10 text-gray-400 text-lg">
                Tidak ada data pemain 😔
              </p>
            ) : (
              <table className="w-full text-left border-collapse text-sm md:text-base">
                <thead className="bg-[#1a1a1a] text-[#ff5c1c] uppercase tracking-wider border-b border-[#ff5c1c]/30">
                  <tr>
                    <th className="py-3 px-4">No</th>
                    <th className="py-3 px-4">Nama</th>
                    <th className="py-3 px-4">Mode</th>
                    <th className="py-3 px-4">Skor</th>
                    <th className="py-3 px-4">Paid</th>
                    <th className="py-3 px-4">Verified</th>
                    <th className="py-3 px-4">Tgl Daftar</th>
                    <th className="py-3 px-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {players.map((p, i) => (
                    <tr
                      key={p.id}
                      className="hover:bg-[#ff5c1c]/10 transition duration-200"
                    >
                      <td className="py-3 px-4">{i + 1}</td>
                      <td className="py-3 px-4 font-semibold text-white">
                        {p.name}
                      </td>
                      <td className="py-3 px-4 text-gray-300">{p.mode}</td>
                      <td className="py-3 px-4 text-gray-300">
                        {p.score || "-"}
                      </td>
                      <td className="py-3 px-4">
                        {p.paid ? (
                          <span className="bg-green-600/80 text-xs px-2 py-1 rounded-full font-medium">
                            Yes
                          </span>
                        ) : (
                          <span className="bg-red-600/80 text-xs px-2 py-1 rounded-full font-medium">
                            No
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        {p.verified ? (
                          <span className="bg-blue-600/80 text-xs px-2 py-1 rounded-full font-medium">
                            Yes
                          </span>
                        ) : (
                          <span className="bg-gray-600/80 text-xs px-2 py-1 rounded-full font-medium">
                            No
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-gray-400">
                        {formatDate(p.created_at)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button className="bg-[#ff5c1c] hover:bg-[#ff7333] px-4 py-1 rounded-full text-sm font-semibold transition-all shadow-md shadow-[#ff5c1c]/40">
                          Detail
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
