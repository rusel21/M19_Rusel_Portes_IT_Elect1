import React, { useState } from "react";
import ColorChanger from "./ColorChanger";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h3>Counter</h3>
      <button onClick={() => setCount(count - 1)}>-</button>
      <span style={{ margin: "0 10px" }}>{count}</span>
      <button onClick={() => setCount(count + 1)}>+</button>
      <ColorChanger />
    </div>
   
      
    
  );
}


    
 

