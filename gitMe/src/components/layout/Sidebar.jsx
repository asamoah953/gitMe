import Avatar from "../ui/Avatar";
import { layoutStyles, COLORS } from "../../styles/theme";
import { IoPerson } from "react-icons/io5";
import { IoIosNotifications } from "react-icons/io";
import { LuMessageCircleMore } from "react-icons/lu";
import { FaUserFriends } from "react-icons/fa";
import { AiFillHome } from "react-icons/ai";






const navItems = [
  { id: "feed",          icon: <AiFillHome />,  label: "Feed"          },
  { id: "friends",       icon: <FaUserFriends />, label: "Friends"       },
  { id: "messages",      icon: <LuMessageCircleMore />, label: "Messages",      badge: true },
  { id: "notifications", icon: <IoIosNotifications />, label: "Notifications", badge: true },
  { id: "profile",       icon: <IoPerson />, label: "Profile"       },
];

const Sidebar = ({ page, setPage, onLogout }) => {
  return (
    <div style={layoutStyles.sidebar}>

      {/* Logo */}
      <div style={layoutStyles.logo}>💬</div>

      {/* Main Nav */}
      {navItems.map((item) => (
        <div key={item.id} style={{ position: "relative" }} title={item.label}>
          <button
            onClick={() => setPage(item.id)}
            style={layoutStyles.navBtn(page === item.id)}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {item.badge && page !== item.id && (
              <div style={layoutStyles.badge} />
            )}
          </button>
        </div>
      ))}

      <div style={{ flex: 1 }} />

      {/* Settings */}
      <button
        onClick={() => setPage("settings")}
        style={layoutStyles.navBtn(page === "settings")}
        title="Settings"
      >
        <span style={{ fontSize: 18 }}>⚙</span>
      </button>

      {/* Logout */}
      <button
        onClick={onLogout}
        title="Logout"
        style={{
          width: 44, height: 44, borderRadius: 12, border: "none",
          background: "transparent", color: COLORS.danger,
          display: "flex", alignItems: "center", justifyContent: "center",
          cursor: "pointer", fontSize: 18, transition: "all 0.2s",
        }}
      >→</button>

      {/* Avatar */}
      <div style={{
        width: 44, height: 44,
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer",
      }}>
        <Avatar name="Me" size={34} online />
      </div>

    </div>
  );
};

export default Sidebar;