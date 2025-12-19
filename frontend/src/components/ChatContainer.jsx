import React, { useEffect, useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import ChatLists from "./ChatLists";
import InputText from "./InputText";
import Login from "./Login";
import socketIOClient from "socket.io-client";

const ChatContainer = () => {
  const [user, setUser] = useState(localStorage.getItem("user"));
  const socketio = socketIOClient("http://localhost:3001");
  const [chats, setChats] = useState([]);

  useEffect(() => {
    socketio.on("chat", (chats) => {
      setChats(chats);
    });
  }, [socketio]);

  const sendToSocket = (chat) => {
    socketio.emit("chat", chat);
  };

  const addMessage = (chat) => {
    const newChat = {
      ...chat,
      user: localStorage.getItem("user"),
      avatar: localStorage.getItem("avatar"),
    };
    setChats([...chats, newChat]);
    sendToSocket([...chats, newChat]);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
    setUser("");
  };

  return (
    <div>
      {user ? (
        <div className="app">
          <div className="chats-header">
            <h1>username: {user}</h1>
            <p>
              <FaLinkedin className="linkedIn-icon" /> <span>Amit Prasad</span>
            </p>
            <p className="chats-logout" onClick={logout}>
              <strong> Logout </strong>
            </p>
          </div>
          <ChatLists chats={chats} />
          <InputText addMessage={addMessage} />
        </div>
      ) : (
        <Login setUser={setUser} />
      )}
    </div>
  );
};

export default ChatContainer;
