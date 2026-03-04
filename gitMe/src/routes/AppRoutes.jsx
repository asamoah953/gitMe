import FeedPage          from "../pages/Feed";
import FriendsPage       from "../pages/Friends";
import MessagesPage      from "../pages/Messages";
import NotificationsPage from "../pages/Notifications";
import ProfilePage       from "../pages/Profile";
import SettingsPage      from "../pages/Settings";

export const pageMap = {
  feed:          <FeedPage />,
  friends:       <FriendsPage />,
  messages:      <MessagesPage />,
  notifications: <NotificationsPage />,
  profile:       <ProfilePage />,
  settings:      <SettingsPage />,
};

export const navItems = [
  { id: "feed",          icon: "⌂",  label: "Feed"          },
  { id: "friends",       icon: "👥", label: "Friends"       },
  { id: "messages",      icon: "💬", label: "Messages",      badge: true },
  { id: "notifications", icon: "🔔", label: "Notifications", badge: true },
  { id: "profile",       icon: "👤", label: "Profile"       },
];