const Icon = ({ name }) => {
  const icons = {
    home: "⌂", friends: "👥", messages: "💬", notifications: "🔔",
    profile: "👤", settings: "⚙", logout: "→", search: "⌕",
    send: "➤", plus: "+", heart: "♥", comment: "◎", share: "⤴",
    more: "⋯", online: "●", image: "⬜", emoji: "☺", attach: "⊕",
    back: "←", check: "✓", checkDouble: "✓✓", video: "▶",
    call: "✆", close: "×", star: "★",
  };
  return <span style={{ fontSize: 16 }}>{icons[name] || "•"}</span>;
};

export default Icon;
