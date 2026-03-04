import { useState } from "react";
import { COLORS } from "../../styles/theme";
import Avatar from "../ui/Avatar";

const ChatRoom = ({ activeChat, messages, setMessages }) => {
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), from: "me", text: input, time: "Now" }]);
    setInput("");
  };

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

      {/* Chat Header */}
      <div style={{
        padding: "14px 20px", borderBottom: `1px solid ${COLORS.border}`,
        display: "flex", alignItems: "center", gap: 12,
        background: COLORS.surface,
      }}>
        <Avatar name={activeChat.user.name} size={42} online={activeChat.user.online} />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 15 }}>{activeChat.user.name}</div>
          <div style={{ fontSize: 12, color: activeChat.user.online ? COLORS.online : COLORS.textMuted }}>
            {activeChat.user.online ? "● Online" : "Last seen recently"}
          </div>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          {["✆", "▶", "⋯"].map(icon => (
            <button key={icon} style={{
              width: 36, height: 36, borderRadius: 10,
              border: `1px solid ${COLORS.border}`,
              background: "transparent", color: COLORS.textMuted,
              cursor: "pointer", fontSize: 16,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>{icon}</button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: 12 }}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 12, color: COLORS.textMuted, background: COLORS.surface, padding: "4px 12px", borderRadius: 20 }}>
            Today
          </span>
        </div>
        {messages.map(msg => (
          <div key={msg.id} style={{
            display: "flex",
            justifyContent: msg.from === "me" ? "flex-end" : "flex-start",
            gap: 10, alignItems: "flex-end",
          }}>
            {msg.from === "them" && <Avatar name={activeChat.user.name} size={28} />}
            <div style={{ maxWidth: "65%" }}>
              <div style={{
                padding: "10px 14px",
                borderRadius: msg.from === "me" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                background: msg.from === "me" ? COLORS.accent : COLORS.surface,
                color: msg.from === "me" ? "#fff" : COLORS.text,
                fontSize: 14, lineHeight: 1.5,
                border: msg.from === "me" ? "none" : `1px solid ${COLORS.border}`,
                boxShadow: msg.from === "me" ? `0 4px 12px ${COLORS.accent}33` : "none",
              }}>{msg.text}</div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4, textAlign: msg.from === "me" ? "right" : "left" }}>
                {msg.time} {msg.from === "me" && <span style={{ color: COLORS.accent }}>✓✓</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div style={{
        padding: "14px 20px", borderTop: `1px solid ${COLORS.border}`,
        background: COLORS.surface, display: "flex", alignItems: "center", gap: 10,
      }}>
        {["☺", "⊕"].map(icon => (
          <button key={icon} style={{
            width: 36, height: 36, borderRadius: 10, border: "none",
            background: "transparent", color: COLORS.textMuted, cursor: "pointer", fontSize: 18,
          }}>{icon}</button>
        ))}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Type a message..."
          style={{
            flex: 1, background: COLORS.bg, border: `1px solid ${COLORS.border}`,
            borderRadius: 12, padding: "10px 14px", color: COLORS.text,
            fontSize: 14, outline: "none",
          }}
        />
        <button onClick={sendMessage} style={{
          width: 40, height: 40, borderRadius: 12, border: "none",
          background: input.trim() ? COLORS.accent : COLORS.border,
          color: "#fff", cursor: "pointer", fontSize: 16,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.2s",
          boxShadow: input.trim() ? `0 4px 12px ${COLORS.accent}44` : "none",
        }}>➤</button>
      </div>
    </div>
  );
};

export default ChatRoom;
