import React, { useState } from "react";
import { FaReact } from "react-icons/fa";
import "../style.css";
import _ from "lodash";

const Login = ({ setUser }) => {
  const [username, setUsername] = useState("");

  const handleUser = () => {
    if (!username) return;

    localStorage.setItem("user", username);

    localStorage.setItem(
      "avatar",
      `https://picsum.photos/id/${_.random(1, 1000)}/200/300`
    );
    setUser(username);
  };

  return (
    <div className="login-container">
      <div className="login-title">
        <FaReact />
        <h1> Chat App</h1>
      </div>
      <div className="login-form">
        <input
          type="text"
          placeholder="Enter a Unique name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={handleUser}>Login</button>
      </div>
    </div>
  );
};

export default Login;
