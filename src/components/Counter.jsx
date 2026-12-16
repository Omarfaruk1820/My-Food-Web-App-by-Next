"use client";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increaseNum = () => {
    setCount(count + 1);
  };
  const discreaseNum = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <div>This is the show number Count:{count}</div>
      <button onClick={increaseNum} className="btn btn-primary">
        Increase
      </button>
      <button  className="btn btn-info" onClick={discreaseNum}>
        DisIncrease
      </button>
    </div>
  );
};

export default Counter;
