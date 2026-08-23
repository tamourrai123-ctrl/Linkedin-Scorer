import { useRef } from "react";
import html2canvas from "html2canvas";

export default function ShareCard({ score, grade, summary }) {
  const cardRef = useRef(null);

  const gradeColor = {
    S: "#FFD700",
    A: "#4F8EF7",
    B: "#8B5CF6",
    C: "#F59E0B",
    D: "#EF4444",
  };

  const color = gradeColor[grade] || "#4F8EF7";

  const handleDownload = async () => {
    const canvas = await html2canvas(cardRef.current, {
      backgroundColor: "#040408",
      scale: 2,
    });
    const link = document.createElement("a");
    link.download = "linkedin-score.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="w-full mt-6">
      {/* Hidden shareable card */}
      <div
        ref={cardRef}
        style={{
          width: "600px",
          height: "314px",
          background: "#040408",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "20px",
          padding: "40px",
          display: "flex",
          alignItems: "center",
          gap: "40px",
          position: "absolute",
          left: "-9999px",
          backgroundImage:
            "linear-gradient(rgba(79,142,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(79,142,247,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      >
        {/* Left — score ring */}
        <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
          <svg
            style={{ position: "absolute", inset: 0, transform: "rotate(-90deg)" }}
            width="140" height="140" viewBox="0 0 120 120"
          >
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="6" />
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ filter: `drop-shadow(0 0 8px ${color}88)` }}
            />
          </svg>
          <div style={{
            position: "absolute", inset: 0,
            display: "flex", flexDirection: "column",
            alignItems: "center", justifyContent: "center",
          }}>
            <span style={{
              fontSize: 36, fontWeight: 700,
              color, fontFamily: "Space Grotesk",
            }}>
              {score}
            </span>
            <span style={{ fontSize: 11, color: "#4a5568", fontFamily: "Inter" }}>
              / 100
            </span>
          </div>
        </div>

        {/* Right — text */}
        <div style={{ flex: 1 }}>
          <div style={{
            display: "inline-block",
            fontSize: 10, letterSpacing: 3,
            textTransform: "uppercase",
            color: "#4F8EF7",
            background: "rgba(79,142,247,0.08)",
            border: "1px solid rgba(79,142,247,0.2)",
            borderRadius: 20, padding: "3px 10px",
            marginBottom: 12, fontFamily: "Inter",
          }}>
            LinkedIn Score
          </div>

          <div style={{
            fontSize: 28, fontWeight: 700,
            fontFamily: "Space Grotesk",
            color: "#fff", marginBottom: 8,
            letterSpacing: "-1px",
          }}>
            Grade{" "}
            <span style={{ color }}>{grade}</span>
          </div>

          <p style={{
            fontSize: 12, color: "#4a5568",
            fontFamily: "Inter", lineHeight: 1.6,
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}>
            {summary}
          </p>

          <p style={{
            fontSize: 10, color: "#1a1a2e",
            fontFamily: "Inter", marginTop: 16,
            letterSpacing: 1,
          }}>
            linkedinscore.app
          </p>
        </div>
      </div>

      {/* Download button */}
      <div className="flex justify-center">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#718096",
            fontFamily: "Space Grotesk",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "rgba(79,142,247,0.3)";
            e.currentTarget.style.color = "#4F8EF7";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
            e.currentTarget.style.color = "#718096";
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Share My Score
        </button>
      </div>
    </div>
  );
}