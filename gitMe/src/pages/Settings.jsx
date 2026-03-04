import { useState } from "react";
import { COLORS } from "../styles/theme";

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifs, setNotifs] = useState(true);

  const groups = [
    {
      section: "Account",
      items: [
        { label: "Edit Profile", sub: "Update your info and photo" },
        { label: "Change Password", sub: "Security settings" },
        { label: "Privacy", sub: "Control who sees your content" },
      ],
    },
    {
      section: "Preferences",
      items: [
        { label: "Dark Mode", sub: "Currently enabled", toggle: true, val: darkMode, set: setDarkMode },
        { label: "Notifications", sub: "Push and email alerts", toggle: true, val: notifs, set: setNotifs },
        { label: "Language", sub: "English (US)" },
      ],
    },
    {
      section: "More",
      items: [
        { label: "Help & Support", sub: "Get help using the app" },
        { label: "About", sub: "Version 1.0.0" },
        { label: "Sign Out", sub: "Log out of your account", danger: true },
      ],
    },
  ];

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Settings</h1>

        {groups.map(group => (
          <div key={group.section} style={{ marginBottom: 28 }}>
            <div style={{
              fontSize: 11, fontWeight: 700, letterSpacing: 1.5,
              textTransform: "uppercase", color: COLORS.textMuted,
              marginBottom: 8, paddingLeft: 4,
            }}>{group.section}</div>

            <div style={{
              background: COLORS.surface, borderRadius: 16,
              border: `1px solid ${COLORS.border}`, overflow: "hidden",
            }}>
              {group.items.map((item, idx) => (
                <div key={item.label} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "14px 18px", cursor: "pointer",
                  borderTop: idx > 0 ? `1px solid ${COLORS.border}` : "none",
                  transition: "background 0.15s",
                }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: item.danger ? COLORS.danger : COLORS.text }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 2 }}>{item.sub}</div>
                  </div>
                  {item.toggle ? (
                    <div onClick={() => item.set(!item.val)} style={{
                      width: 44, height: 24, borderRadius: 12,
                      background: item.val ? COLORS.accent : COLORS.border,
                      position: "relative", cursor: "pointer", transition: "all 0.2s",
                    }}>
                      <div style={{
                        position: "absolute", top: 3,
                        left: item.val ? 23 : 3,
                        width: 18, height: 18, borderRadius: "50%",
                        background: "#fff", transition: "left 0.2s",
                      }} />
                    </div>
                  ) : (
                    <span style={{ color: COLORS.textMuted, fontSize: 18 }}>›</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
