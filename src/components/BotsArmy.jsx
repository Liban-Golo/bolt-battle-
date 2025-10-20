import React from "react";
import BotsCards from "./BotsCards";

export default function BotsArmy({ army, releaseFromArmy, dischargeBot }) {
  return (
    <div>
      <h2>Your Bot Army</h2>
      {army.length === 0 && <p>No bots enlisted yet!</p>}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          marginTop: "10px",
        }}
      >
        {army.map((bot) => (
          <BotsCards
            key={bot.id}
            bot={bot}
            handleClick={() => releaseFromArmy(bot.id)}
            dischargeBot={() => dischargeBot(bot.id)}
          />
        ))}
      </div>
    </div>
  );
}
