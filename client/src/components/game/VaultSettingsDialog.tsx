import { useEffect, useRef, useState } from "react";
import { useGame, getMaxModels } from "@/lib/stores/useGame";

interface ModelEntry {
  id?: string;
  name: string;
  apiKey: string;
}

const MODEL_PRESETS = ["GPT", "Claude", "Grok", "Gemini", "Mistral", "Other"];

export function VaultSettingsDialog() {
  const isOpen = useGame((s) => s.vaultOpen);
  const closeVault = useGame((s) => s.closeVault);
  const [activeTab, setActiveTab] = useState<"github" | "clickup" | "models">("github");

  const [githubToken, setGithubToken] = useState("");
  const [githubOwner, setGithubOwner] = useState("");
  const [githubRepo, setGithubRepo] = useState("");

  const [clickupToken, setClickupToken] = useState("");
  const [clickupListId, setClickupListId] = useState("");
  const [clickupAssignee, setClickupAssignee] = useState("");

  const [models, setModels] = useState<ModelEntry[]>([]);

  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ github?: { connected: boolean; user?: string; error?: string }; clickup?: { connected: boolean; workspace?: string; error?: string } } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/vault-settings")
        .then((r) => r.json())
        .then((data) => {
          if (data.github) {
            setGithubToken(data.github.token || "");
            setGithubOwner(data.github.owner || "");
            setGithubRepo(data.github.repo || "");
          }
          if (data.clickup) {
            setClickupToken(data.clickup.token || "");
            setClickupListId(data.clickup.listId || "");
            setClickupAssignee(data.clickup.assignee || "");
          }
          if (data.models && Array.isArray(data.models)) {
            setModels(data.models);
          }
        })
        .catch(() => {});
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVault();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, closeVault]);

  if (!isOpen) return null;

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await fetch("/api/vault-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          github: { token: githubToken, owner: githubOwner, repo: githubRepo },
          clickup: { token: clickupToken, listId: clickupListId, assignee: clickupAssignee },
          models: models.filter(m => m.name.trim() || m.apiKey.trim()),
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
    }
    setSaving(false);
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/vault-settings/test", { method: "POST" });
      const data = await res.json();
      setTestResult(data);
    } catch {
      setTestResult({ github: { connected: false, error: "Connection failed" }, clickup: { connected: false, error: "Connection failed" } });
    }
    setTesting(false);
  };

  const maxModels = getMaxModels();
  const addModel = () => {
    if (models.length >= maxModels) return;
    const id = "model-" + Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
    setModels([...models, { id, name: "", apiKey: "" }]);
  };

  const removeModel = (index: number) => {
    setModels(models.filter((_, i) => i !== index));
  };

  const updateModel = (index: number, field: "name" | "apiKey", value: string) => {
    const updated = [...models];
    updated[index] = { ...updated[index], [field]: value };
    setModels(updated);
  };

  const accentColor = "#c4a44a";

  const inputStyle: React.CSSProperties = {
    width: "100%",
    background: "#1a1a2e",
    border: "1px solid #333",
    borderRadius: "8px",
    padding: "10px 14px",
    color: "white",
    fontSize: "14px",
    outline: "none",
    direction: "ltr",
    textAlign: "left",
    fontFamily: "monospace",
  };

  const labelStyle: React.CSSProperties = {
    color: "#aaa",
    fontSize: "13px",
    marginBottom: "4px",
    direction: "rtl",
    display: "block",
  };

  const tabs = ["github", "clickup", "models"] as const;
  const tabLabels: Record<string, string> = {
    github: "GitHub",
    clickup: "ClickUp",
    models: "Models",
  };

  return (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "480px",
        maxHeight: "85vh",
        background: "rgba(15, 15, 25, 0.97)",
        borderRadius: "16px",
        border: `2px solid ${accentColor}`,
        fontFamily: "Inter, sans-serif",
        zIndex: 100,
        boxShadow: `0 0 40px ${accentColor}30`,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 18px",
          borderBottom: `1px solid ${accentColor}40`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ fontSize: "20px" }}>🔐</div>
          <span style={{ color: "white", fontSize: "17px", fontWeight: "bold", direction: "rtl" }}>
            اعدادات الخزنة
          </span>
        </div>
        <button
          onClick={closeVault}
          style={{
            background: "none",
            border: "none",
            color: "#888",
            fontSize: "20px",
            cursor: "pointer",
            padding: "0 4px",
          }}
        >
          X
        </button>
      </div>

      <div style={{ display: "flex", borderBottom: `1px solid ${accentColor}20` }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1,
              padding: "12px",
              background: activeTab === tab ? `${accentColor}20` : "transparent",
              border: "none",
              borderBottom: activeTab === tab ? `2px solid ${accentColor}` : "2px solid transparent",
              color: activeTab === tab ? accentColor : "#888",
              fontSize: "14px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {tabLabels[tab]}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 18px", display: "flex", flexDirection: "column", gap: "14px", overflowY: "auto", flex: 1 }}>
        {activeTab === "github" ? (
          <>
            <div>
              <label style={labelStyle}>GitHub Token</label>
              <input
                ref={inputRef}
                type="password"
                value={githubToken}
                onChange={(e) => setGithubToken(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="ghp_xxxxxxxxxxxx"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Owner / Organization</label>
              <input
                type="text"
                value={githubOwner}
                onChange={(e) => setGithubOwner(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="my-org"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Repository</label>
              <input
                type="text"
                value={githubRepo}
                onChange={(e) => setGithubRepo(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="my-repo"
                style={inputStyle}
              />
            </div>
          </>
        ) : activeTab === "clickup" ? (
          <>
            <div>
              <label style={labelStyle}>ClickUp API Token</label>
              <input
                ref={inputRef}
                type="password"
                value={clickupToken}
                onChange={(e) => setClickupToken(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="pk_xxxxxxxxxxxx"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>List ID</label>
              <input
                type="text"
                value={clickupListId}
                onChange={(e) => setClickupListId(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="123456789"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Assignee</label>
              <input
                type="text"
                value={clickupAssignee}
                onChange={(e) => setClickupAssignee(e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
                placeholder="user@email.com"
                style={inputStyle}
              />
            </div>
          </>
        ) : (
          <>
            <div style={{ direction: "rtl", color: "#888", fontSize: "13px", marginBottom: "4px" }}>
              أضف الموديلات ومفاتيح الـ API الخاصة بها
            </div>
            {models.map((model, idx) => (
              <div
                key={idx}
                style={{
                  background: "#1a1a2e",
                  borderRadius: "10px",
                  padding: "14px",
                  border: "1px solid #333",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  position: "relative",
                }}
              >
                <button
                  onClick={() => removeModel(idx)}
                  style={{
                    position: "absolute",
                    top: "8px",
                    left: "8px",
                    background: "#f4433620",
                    border: "1px solid #f4433640",
                    borderRadius: "6px",
                    color: "#f44336",
                    fontSize: "14px",
                    cursor: "pointer",
                    width: "26px",
                    height: "26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: 0,
                  }}
                >
                  X
                </button>
                <div>
                  <label style={labelStyle}>Model Name</label>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "6px" }}>
                    {MODEL_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        onClick={() => updateModel(idx, "name", preset)}
                        style={{
                          background: model.name === preset ? `${accentColor}30` : "#252540",
                          border: model.name === preset ? `1px solid ${accentColor}` : "1px solid #444",
                          borderRadius: "6px",
                          padding: "4px 10px",
                          color: model.name === preset ? accentColor : "#ccc",
                          fontSize: "12px",
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={model.name}
                    onChange={(e) => updateModel(idx, "name", e.target.value)}
                    onKeyDown={(e) => e.stopPropagation()}
                    placeholder="GPT, Claude, Grok..."
                    style={{ ...inputStyle, fontSize: "13px", padding: "8px 12px" }}
                  />
                </div>
                <div>
                  <label style={labelStyle}>API Key</label>
                  <input
                    type="password"
                    value={model.apiKey}
                    onChange={(e) => updateModel(idx, "apiKey", e.target.value)}
                    onKeyDown={(e) => e.stopPropagation()}
                    placeholder="sk-xxxxxxxxxxxx"
                    style={{ ...inputStyle, fontSize: "13px", padding: "8px 12px" }}
                  />
                </div>
              </div>
            ))}
            <button
              onClick={addModel}
              disabled={models.length >= maxModels}
              style={{
                background: models.length >= maxModels ? "#333" : `${accentColor}15`,
                border: `1px dashed ${models.length >= maxModels ? "#555" : accentColor + "60"}`,
                borderRadius: "10px",
                padding: "12px",
                color: models.length >= maxModels ? "#777" : accentColor,
                fontSize: "14px",
                cursor: models.length >= maxModels ? "not-allowed" : "pointer",
                transition: "all 0.2s",
                direction: "rtl",
              }}
            >
              {models.length >= maxModels ? `الحد الاقصى ${maxModels} موديلات` : "+ اضافة موديل"}
            </button>
          </>
        )}
      </div>

      <div
        style={{
          padding: "14px 18px",
          borderTop: `1px solid ${accentColor}20`,
          display: "flex",
          justifyContent: "flex-end",
          gap: "10px",
        }}
      >
        {saved && (
          <span style={{ color: "#4caf50", fontSize: "14px", alignSelf: "center", direction: "rtl" }}>
            تم الحفظ
          </span>
        )}
        {testResult && (
          <div style={{ display: "flex", gap: "8px", alignSelf: "center", direction: "rtl", fontSize: "12px" }}>
            <span style={{ color: testResult.github?.connected ? "#4caf50" : "#f44336" }}>
              GitHub: {testResult.github?.connected ? `متصل (${testResult.github.user})` : "غير متصل"}
            </span>
            <span style={{ color: testResult.clickup?.connected ? "#4caf50" : "#f44336" }}>
              ClickUp: {testResult.clickup?.connected ? `متصل (${testResult.clickup.workspace})` : "غير متصل"}
            </span>
          </div>
        )}
        <div style={{ flex: 1 }} />
        <button
          onClick={handleTest}
          disabled={testing}
          style={{
            background: "#2a4a6e",
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            color: "white",
            fontSize: "13px",
            cursor: testing ? "not-allowed" : "pointer",
            opacity: testing ? 0.6 : 1,
          }}
        >
          {testing ? "..." : "اختبار"}
        </button>
        <button
          onClick={closeVault}
          style={{
            background: "#333",
            border: "none",
            borderRadius: "8px",
            padding: "10px 20px",
            color: "white",
            fontSize: "14px",
            cursor: "pointer",
          }}
        >
          اغلاق
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          style={{
            background: accentColor,
            border: "none",
            borderRadius: "8px",
            padding: "10px 24px",
            color: "#1a1a2e",
            fontSize: "14px",
            fontWeight: "bold",
            cursor: saving ? "not-allowed" : "pointer",
            opacity: saving ? 0.6 : 1,
          }}
        >
          {saving ? "..." : "حفظ"}
        </button>
      </div>
    </div>
  );
}
