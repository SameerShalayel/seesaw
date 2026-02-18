import { useChat } from "@/lib/stores/useChat";

export function GameUI() {
  const { isOpen } = useChat();

  if (isOpen) return null;

  return (
    <div
      style={{
        position: "absolute",
        bottom: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(0,0,0,0.7)",
        color: "white",
        padding: "12px 24px",
        borderRadius: "8px",
        fontFamily: "Inter, sans-serif",
        fontSize: "14px",
        pointerEvents: "none",
        userSelect: "none",
        direction: "rtl",
        textAlign: "center",
      }}
    >
      <div>استخدم مفاتيح الأسهم للتحرك</div>
      <div style={{ fontSize: "12px", marginTop: "4px", color: "#aaa" }}>
        اقترب من روبوت واضغط F للتحدث معه
      </div>
    </div>
  );
}
