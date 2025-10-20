import React from "react";
import BotsCards from "./BotsCards";

export default function Bots({ bots, addToArmy }) {
  return (
    <div>
      <h2>All Bots</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          marginTop: "10px",
        }}
      >
        {bots.map((bot) => (
          <BotsCards key={bot.id} bot={bot} handleClick={() => addToArmy(bot)} />
        ))}
      </div>
    </div>
  );
}
