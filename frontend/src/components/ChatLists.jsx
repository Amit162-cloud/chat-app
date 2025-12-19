import React from "react";

const ChatLists = ({ chats }) => {
  const user = localStorage.getItem("user");

  function SenderChat({ message, username, avatar }) {
    return (
      <div className="chat-sender">
        <img src={avatar} alt="username" />

        <div className="message-content">
          <span className="message-user">{username}</span>
          <div className="message-text">{message}</div>
        </div>
      </div>
    );
  }

  function ReceiverChat({ message, username, avatar }) {
    return (
      <div className="chat-receiver">
        <img src={avatar} alt="username" />

        <div className="message-content">
          <span className="message-user">{username}</span>
          <div className="message-text">{message}</div>
        </div>
      </div>
    );
  }
  return (
    <div className="chat-body">
      {chats.map((chat, index) => {
        if (chat.user === user) {
          return (
            <SenderChat
              key={index}
              message={chat.message}
              username={chat.user}
              avatar={chat.avatar}
            />
          );
        } else
          return (
            <ReceiverChat
              key={index}
              message={chat.message}
              username={chat.user}
              avatar={chat.avatar}
            />
          );
      })}
    </div>
  );
};

export default ChatLists;
