import React, { useEffect, useState } from "react";

function WindowResizer() {
  let [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  }); // initial set krta hai width aur height

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <div>
      <h2>Window Size Tracker</h2>
      <p>
        {windowSize.width} x {windowSize.height}
      </p>
    </div>
  );
}

export default WindowResizer;
