import { useEffect, useRef, useState } from "react";

export default function CategoryCard({ category, index }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const statusColor = {
    strong: "#4F8EF7",
    average: "#F59E0B",
    weak: "#EF4444",
  };

  const color = statusColor[category.status] || "#4F8EF7";

  return (
    <div
      ref={ref}
      className="card p-5 cursor-default"
      style={{
        borderRadius: "16px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(20px)",
        transition: `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`,
      }}
    >
      {/* Top row */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <p
            className="text-white text-sm font-semibold mb-1"
            style={{ fontFamily: "Space Grotesk" }}
          >
            {category.name}
          </p>
          <span
            className="text-xs px-2 py-0.5 rounded-full uppercase tracking-wider font-medium"
            style={{
              color,
              background: `${color}12`,
              fontFamily: "Inter",
            }}
          >
            {category.status}
          </span>
        </div>
        <span
          className="text-3xl font-bold"
          style={{ color, fontFamily: "Space Grotesk" }}
        >
          {category.score}
          <span className="text-sm font-normal" style={{ color: "#2d3748" }}>/10</span>
        </span>
      </div>

      {/* Progress bar */}
      <div
        className="w-full h-px mb-4"
        style={{ background: "rgba(255,255,255,0.04)" }}
      >
        <div
          className="h-px transition-all duration-1000"
          style={{
            width: visible ? `${(category.score / 10) * 100}%` : "0%",
            background: color,
            boxShadow: `0 0 6px ${color}`,
            transition: `width 1s ease ${index * 0.1 + 0.3}s`,
          }}
        />
      </div>

      {/* Tip */}
      <p
        className="text-xs leading-relaxed"
        style={{ color: "#4a5568", fontFamily: "Inter" }}
      >
        {category.tip}
      </p>
    </div>
  );
}