import React from "react";

export default function BotsCards({ bot, handleClick, dischargeBot }) {
  return (
    <div
      onClick={handleClick}
      style={{
        border: "2px solid #ccc",
        borderRadius: "10px",
        padding: "15px",
        cursor: "pointer",
        backgroundColor: "#f9f9f9",
        position: "relative",
      }}
    >
      <img
        src={bot.avatar_url}
        alt={bot.name}
        width="100%"
        style={{ borderRadius: "8px" }}
      />
      <h3>{bot.name}</h3>
      <p>Class: {bot.bot_class}</p>
      <p>Health: {bot.health}</p>
      <p>Damage: {bot.damage}</p>
      <p>Armor: {bot.armor}</p>

      {dischargeBot && (
        <button
          onClick={(e) => {
            e.stopPropagation(); 
            dischargeBot(bot.id);
          }}
          style={{
            position: "absolute",
            top: "10px",
            right: "10px",
            background: "red",
            color: "white",
            border: "none",
            padding: "5px 10px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          x
        </button>
      )}
    </div>
  );
}
