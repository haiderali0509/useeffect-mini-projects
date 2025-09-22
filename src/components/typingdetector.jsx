import React, { useEffect, useState } from "react";

function TypingDetector() {
  let [text, setText] = useState("");
  let [isTyping, setIsTyping] = useState(false);
  useEffect(() => {
    if (!isTyping) return; //agr typing nahi ho raha to return kro setimeout na chlao
    setIsTyping(true);
    const timeout = setTimeout(() => {
      setIsTyping(false); // 2 sec ke baad false = "Stopped typing"
    }, 2000);
    return () => {
      clearTimeout(timeout);
    };
  }, [text]);
  return (
    <div>
      <h2>Typing Detector</h2>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setIsTyping(true); // jaise hi type kiya, true = "Typing..." ho jaye
        }}
      />
      <h4>
        Status: <span>{isTyping ? "Is Typing...." : "Stopped Typing"}</span>
      </h4>
    </div>
  );
}

export default TypingDetector;
