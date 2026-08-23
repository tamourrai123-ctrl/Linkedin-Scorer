import { useState } from "react";
import axios from "axios";

export default function AdminPanel() {
  const [password, setPassword] = useState("");
  const [visits, setVisits] = useState(null);
  const [error, setError] = useState("");
  const [show, setShow] = useState(false);

  const handleCheck = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/admin/visits?password=${password}`
      );
      setVisits(res.data.visits);
      setError("");
    } catch (err) {
      setError("Wrong password");
      setVisits(null);
    }
  };

  if (!show) {
    return (
      <button
        onClick={() => setShow(true)}
        className="fixed bottom-4 right-4 text-gray-700 text-xs hover:text-gray-500 transition"
        style={{ fontFamily: "Inter" }}
      >
        admin
      </button>
    );
  }

  return (
    <div
      className="fixed bottom-4 right-4 p-4 rounded-2xl"
      style={{
        background: "#0d0d1a",
        border: "1px solid #1a1a3e",
        backdropFilter: "blur(10px)",
        minWidth: "220px",
      }}
    >
      <p
        className="text-gray-400 text-xs mb-3 uppercase tracking-widest"
        style={{ fontFamily: "Inter" }}
      >
        Admin
      </p>
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full bg-transparent border border-gray-700 rounded-lg px-3 py-2 text-gray-300 text-sm outline-none mb-2"
      />
      <button
        onClick={handleCheck}
        className="w-full py-2 rounded-lg text-sm font-medium text-white"
        style={{
          background: "linear-gradient(135deg, #4F8EF7, #8B5CF6)",
          fontFamily: "Space Grotesk",
        }}
      >
        Check Visits
      </button>
      {visits !== null && (
        <p className="text-center text-gray-300 text-sm mt-3">
          Total visits: <span className="text-blue-400 font-bold">{visits}</span>
        </p>
      )}
      {error && (
        <p className="text-center text-red-400 text-xs mt-2">{error}</p>
      )}
      <button
        onClick={() => setShow(false)}
        className="absolute top-2 right-3 text-gray-600 text-xs hover:text-gray-400"
      >
        ✕
      </button>
    </div>
  );
}