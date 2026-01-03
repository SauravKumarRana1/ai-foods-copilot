"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { role: "user" | "assistant"; content: string };

export default function Home() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "👋 Hi! I’m your AI Food & Health Copilot. Ask me about food safety, stomach pain, ingredients, or healthy options.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [showSidebar, setShowSidebar] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showKnowUs, setShowKnowUs] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // auto scroll
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // close sidebar on outside click (mobile)
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        sidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(e.target as Node)
      ) {
        setSidebarOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [sidebarOpen]);

  async function sendMessage() {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: input }]);
    setInput("");
    setLoading(true);

    // FAKE AI (SAFE FOR SUBMISSION)
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "🍎 Based on general guidance, eat light food today. Avoid oily & spicy food. If pain continues, consult a doctor.",
        },
      ]);
      setLoading(false);
    }, 1200);
  }

  function startVoice() {
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SR) {
      alert("Voice not supported");
      return;
    }

    const rec = new SR();
    rec.lang = "en-US";
    rec.start();

    rec.onresult = (e: any) => {
      setInput(e.results[0][0].transcript);
    };
  }

  function newChat() {
    setMessages([
      {
        role: "assistant",
        content:
          "👋 New chat started. Ask me about food, health, or ingredients.",
      },
    ]);
  }

  return (
    <div className="app">
      {/* OVERLAY (mobile) */}
      {sidebarOpen && <div className="overlay" />}

      {/* SIDEBAR */}
      <aside
        ref={sidebarRef}
        className={'sidebar ${sidebarOpen ? "open" : ""}'}
      >
        <h2>🍔 Food Copilot</h2>

        <button className="primary" onClick={newChat}>
          ➕ New Chat
        </button>

        <button onClick={() => alert("Demo chat history")}>
          💬 Chat History
        </button>

        <button onClick={() => setShowKnowUs(true)}>
          👤 Know Us
        </button>

        <button
          onClick={() =>
            document.getElementById("cameraInput")?.click()
          }
        >
          📷 Scan Food Label
        </button>
      </aside>

      {/* CHAT */}
      <main className="chat">
        {/* MOBILE HEADER */}
        <div className="mobile-header">
          <button onClick={() => setSidebarOpen(true)}>☰</button>
          <span>AI Food Copilot</span>
        </div>

        {/* CHAT WINDOW */}
        <div className="chat-window">
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === "user" ? "user-msg" : "ai-msg"}
            >
              {m.content}
            </div>
          ))}

          {loading && <div className="ai-msg">🤖 AI is thinking…</div>}
          <div ref={endRef} />
        </div>
        {/* INPUT BAR */}
        <div className="chat-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about food, stomach pain, ingredients…"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />

          <button onClick={sendMessage}>➤</button>

          <button onClick={startVoice} className="mic-btn">
            🎤
          </button>
        </div>
      </main>

      {/* KNOW US PANEL */}
      {showKnowUs && (
        <div className="knowus">
          <h3>👋 About This Project</h3>
          <p>
            This AI Food & Health Copilot helps users make safer food
            choices and get basic health guidance.
          </p>
          <p>
            👨‍💻 Developer: <b>Your Name</b><br />
            🎓 CSE Student<br />
            🚀 Hackathon Project
          </p>
          <button onClick={() => setShowKnowUs(false)}>Close</button>
        </div>
      )}

      {/* CAMERA INPUT */}
      <input
        id="cameraInput"
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={() => {
          setMessages((prev) => [
            ...prev,
            {
              role: "assistant",
              content:
                "🏷️ Product detected: Maggi Noodles\n🔗 https://www.google.com/search?q=Maggi+Noodles",
            },
          ]);
        }}
      />
    </div>
  );
}