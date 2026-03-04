import { COLORS } from "../../styles/theme";
import Avatar from "../ui/Avatar";
import { users } from "../../data/mockData";

const ConversationList = ({ conversations, activeChat, setActiveChat }) => (
  <div style={{
    width: 300, minWidth: 300,
    background: COLORS.surface, borderRight: `1px solid ${COLORS.border}`,
    display: "flex", flexDirection: "column",
  }}>
    {/* Header + Search */}
    <div style={{ padding: "20px 16px 12px" }}>
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>Messages</div>
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        background: COLORS.bg, borderRadius: 10, padding: "8px 12px",
        border: `1px solid ${COLORS.border}`,
      }}>
        <span style={{ color: COLORS.textMuted }}>⌕</span>
        <input placeholder="Search conversations..." style={{
          background: "transparent", border: "none", outline: "none",
          color: COLORS.text, fontSize: 13, flex: 1,
        }} />
      </div>
    </div>

    {/* Online Now */}
    <div style={{ padding: "0 16px 12px" }}>
      <div style={{ fontSize: 11, color: COLORS.textMuted, fontWeight: 600, letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>
        Online Now
      </div>
      <div style={{ display: "flex", gap: 10, overflowX: "auto" }}>
        {users.filter(u => u.online).map(u => (
          <div key={u.id} style={{ flexShrink: 0 }}>
            <Avatar name={u.name} size={36} online />
          </div>
        ))}
      </div>
    </div>

    {/* Conversation List */}
    <div style={{ flex: 1, overflowY: "auto" }}>
      {conversations.map(conv => (
        <div
          key={conv.id}
          onClick={() => setActiveChat(conv)}
          style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 16px", cursor: "pointer",
            background: activeChat?.id === conv.id ? COLORS.accentSoft : "transparent",
            borderLeft: activeChat?.id === conv.id ? `3px solid ${COLORS.accent}` : "3px solid transparent",
            transition: "all 0.15s",
          }}
        >
          <Avatar name={conv.user.name} size={44} online={conv.user.online} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{conv.user.name}</span>
              <span style={{ fontSize: 11, color: COLORS.textMuted }}>{conv.time}</span>
            </div>
            <div style={{
              fontSize: 13,
              color: conv.unread ? COLORS.text : COLORS.textMuted,
              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              fontWeight: conv.unread ? 500 : 400,
            }}>{conv.lastMsg}</div>
          </div>
          {conv.unread > 0 && (
            <div style={{
              minWidth: 20, height: 20, borderRadius: 10,
              background: COLORS.accent, color: "#fff",
              fontSize: 11, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px",
            }}>{conv.unread}</div>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default ConversationList;
