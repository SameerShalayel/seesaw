import { create } from "zustand";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface ChatState {
  isOpen: boolean;
  activeRobotId: string | null;
  messages: ChatMessage[];
  isLoading: boolean;
  inputText: string;
  chatHistory: Record<string, ChatMessage[]>;

  openChat: (robotId: string) => void;
  closeChat: () => void;
  setInputText: (text: string) => void;
  sendMessage: () => void;
  clearAllChats: () => void;
}

export const useChat = create<ChatState>((set, get) => ({
  isOpen: false,
  activeRobotId: null,
  messages: [],
  isLoading: false,
  inputText: "",
  chatHistory: {},

  openChat: (robotId: string) => {
    const { chatHistory, activeRobotId, messages } = get();
    const updated = { ...chatHistory };
    if (activeRobotId && messages.length > 0) {
      updated[activeRobotId] = messages;
    }
    const restored = updated[robotId] || [];
    set({ isOpen: true, activeRobotId: robotId, messages: restored, inputText: "", chatHistory: updated });
  },

  closeChat: () => {
    const { activeRobotId, messages, chatHistory } = get();
    const updated = { ...chatHistory };
    if (activeRobotId && messages.length > 0) {
      updated[activeRobotId] = messages;
    }
    set({ isOpen: false, activeRobotId: null, messages: [], inputText: "", isLoading: false, chatHistory: updated });
  },

  setInputText: (text: string) => {
    set({ inputText: text });
  },

  clearAllChats: () => {
    set({ chatHistory: {}, messages: [], activeRobotId: null, isOpen: false, inputText: "", isLoading: false });
  },

  sendMessage: async () => {
    const { inputText, messages, activeRobotId, isLoading } = get();
    if (!inputText.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: "user", content: inputText.trim() };
    set({ messages: [...messages, userMessage], inputText: "", isLoading: true });

    try {
      const currentMessages = get().messages;
      const history = currentMessages
        .filter(m => m.content.trim().length > 0)
        .map(m => ({ role: m.role, content: m.content }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.content, robotId: activeRobotId, history }),
      });

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No reader");
      }

      set((state) => ({
        messages: [...state.messages, { role: "assistant" as const, content: "" }],
        isLoading: false,
      }));

      let done = false;
      while (!done) {
        const { value, done: streamDone } = await reader.read();
        done = streamDone;

        if (value) {
          const text = decoder.decode(value);
          const lines = text.split("\n").filter((l) => l.startsWith("data: "));

          for (const line of lines) {
            const data = line.slice(6);
            if (data === "[DONE]") {
              done = true;
              break;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.content) {
                set((state) => {
                  const msgs = [...state.messages];
                  const lastMsg = msgs[msgs.length - 1];
                  if (lastMsg && lastMsg.role === "assistant") {
                    msgs[msgs.length - 1] = {
                      ...lastMsg,
                      content: lastMsg.content + parsed.content,
                    };
                  }
                  return { messages: msgs };
                });
              }
            } catch {
            }
          }
        }
      }

      const finalMessages = get().messages;
      if (activeRobotId) {
        set((state) => ({
          chatHistory: { ...state.chatHistory, [activeRobotId]: finalMessages },
        }));
      }
    } catch (err: any) {
      console.error("Chat error:", err);
      set((state) => ({
        messages: [...state.messages, { role: "assistant" as const, content: "حدث خطأ، حاول مرة أخرى" }],
        isLoading: false,
      }));
    }
  },
}));
