import { useState } from "react";
import { COLORS } from "../styles/theme";
import Avatar from "../components/ui/Avatar";
import { users } from "../data/mockData";

const Friends = () => {
  const [tab, setTab] = useState("suggestions");
  const [added, setAdded] = useState({});

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Friends</h1>
        <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 24 }}>Manage your connections</p>

        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: 10,
          background: COLORS.surface, border: `1px solid ${COLORS.border}`,
          borderRadius: 12, padding: "10px 16px", marginBottom: 24,
        }}>
          <span style={{ color: COLORS.textMuted, fontSize: 18 }}>⌕</span>
          <input placeholder="Search friends..." style={{
            background: "transparent", border: "none", outline: "none",
            color: COLORS.text, fontSize: 14, flex: 1,
          }} />
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 24,
          background: COLORS.surface, borderRadius: 12, padding: 4,
          border: `1px solid ${COLORS.border}`,
        }}>
          {["suggestions", "requests", "all friends"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: "8px 16px", borderRadius: 10, border: "none",
              background: tab === t ? COLORS.accent : "transparent",
              color: tab === t ? "#fff" : COLORS.textMuted,
              cursor: "pointer", fontSize: 13, fontWeight: 600,
              textTransform: "capitalize", transition: "all 0.2s",
            }}>{t}</button>
          ))}
        </div>

        {/* Friend Requests */}
        {tab === "requests" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {users.slice(0, 3).map(u => (
              <div key={u.id} style={{
                background: COLORS.surface, borderRadius: 16,
                border: `1px solid ${COLORS.border}`, padding: 20, textAlign: "center",
              }}>
                <Avatar name={u.name} size={64} online={u.online} />
                <div style={{ fontWeight: 600, marginTop: 12, marginBottom: 4 }}>{u.name}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 12, marginBottom: 16 }}>{u.mutual} mutual friends</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={{
                    flex: 1, padding: "8px 0", borderRadius: 10, border: "none",
                    background: COLORS.accent, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
                  }}>Confirm</button>
                  <button style={{
                    flex: 1, padding: "8px 0", borderRadius: 10,
                    border: `1px solid ${COLORS.border}`, background: "transparent",
                    color: COLORS.textMuted, cursor: "pointer", fontSize: 13,
                  }}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Suggestions / All Friends */}
        {(tab === "suggestions" || tab === "all friends") && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
            {users.map(u => (
              <div key={u.id} style={{
                background: COLORS.surface, borderRadius: 16,
                border: `1px solid ${COLORS.border}`, padding: 20, textAlign: "center",
              }}>
                <div style={{ marginBottom: 12 }}>
                  <Avatar name={u.name} size={64} online={u.online} />
                </div>
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{u.name}</div>
                <div style={{ color: COLORS.textMuted, fontSize: 12, marginBottom: 16 }}>{u.mutual} mutual friends</div>
                <button
                  onClick={() => setAdded(p => ({ ...p, [u.id]: !p[u.id] }))}
                  style={{
                    width: "100%", padding: "8px 0", borderRadius: 10, border: "none",
                    background: added[u.id] ? COLORS.border : COLORS.accent,
                    color: added[u.id] ? COLORS.textMuted : "#fff",
                    cursor: "pointer", fontSize: 13, fontWeight: 600, transition: "all 0.2s",
                  }}
                >
                  {tab === "all friends" ? "Message" : added[u.id] ? "✓ Requested" : "+ Add Friend"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Friends;
