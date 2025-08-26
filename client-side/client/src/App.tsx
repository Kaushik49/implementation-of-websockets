import { useEffect, useState } from "react";
import "./App.css";

import "./App.css";

function App() {
  const [socket, setSocket] = useState<null | WebSocket>(null);
  const [latestMessage, setLatestMessage] = useState<string | null>(null);
  const [message, setSetMessage] = useState<string>("");
  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");
    socket.onopen = () => {
      console.log("Connected");
      setSocket(socket);
    };
    socket.onmessage = (message) => {
      console.log("Message received:", message.data);
      setLatestMessage(message.data);
    };
    return () => {
      socket.close();
    };
    setSocket(socket);
  }, []);
  if (!socket) {
    return <div>Connecting to socket server...</div>;
  }
  return (
    <>
      <input
        onChange={(e) => {
          setSetMessage(e.target.value); //sends data from client to the server and relays to every other client
        }}
      ></input>
      <button
        onClick={() => {
          socket.send(message);
        }}
      >
        Send
      </button>
      {latestMessage}
    </>
  );
}
export default App;
