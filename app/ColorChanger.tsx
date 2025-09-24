import React, { useState } from "react";

const colors = ["lightblue", "lightgreen", "lightcoral", "khaki", "plum"];

function ColorChanger() {
  const [bg, setBg] = useState("white");

  const changeColor = (color: string) => {
    setBg(color);
    document.body.style.background = color;
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Background Color Changer</h3>
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => changeColor(color)}
          style={{
            background: color,
            border: "1px solid #333",
            padding: "10px",
            marginRight: "5px",
            cursor: "pointer",
          }}
        >
          {color}
        </button>
      ))}
    </div>
  );
}

export default ColorChanger;
