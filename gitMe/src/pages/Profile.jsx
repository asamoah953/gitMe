import { COLORS } from "../styles/theme";
import Avatar from "../components/ui/Avatar";

const Profile = () => (
  <div style={{ flex: 1, overflowY: "auto" }}>
    {/* Cover Photo */}
    <div style={{
      height: 200,
      background: `linear-gradient(135deg, ${COLORS.accent}44, #a855f744)`,
      position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: 60,
    }}>
      🌅
      <div style={{
        position: "absolute", bottom: -40, left: 40,
        padding: 3, borderRadius: "50%", background: COLORS.bg,
      }}>
        <Avatar name="Me" size={80} online />
      </div>
    </div>

    <div style={{ padding: "52px 40px 24px" }}>
      {/* Name & Edit */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Clinton Asamoah</h1>
          <div style={{ color: COLORS.textMuted, fontSize: 14 }}>@clinton · Kumasi, Ghana 🇬🇭</div>
          <div style={{ marginTop: 10, fontSize: 14, color: COLORS.text, maxWidth: 400, lineHeight: 1.6 }}>
            Building things that matter. React dev. Coffee first ☕
          </div>
        </div>
        <button style={{
          padding: "10px 22px", borderRadius: 12,
          border: `1px solid ${COLORS.border}`,
          background: "transparent", color: COLORS.text, cursor: "pointer", fontWeight: 600,
        }}>Edit Profile</button>
      </div>

      {/* Stats */}
      <div style={{
        display: "flex", gap: 32, marginBottom: 28,
        paddingBottom: 24, borderBottom: `1px solid ${COLORS.border}`,
      }}>
        {[["248", "Friends"], ["1.2k", "Followers"], ["89", "Posts"]].map(([val, label]) => (
          <div key={label} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 800 }}>{val}</div>
            <div style={{ fontSize: 13, color: COLORS.textMuted }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Posts Grid */}
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Posts</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {[..."🌅🚀🎉🌍💻🎵"].split("").map((emoji, i) => (
          <div key={i} style={{
            aspectRatio: "1", borderRadius: 12,
            background: `linear-gradient(135deg, ${COLORS.surface}, ${COLORS.border})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 36, cursor: "pointer", border: `1px solid ${COLORS.border}`,
          }}>{emoji}</div>
        ))}
      </div>
    </div>
  </div>
);

export default Profile;
