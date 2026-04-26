import React, { useState } from "react";

const App = () => {
  const [num, setnum] = useState(0);
  return (
    <div className="parent">
      <h1>{num}</h1>
      <button
        onClick={() => {
          setnum(num + 1);
        }}
      >
        Increse
      </button>
      <button
        onClick={() => {
          setnum(num - 1);
        }}
      >
        Decrease
      </button>

      <button
        onClick={() => {
          setnum(num + 5);
        }}
      >
        Jump by 5
      </button>
    </div>
  );
};

export default App;
