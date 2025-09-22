import React, { useEffect, useState } from "react";

function PageVisitor() {
  let [pageVisitorCount, setPageVisitorCount] = useState(0);
  useEffect(() => {
    let oldCount = parseInt(localStorage.getItem("pageVisitorCountDb") || 0);
    oldCount += 1;
    localStorage.setItem("pageVisitorCountDb", oldCount);
    setPageVisitorCount(oldCount);
  }, []);
  return (
    <div>
      <h2>Page Visitor</h2>
      <p>{pageVisitorCount}</p>

      <button
        onClick={() => {
          localStorage.setItem("pageVisitorCountDb", "0");
          setPageVisitorCount(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}

export default PageVisitor;
