import ChatContainer from "./components/ChatContainer.jsx";
import Snowfall from "react-snowfall";

function App() {
  return (
    <>
      <Snowfall
        snowflakeCount={100}
        radius={[2, 6]}
        color="white"
        style={{
          position: "fixed",
          width: "100vw",
          height: "100vh",
          zIndex: 9999,
          pointerEvents: "none",
        }}
      />

      <div className="app1">
        <ChatContainer />
      </div>
    </>
  );
}

export default App;
