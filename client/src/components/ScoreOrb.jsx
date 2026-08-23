import { useEffect, useState, useRef } from "react";

export default function ScoreOrb({ score, grade }) {
  const [displayScore, setDisplayScore] = useState(0);
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const animatingParticles = useRef(false);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = score / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= score) {
        setDisplayScore(score);
        clearInterval(timer);
        triggerBurst();
      } else {
        setDisplayScore(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [score]);

  const triggerBurst = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    particles.current = Array.from({ length: 80 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4 + 1;
      const colors = ["#4F8EF7", "#8B5CF6", "#FFD700", "#ffffff"];
      return {
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        decay: Math.random() * 0.02 + 0.01,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    if (!animatingParticles.current) {
      animatingParticles.current = true;
      animateParticles(ctx, canvas);
    }
  };

  const animateParticles = (ctx, canvas) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.current = particles.current.filter((p) => p.life > 0);

    particles.current.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05;
      p.life -= p.decay;
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    if (particles.current.length > 0) {
      requestAnimationFrame(() => animateParticles(ctx, canvas));
    } else {
      animatingParticles.current = false;
    }
  };

  const gradeColor = {
    S: "#FFD700",
    A: "#4F8EF7",
    B: "#8B5CF6",
    C: "#F59E0B",
    D: "#EF4444",
  };

  const color = gradeColor[grade] || "#4F8EF7";
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center py-16">
      <p
        className="text-xs tracking-widest uppercase mb-10"
        style={{ color: "#2d3748", fontFamily: "Inter" }}
      >
        Profile Score
      </p>

      <div className="relative flex items-center justify-center" style={{ width: 300, height: 300 }}>
        {/* Particle canvas */}
        <canvas
          ref={canvasRef}
          width={300}
          height={300}
          className="absolute inset-0 pointer-events-none"
        />

        {/* Score ring */}
        <div className="relative flex items-center justify-center w-40 h-40">
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="6"
            />
            <circle
              cx="60" cy="60" r="54"
              fill="none"
              stroke={color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{
                transition: "stroke-dashoffset 0.05s linear",
                filter: `drop-shadow(0 0 8px ${color}88)`,
              }}
            />
          </svg>

          <div className="flex flex-col items-center">
            <span
              className="text-5xl font-bold"
              style={{
                fontFamily: "Space Grotesk",
                color,
                textShadow: `0 0 30px ${color}44`,
              }}
            >
              {displayScore}
            </span>
            <span className="text-xs mt-1" style={{ color: "#2d3748", fontFamily: "Inter" }}>
              out of 100
            </span>
          </div>
        </div>
      </div>

      <div
        className="mt-2 px-6 py-1.5 rounded-full text-sm font-bold tracking-widest"
        style={{
          border: `1px solid ${color}44`,
          color,
          background: `${color}0f`,
          fontFamily: "Space Grotesk",
        }}
      >
        GRADE {grade}
      </div>
    </div>
  );
}