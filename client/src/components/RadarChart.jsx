import {
  Radar, RadarChart, PolarGrid,
  PolarAngleAxis, ResponsiveContainer,
} from "recharts";

export default function RadarChartComponent({ categories }) {
  const data = categories.map((cat) => ({
    category: cat.name.split(" ")[0],
    score: cat.score,
    fullMark: 10,
  }));

  return (
    <div className="card p-6 w-full">
      <p
        className="text-xs tracking-widest uppercase mb-6"
        style={{ color: "#2d3748", fontFamily: "Inter" }}
      >
        Overview
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="rgba(255,255,255,0.04)" />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: "#4a5568", fontSize: 11, fontFamily: "Inter" }}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#4F8EF7"
            fill="#4F8EF7"
            fillOpacity={0.08}
            strokeWidth={1.5}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}