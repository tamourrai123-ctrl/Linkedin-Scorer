export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 grid-bg" style={{ background: "#040408" }}>
      {/* Radial glow top left */}
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(79,142,247,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Radial glow bottom right */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)",
        }}
      />
      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(79,142,247,0.03) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}