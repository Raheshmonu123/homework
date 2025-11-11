import React, { useState } from "react";

function Food() {
  const [message, setMessage] = useState("Select a food that you love!");

  const foods = ["Pizza", "Burger", "Pasta", "Ice Cream", "Sushi"];

  const handleClick = (food) => {
    setMessage(`I love ${food}!`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>My Favorite Foods</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {foods.map((food) => (
          <li key={food} style={{ margin: "10px" }}>
            {food}{" "}
            <button onClick={() => handleClick(food)}>Love It </button>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: "20px", fontSize: "18px" }}>{message}</p>
    </div>
  );
}

export default Food;
