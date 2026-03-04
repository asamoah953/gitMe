export const users = [
  { id: 1, name: "Ama Owusu", online: true, mutual: 12 },
  { id: 2, name: "Kwame Asante", online: false, mutual: 8 },
  { id: 3, name: "Efua Mensah", online: true, mutual: 5 },
  { id: 4, name: "Kofi Boateng", online: true, mutual: 20 },
  { id: 5, name: "Abena Darko", online: false, mutual: 3 },
  { id: 6, name: "Yaw Appiah", online: true, mutual: 15 },
];

export const posts = [
  { id: 1, user: users[0], time: "2m ago", content: "Just shipped a new feature 🚀 The team crushed it this sprint!", likes: 42, comments: 8 },
  { id: 2, user: users[3], time: "15m ago", content: "Accra sunsets hit different 🌅 Nothing like it in the world.", likes: 128, comments: 24 },
  { id: 3, user: users[2], time: "1h ago", content: "Reading 'Atomic Habits' for the third time. Always find something new each read.", likes: 67, comments: 11 },
  { id: 4, user: users[1], time: "3h ago", content: "Weekend market run ✓  Fresh kenkey and tilapia. Life is good.", likes: 95, comments: 19 },
];

export const conversations = [
  { id: 1, user: users[0], lastMsg: "Are you coming to the event?", time: "2m", unread: 3 },
  { id: 2, user: users[3], lastMsg: "Thanks! I'll check it out.", time: "14m", unread: 0 },
  { id: 3, user: users[2], lastMsg: "Haha yes exactly 😂", time: "1h", unread: 1 },
  { id: 4, user: users[1], lastMsg: "Let's link up this weekend", time: "2h", unread: 0 },
  { id: 5, user: users[5], lastMsg: "Did you see the game?", time: "5h", unread: 0 },
];

export const chatMessages = [
  { id: 1, from: "them", text: "Hey! Are you coming to the event tomorrow?", time: "10:20 AM" },
  { id: 2, from: "me", text: "Yes definitely! What time does it start?", time: "10:21 AM" },
  { id: 3, from: "them", text: "6pm at the usual place. Dress smart casual 👌", time: "10:22 AM" },
  { id: 4, from: "me", text: "Perfect, I'll be there. Should I bring anything?", time: "10:23 AM" },
  { id: 5, from: "them", text: "Just yourself! It'll be a great time 🎉", time: "10:24 AM" },
  { id: 6, from: "them", text: "Are you coming to the event?", time: "10:25 AM" },
];

export const notifications = [
  { id: 1, user: users[0], action: "liked your post", time: "2m ago", read: false },
  { id: 2, user: users[3], action: "sent you a friend request", time: "10m ago", read: false },
  { id: 3, user: users[2], action: "commented on your photo", time: "1h ago", read: false },
  { id: 4, user: users[1], action: "mentioned you in a post", time: "3h ago", read: true },
  { id: 5, user: users[5], action: "accepted your friend request", time: "1d ago", read: true },
];
