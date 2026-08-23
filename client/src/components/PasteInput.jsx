import { useState, useRef } from "react";
import axios from "axios";

export default function PasteInput({ onScore, isLoading }) {
  const [text, setText] = useState("");
  const [focused, setFocused] = useState(false);
  const [mode, setMode] = useState("text"); // "text" | "pdf"
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfError, setPdfError] = useState("");
  const fileRef = useRef(null);

  const handleTextSubmit = () => {
    if (text.trim().length < 100) return;
    onScore(text, "text");
  };

  const handlePdfSubmit = async () => {
    if (!pdfFile) return;
    onScore(pdfFile, "pdf");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      setPdfError("Only PDF files are supported.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPdfError("File too large. Max 5MB.");
      return;
    }
    setPdfError("");
    setPdfFile(file);
  };

  const isReady = mode === "text"
    ? text.trim().length >= 100
    : pdfFile !== null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-20">
      {/* Badge */}
      <div
        className="mb-8 px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase"
        style={{
          border: "1px solid rgba(79,142,247,0.3)",
          color: "#4F8EF7",
          background: "rgba(79,142,247,0.06)",
          fontFamily: "Inter",
        }}
      >
        AI-Powered Profile Analysis
      </div>

      {/* Hero */}
      <h1
        className="text-6xl md:text-7xl font-bold text-center mb-4 leading-tight"
        style={{ fontFamily: "Space Grotesk", letterSpacing: "-2px" }}
      >
        <span className="glow-text">Your LinkedIn,</span>
        <br />
        <span className="accent-text">Scored by AI.</span>
      </h1>

      <p
        className="text-center mb-10 max-w-md text-sm leading-relaxed"
        style={{ color: "#4a5568", fontFamily: "Inter" }}
      >
        Upload your LinkedIn PDF export or paste your profile text and get an
        instant AI breakdown of your profile strength.
      </p>

      {/* Mode toggle */}
      <div
        className="flex mb-8 rounded-xl p-1"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
      >
        {["text", "pdf"].map((m) => (
          <button
            key={m}
            onClick={() => { setMode(m); setPdfFile(null); setPdfError(""); }}
            className="px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200"
            style={{
              fontFamily: "Space Grotesk",
              background: mode === m ? "rgba(79,142,247,0.15)" : "transparent",
              color: mode === m ? "#4F8EF7" : "#4a5568",
              border: mode === m ? "1px solid rgba(79,142,247,0.3)" : "1px solid transparent",
            }}
          >
            {m === "text" ? "📋 Paste Text" : "📄 Upload PDF"}
          </button>
        ))}
      </div>

      {/* Text mode */}
      {mode === "text" && (
        <>
          {/* Steps */}
          <div
            className="flex items-center gap-4 mb-8 text-xs"
            style={{ color: "#2d3748", fontFamily: "Inter" }}
          >
            {["Open LinkedIn profile", "Select all (Ctrl+A)", "Copy & paste below"].map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: "rgba(79,142,247,0.1)", color: "#4F8EF7" }}
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </div>
                {i < 2 && <span style={{ color: "#1a1a2e" }}>→</span>}
              </div>
            ))}
          </div>

          {/* Textarea */}
          <div
            className="w-full max-w-2xl rounded-2xl transition-all duration-300"
            style={{
              border: focused
                ? "1px solid rgba(79,142,247,0.4)"
                : "1px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.02)",
              boxShadow: focused ? "0 0 0 4px rgba(79,142,247,0.06)" : "none",
            }}
          >
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="Paste your LinkedIn profile text here..."
              rows={10}
              className="w-full bg-transparent text-gray-300 text-sm resize-none p-5 rounded-2xl placeholder-gray-700"
              style={{ fontFamily: "Inter", lineHeight: "1.7" }}
            />
            <div
              className="flex justify-between items-center px-5 py-3 rounded-b-2xl"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              <span
                className="text-xs"
                style={{ color: isReady ? "#4F8EF7" : "#2d3748", fontFamily: "Inter" }}
              >
                {isReady
                  ? `✓ ${text.length} characters — ready`
                  : `${text.length} / 100 min characters`}
              </span>
              <span className="text-xs" style={{ color: "#1a1a2e", fontFamily: "Inter" }}>
                linkedin profile text
              </span>
            </div>
          </div>
        </>
      )}

      {/* PDF mode */}
      {mode === "pdf" && (
        <div className="w-full max-w-2xl">
          {/* Steps */}
          <div
            className="flex items-center gap-4 mb-8 text-xs justify-center"
            style={{ color: "#2d3748", fontFamily: "Inter" }}
          >
            {["Go to LinkedIn Settings", "Data Privacy → Get a copy", "Download Profile PDF"].map((step, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: "rgba(79,142,247,0.1)", color: "#4F8EF7" }}
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </div>
                {i < 2 && <span style={{ color: "#1a1a2e" }}>→</span>}
              </div>
            ))}
          </div>

          {/* Drop zone */}
          <div
            onClick={() => fileRef.current.click()}
            className="w-full rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all duration-300"
            style={{
              border: pdfFile
                ? "1px solid rgba(79,142,247,0.4)"
                : "1px dashed rgba(255,255,255,0.08)",
              background: pdfFile
                ? "rgba(79,142,247,0.04)"
                : "rgba(255,255,255,0.02)",
            }}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) {
                const event = { target: { files: [file] } };
                handleFileChange(event);
              }
            }}
          >
            <input
              ref={fileRef}
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
            />
            {pdfFile ? (
              <>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(79,142,247,0.1)" }}
                >
                  <span className="text-2xl">📄</span>
                </div>
                <p className="text-white text-sm font-medium mb-1" style={{ fontFamily: "Space Grotesk" }}>
                  {pdfFile.name}
                </p>
                <p className="text-xs" style={{ color: "#4a5568", fontFamily: "Inter" }}>
                  {(pdfFile.size / 1024).toFixed(1)} KB — ready to analyze
                </p>
                <button
                  onClick={(e) => { e.stopPropagation(); setPdfFile(null); }}
                  className="mt-4 text-xs"
                  style={{ color: "#2d3748", fontFamily: "Inter" }}
                >
                  remove ✕
                </button>
              </>
            ) : (
              <>
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4a5568" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-sm mb-1" style={{ color: "#4a5568", fontFamily: "Inter" }}>
                  Drop your LinkedIn PDF here or{" "}
                  <span style={{ color: "#4F8EF7" }}>browse</span>
                </p>
                <p className="text-xs" style={{ color: "#2d3748", fontFamily: "Inter" }}>
                  Max 5MB · PDF only
                </p>
              </>
            )}
          </div>

          {pdfError && (
            <p className="text-red-400 text-xs mt-3 text-center" style={{ fontFamily: "Inter" }}>
              {pdfError}
            </p>
          )}
        </div>
      )}

      {/* Submit button */}
      <button
        onClick={mode === "text" ? handleTextSubmit : handlePdfSubmit}
        disabled={isLoading || !isReady}
        className="mt-6 w-full max-w-2xl py-4 rounded-2xl font-semibold text-base transition-all duration-300"
        style={{
          fontFamily: "Space Grotesk",
          background: isReady && !isLoading
            ? "linear-gradient(135deg, #4F8EF7 0%, #8B5CF6 100%)"
            : "rgba(255,255,255,0.04)",
          color: isReady && !isLoading ? "#fff" : "#2d3748",
          border: isReady && !isLoading ? "none" : "1px solid rgba(255,255,255,0.06)",
          boxShadow: isReady && !isLoading ? "0 8px 32px rgba(79,142,247,0.25)" : "none",
          cursor: isReady && !isLoading ? "pointer" : "not-allowed",
        }}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-3">
            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
            Analyzing your profile...
          </span>
        ) : (
          "Analyze My Profile →"
        )}
      </button>
    </div>
  );
}