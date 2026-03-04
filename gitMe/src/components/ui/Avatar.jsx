import { COLORS } from "../../styles/theme";

const Avatar = ({ name, size = 36, online = false }) => {
  const colors = ["#6c63ff", "#22d3a5", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4"];
  const color = colors[name?.charCodeAt(0) % colors.length] || colors[0];

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <div style={{
        width: size, height: size, borderRadius: "50%",
        background: `linear-gradient(135deg, ${color}, ${color}88)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: size * 0.38, fontWeight: 700, color: "#fff", flexShrink: 0,
        border: `2px solid ${COLORS.border}`,
      }}>
        {name?.[0]?.toUpperCase()}
      </div>
      {online && (
        <div style={{
          position: "absolute", bottom: 1, right: 1,
          width: size * 0.28, height: size * 0.28, borderRadius: "50%",
          background: COLORS.online, border: `2px solid ${COLORS.surface}`,
        }} />
      )}
    </div>
  );
};

export default Avatar;
