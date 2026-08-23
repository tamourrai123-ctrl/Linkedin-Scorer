import { useState } from "react";
import axios from "axios";
import Background3D from "./components/Background3D.jsx";
import PasteInput from "./components/PasteInput.jsx";
import ScoreOrb from "./components/ScoreOrb.jsx";
import RadarChartComponent from "./components/RadarChart.jsx";
import CategoryCard from "./components/CategoryCard.jsx";
import AdminPanel from "./components/AdminPanel.jsx";
import ShareCard from "./components/ShareCard.jsx";

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

    const handleScore = async (data, type) => {
    setIsLoading(true);
    setError("");
    try {
      let res;
      if (type === "pdf") {
        const formData = new FormData();
        formData.append("pdf", data);
        res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/score/pdf`,
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );
      } else {
        res = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/score`,
          { profileText: data }
        );
      }
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError("");
  };

  return (
    <div className="relative min-h-screen w-screen flex flex-col items-center">
      <Background3D />
      <AdminPanel />

      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          animation: "fadeIn 0.6s ease",
        }}
      >
        {!result ? (
          <div className="w-full flex flex-col items-center">
            <PasteInput onScore={handleScore} isLoading={isLoading} />
            {error && (
              <p className="text-center text-red-400 text-sm pb-10">{error}</p>
            )}
          </div>
        ) : (
          <div className="w-full max-w-3xl px-6 pb-24 pt-10">

            {/* Top bar */}
            <div className="flex justify-between items-center mb-12">
              <p
                className="text-xs tracking-widest uppercase"
                style={{ color: "#2d3748", fontFamily: "Inter" }}
              >
                LinkedIn Score
              </p>
              <button
                onClick={handleReset}
                className="text-xs transition-all duration-200 hover:text-gray-300"
                style={{ color: "#2d3748", fontFamily: "Inter" }}
              >
                ← Analyze another
              </button>
            </div>

            {/* Score orb */}
            <div className="flex justify-center">
              <ScoreOrb score={result.totalScore} grade={result.grade} />
            </div>

            {/* Summary card */}
            <div className="card p-6 mb-6 w-full">
              <p
                className="text-xs tracking-widest uppercase mb-3"
                style={{ color: "#2d3748", fontFamily: "Inter" }}
              >
                Summary
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#718096", fontFamily: "Inter" }}
              >
                {result.summary}
              </p>
            </div>

            {/* Share card */}
            <ShareCard
              score={result.totalScore}
              grade={result.grade}
              summary={result.summary}
            />

            {/* Radar */}
            <div className="mb-6 w-full mt-6">
              <RadarChartComponent categories={result.categories} />
            </div>

            {/* Category cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {result.categories.map((cat, i) => (
                <CategoryCard key={i} category={cat} index={i} />
              ))}
            </div>

            {/* Footer */}
            <p
              className="text-center text-xs mt-16"
              style={{ color: "#1a1a2e", fontFamily: "Inter" }}
            >
              linkedin score — built with groq ai
            </p>
          </div>
        )}
      </div>
    </div>
  );
}