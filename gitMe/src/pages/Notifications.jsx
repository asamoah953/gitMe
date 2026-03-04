import { COLORS } from "../styles/theme";
import Avatar from "../components/ui/Avatar";
import { notifications } from "../data/mockData";

const Notifications = () => (
  <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
    <div style={{ maxWidth: 620, margin: "0 auto" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 2 }}>Notifications</h1>
          <p style={{ color: COLORS.textMuted, fontSize: 13 }}>
            {notifications.filter(n => !n.read).length} unread notifications
          </p>
        </div>
        <button style={{
          background: COLORS.accentSoft, border: "none", borderRadius: 10,
          color: COLORS.accent, padding: "8px 14px", cursor: "pointer", fontSize: 13, fontWeight: 600,
        }}>Mark all read</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {notifications.map(n => (
          <div key={n.id} style={{
            display: "flex", alignItems: "center", gap: 14,
            background: n.read ? COLORS.surface : COLORS.accentSoft,
            borderRadius: 14, padding: "14px 16px",
            border: `1px solid ${n.read ? COLORS.border : COLORS.accent + "44"}`,
            transition: "all 0.2s",
          }}>
            <div style={{ position: "relative" }}>
              <Avatar name={n.user.name} size={44} />
              {!n.read && (
                <div style={{
                  position: "absolute", top: 0, right: 0,
                  width: 10, height: 10, borderRadius: "50%",
                  background: COLORS.accent, border: `2px solid ${COLORS.bg}`,
                }} />
              )}
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{n.user.name}</span>
              <span style={{ color: COLORS.textMuted, fontSize: 14 }}> {n.action}</span>
              <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 3 }}>{n.time}</div>
            </div>
            {n.action.includes("friend request") && (
              <div style={{ display: "flex", gap: 8 }}>
                <button style={{
                  padding: "6px 14px", borderRadius: 8, border: "none",
                  background: COLORS.accent, color: "#fff", cursor: "pointer", fontSize: 12, fontWeight: 600,
                }}>Accept</button>
                <button style={{
                  padding: "6px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`,
                  background: "transparent", color: COLORS.textMuted, cursor: "pointer", fontSize: 12,
                }}>Decline</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Notifications;
