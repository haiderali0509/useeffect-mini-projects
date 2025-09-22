import React, { useEffect, useState } from "react";
import PageVisitor from "./components/pagevisitor";
import WindowResizer from "./components/windowresizer";
import TypingDetector from "./components/typingdetector";
import LiveClock from "./components/LiveClock";

function App() {
  let [username, setUsername] = useState("");
  useEffect(() => {
    console.log("User changed to:", username);
  }, [username]); // ← isme dependency hai, jab username change hoga tab chalega

  return (
    <>
      <div>
        <h2>Input Display</h2>
        <label htmlFor="inputText">Input </label>
        <input
          name="inputText"
          type="text"
          onChange={(e) => setUsername(e.target.value)}
          placeholder="write something...."
        />
        <p>{username}</p>
      </div>
      <PageVisitor />
      <WindowResizer />
      <TypingDetector />
      <LiveClock />
    </>
  );
}

export default App;
