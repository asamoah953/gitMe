import { useState } from "react";
import { COLORS } from "../styles/theme";
import ConversationList from "../components/messages/ConversationList";
import ChatRoom from "../components/messages/ChatRoom";
import { conversations, chatMessages } from "../data/mockData";

const Messages = () => {
  const [activeChat, setActiveChat] = useState(conversations[0]);
  const [messages, setMessages] = useState(chatMessages);

  return (
    <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
      <ConversationList
        conversations={conversations}
        activeChat={activeChat}
        setActiveChat={setActiveChat}
      />
      {activeChat ? (
        <ChatRoom
          activeChat={activeChat}
          messages={messages}
          setMessages={setMessages}
        />
      ) : (
        <div style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
          color: COLORS.textMuted, fontSize: 15,
        }}>
          Select a conversation to start chatting
        </div>
      )}
    </div>
  );
};

export default Messages;
