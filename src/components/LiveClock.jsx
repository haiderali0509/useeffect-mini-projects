import React, { useEffect, useState } from "react";

function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <h2>Live Clock</h2>
      <h4>Current Time:</h4> ⏰ {time.toLocaleTimeString()}
    </div>
  );
}

export default LiveClock;
