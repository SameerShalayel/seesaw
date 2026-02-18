import { useState, useRef, useEffect } from "react";

interface DoorEntryProps {
  onUnlock: () => void;
}

const CORRECT_CODE = "1977";

export function DoorEntry({ onUnlock }: DoorEntryProps) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    containerRef.current?.focus();
  }, []);

  const handleDigit = (digit: string) => {
    if (unlocking) return;
    setError(false);

    const newCode = code + digit;
    if (newCode.length <= 4) {
      setCode(newCode);

      if (newCode.length === 4) {
        if (newCode === CORRECT_CODE) {
          setUnlocking(true);
          setTimeout(() => {
            onUnlock();
          }, 1500);
        } else {
          setError(true);
          setTimeout(() => {
            setCode("");
            setError(false);
          }, 800);
        }
      }
    }
  };

  const handleClear = () => {
    if (unlocking) return;
    setCode("");
    setError(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key >= "0" && e.key <= "9") {
      handleDigit(e.key);
    } else if (e.key === "Backspace" || e.key === "Delete") {
      handleClear();
    }
  };

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      style={{
        width: "100vw",
        height: "100vh",
        background: "#1a1520",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        outline: "none",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "linear-gradient(135deg, #1e1a2e 0%, #2a2035 25%, #1a1520 50%, #251e30 75%, #1e1a2e 100%)",
        }} />

        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "120px",
          background: "linear-gradient(to bottom, rgba(60,50,80,0.4), transparent)",
        }} />

        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "80px",
          background: "linear-gradient(to top, rgba(20,15,25,0.8), transparent)",
        }} />

        {[...Array(5)].map((_, i) => (
          <div key={`h-${i}`} style={{
            position: "absolute",
            left: 0, right: 0,
            top: `${18 + i * 16}%`,
            height: "1px",
            background: "linear-gradient(to right, transparent 5%, rgba(120,100,150,0.12) 20%, rgba(120,100,150,0.12) 80%, transparent 95%)",
          }} />
        ))}

        {[...Array(3)].map((_, i) => (
          <div key={`v-${i}`} style={{
            position: "absolute",
            top: 0, bottom: 0,
            left: `${25 + i * 25}%`,
            width: "1px",
            background: "linear-gradient(to bottom, transparent 10%, rgba(120,100,150,0.08) 30%, rgba(120,100,150,0.08) 70%, transparent 90%)",
          }} />
        ))}

        <div style={{
          position: "absolute", top: "60px", left: "40px", width: "80px", height: "80px",
          border: "1px solid rgba(180,160,200,0.08)", borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", top: "70px", left: "50px", width: "60px", height: "60px",
          border: "1px solid rgba(180,160,200,0.06)", borderRadius: "50%",
        }} />

        <div style={{
          position: "absolute", top: "50px", right: "40px", width: "90px", height: "90px",
          border: "1px solid rgba(180,160,200,0.08)", borderRadius: "50%",
        }} />
        <div style={{
          position: "absolute", top: "62px", right: "52px", width: "66px", height: "66px",
          border: "1px solid rgba(180,160,200,0.06)", borderRadius: "50%",
        }} />

        <div style={{
          position: "absolute", bottom: "100px", left: "60px",
          width: "100px", height: "2px",
          background: "rgba(180,160,200,0.06)",
          transform: "rotate(-30deg)",
        }} />
        <div style={{
          position: "absolute", bottom: "90px", left: "80px",
          width: "60px", height: "2px",
          background: "rgba(180,160,200,0.05)",
          transform: "rotate(20deg)",
        }} />

        <div style={{
          position: "absolute", bottom: "120px", right: "50px",
          width: "80px", height: "2px",
          background: "rgba(180,160,200,0.06)",
          transform: "rotate(30deg)",
        }} />

        <div style={{
          position: "absolute", top: "50%", left: "50%",
          transform: "translate(-50%, -50%)",
          width: "500px", height: "500px",
          background: "radial-gradient(ellipse, rgba(100,80,140,0.08) 0%, transparent 70%)",
          borderRadius: "50%",
        }} />

        {[...Array(6)].map((_, i) => (
          <div key={`dot-${i}`} style={{
            position: "absolute",
            top: `${15 + Math.sin(i * 1.2) * 30 + 20}%`,
            left: `${10 + i * 15}%`,
            width: "3px", height: "3px",
            background: "rgba(180,160,220,0.15)",
            borderRadius: "50%",
          }} />
        ))}

        <div style={{
          position: "absolute",
          top: "15px", left: "50%", transform: "translateX(-50%)",
          width: "60%", height: "3px",
          background: "linear-gradient(to right, transparent, rgba(150,130,180,0.15), transparent)",
        }} />
        <div style={{
          position: "absolute",
          bottom: "15px", left: "50%", transform: "translateX(-50%)",
          width: "40%", height: "2px",
          background: "linear-gradient(to right, transparent, rgba(150,130,180,0.1), transparent)",
        }} />
      </div>


      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0px",
          position: "relative",
          zIndex: 1,
          height: "72vh",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "100%",
            transition: unlocking ? "transform 1.2s cubic-bezier(0.4, 0, 0.2, 1)" : "none",
            transformOrigin: "left center",
            transform: unlocking ? "perspective(1200px) rotateY(80deg)" : "perspective(1200px) rotateY(0deg)",
          }}
        >
          <div style={{
            position: "absolute",
            top: "-8px", left: "-8px", right: "-8px", bottom: "-8px",
            border: "3px solid rgba(120,100,160,0.2)",
            borderRadius: "4px",
            boxShadow: "0 0 20px rgba(100,80,140,0.1), inset 0 0 20px rgba(100,80,140,0.05)",
          }} />

          <img
            src="/images/door.png"
            alt="Door"
            style={{
              height: "100%",
              objectFit: "contain",
              display: "block",
              filter: unlocking ? "brightness(1.4)" : "brightness(0.85)",
              transition: "filter 1s ease",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "28%",
              left: "25%",
              width: "40%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "6px",
              pointerEvents: "none",
            }}
          >
            <img
              src="/images/sillar_icon.png"
              alt="Sillar Logo"
              style={{
                width: "70px",
                filter: "drop-shadow(0 2px 10px rgba(0,0,0,0.6))",
              }}
            />
            <div
              style={{
                color: "#d4d4d4",
                fontSize: "12px",
                fontWeight: "bold",
                letterSpacing: "2px",
                textTransform: "uppercase",
                textShadow: "0 2px 6px rgba(0,0,0,0.7)",
                fontFamily: "Inter, sans-serif",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              Sillar Office
            </div>
            <div
              style={{
                color: "#999",
                fontSize: "9px",
                letterSpacing: "3px",
                textTransform: "uppercase",
                textShadow: "0 1px 4px rgba(0,0,0,0.7)",
                fontFamily: "monospace",
                textAlign: "center",
              }}
            >
              Welcome
            </div>
          </div>

          {unlocking && (
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, rgba(255,230,180,0.3), transparent)",
              pointerEvents: "none",
              animation: "fadeIn 0.6s ease forwards",
            }} />
          )}
        </div>

        <div
          style={{
            background: "linear-gradient(145deg, rgba(30,26,46,0.95), rgba(22,20,35,0.95))",
            borderRadius: "14px",
            padding: "22px 20px",
            border: "1px solid rgba(120,100,160,0.2)",
            boxShadow: "0 0 40px rgba(0,0,0,0.6), 0 0 80px rgba(100,80,140,0.08), inset 0 1px 0 rgba(255,255,255,0.04)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px",
            alignSelf: "center",
            backdropFilter: "blur(10px)",
          }}
        >
          <div
            style={{
              color: "#998eb0",
              fontSize: "11px",
              fontFamily: "monospace",
              letterSpacing: "3px",
              textTransform: "uppercase",
            }}
          >
            Security Access
          </div>

          <div style={{ display: "flex", gap: "8px", marginBottom: "2px" }}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                style={{
                  width: "22px",
                  height: "26px",
                  borderBottom: `2px solid ${error ? "#ef4444" : code.length > i ? "#a78bfa" : "#444"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: error ? "#ef4444" : "#a78bfa",
                  fontSize: "18px",
                  fontFamily: "monospace",
                  fontWeight: "bold",
                  transition: "all 0.2s",
                }}
              >
                {code[i] ? "●" : ""}
              </div>
            ))}
          </div>

          {error && (
            <div style={{ color: "#ef4444", fontSize: "11px", fontFamily: "monospace" }}>
              ACCESS DENIED
            </div>
          )}

          {unlocking && (
            <div style={{ color: "#4ade80", fontSize: "11px", fontFamily: "monospace", letterSpacing: "2px" }}>
              ACCESS GRANTED
            </div>
          )}

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
            }}
          >
            {["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "C"].map(
              (key) =>
                key === "" ? (
                  <div key="empty" />
                ) : (
                  <button
                    key={key}
                    onClick={() => (key === "C" ? handleClear() : handleDigit(key))}
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "10px",
                      border: "1px solid rgba(120,100,160,0.2)",
                      background: key === "C" ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.04)",
                      color: key === "C" ? "#ef4444" : "#c8bdd8",
                      fontSize: "18px",
                      fontFamily: "monospace",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.15s",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = key === "C" ? "rgba(239,68,68,0.25)" : "rgba(167,139,250,0.15)";
                      e.currentTarget.style.borderColor = key === "C" ? "#ef4444" : "#a78bfa";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = key === "C" ? "rgba(239,68,68,0.12)" : "rgba(255,255,255,0.04)";
                      e.currentTarget.style.borderColor = "rgba(120,100,160,0.2)";
                    }}
                  >
                    {key}
                  </button>
                )
            )}
          </div>
        </div>
      </div>

      {!unlocking && (
        <div
          style={{
            position: "absolute",
            bottom: "28px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "#776a90",
            fontSize: "13px",
            fontFamily: "Inter, sans-serif",
            direction: "rtl",
            letterSpacing: "1px",
          }}
        >
          أدخل رمز الدخول
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
