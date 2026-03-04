import { useState } from "react";
import { COLORS } from "../styles/theme";
import Avatar from "../components/ui/Avatar";
import { users, posts } from "../data/mockData";

const Feed = () => {
  const [liked, setLiked] = useState({});

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "24px 0" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "0 20px" }}>

        {/* Stories */}
        <div style={{ display: "flex", gap: 14, overflowX: "auto", paddingBottom: 20, marginBottom: 8 }}>
          <div style={{ flexShrink: 0, textAlign: "center" }}>
            <div style={{
              width: 60, height: 60, borderRadius: "50%",
              background: COLORS.accentSoft, border: `2px dashed ${COLORS.accent}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", fontSize: 24, color: COLORS.accent, margin: "0 auto 6px",
            }}>+</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted }}>Your Story</div>
          </div>
          {users.slice(0, 5).map(u => (
            <div key={u.id} style={{ flexShrink: 0, textAlign: "center" }}>
              <div style={{
                padding: 2, borderRadius: "50%",
                background: `linear-gradient(135deg, ${COLORS.accent}, #a855f7)`,
                margin: "0 auto 6px", width: 64, height: 64,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <div style={{ padding: 2, borderRadius: "50%", background: COLORS.bg }}>
                  <Avatar name={u.name} size={52} />
                </div>
              </div>
              <div style={{ fontSize: 11, color: COLORS.textMuted, maxWidth: 64, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {u.name.split(" ")[0]}
              </div>
            </div>
          ))}
        </div>

        {/* Create Post */}
        <div style={{
          background: COLORS.surface, borderRadius: 16,
          border: `1px solid ${COLORS.border}`, padding: 16, marginBottom: 20,
        }}>
          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14 }}>
            <Avatar name="Me" size={40} />
            <div style={{
              flex: 1, background: COLORS.bg, borderRadius: 24,
              padding: "10px 16px", color: COLORS.textMuted, fontSize: 14, cursor: "pointer",
              border: `1px solid ${COLORS.border}`,
            }}>What's on your mind?</div>
          </div>
          <div style={{ display: "flex", gap: 8, borderTop: `1px solid ${COLORS.border}`, paddingTop: 12 }}>
            {["📷 Photo", "🎥 Video", "😊 Feeling"].map(item => (
              <button key={item} style={{
                flex: 1, background: "transparent", border: "none",
                color: COLORS.textMuted, fontSize: 13, padding: "6px 0",
                cursor: "pointer", borderRadius: 8,
              }}>{item}</button>
            ))}
          </div>
        </div>

        {/* Posts */}
        {posts.map(post => (
          <div key={post.id} style={{
            background: COLORS.surface, borderRadius: 16,
            border: `1px solid ${COLORS.border}`, marginBottom: 16, overflow: "hidden",
          }}>
            <div style={{ padding: "16px 16px 12px", display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar name={post.user.name} size={42} online={post.user.online} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{post.user.name}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{post.time}</div>
              </div>
              <button style={{ background: "transparent", border: "none", color: COLORS.textMuted, cursor: "pointer", fontSize: 20 }}>⋯</button>
            </div>

            <div style={{ padding: "0 16px 14px", fontSize: 14, lineHeight: 1.6 }}>
              {post.content}
            </div>

            {post.id === 2 && (
              <div style={{
                height: 220, background: `linear-gradient(135deg, #f59e0b22, #ef444422)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: COLORS.textDim, fontSize: 40,
              }}>🌅</div>
            )}

            <div style={{ padding: "12px 16px", borderTop: `1px solid ${COLORS.border}`, display: "flex", gap: 4 }}>
              {[
                { icon: "♥", count: post.likes + (liked[post.id] ? 1 : 0), key: "like", active: liked[post.id] },
                { icon: "◎", count: post.comments, key: "comment" },
                { icon: "⤴", count: null, key: "share" },
              ].map(action => (
                <button
                  key={action.key}
                  onClick={() => action.key === "like" && setLiked(p => ({ ...p, [post.id]: !p[post.id] }))}
                  style={{
                    display: "flex", alignItems: "center", gap: 6,
                    background: action.active ? COLORS.accentSoft : "transparent",
                    border: "none", borderRadius: 8, padding: "6px 14px",
                    color: action.active ? COLORS.accent : COLORS.textMuted,
                    cursor: "pointer", fontSize: 13, fontWeight: 500, transition: "all 0.2s",
                  }}
                >
                  <span style={{ fontSize: 16 }}>{action.icon}</span>
                  {action.count !== null && <span>{action.count}</span>}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Feed;
