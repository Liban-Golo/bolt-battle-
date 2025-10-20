import React, { useEffect, useState } from "react";
import Bots from "./components/Bots";
import BotsArmy from "./components/BotsArmy";
import "./App.css";

function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);

  
  useEffect(() => {
    fetch("http://localhost:8001/bots")
      .then((res) => res.json())
      .then((data) => setBots(data))
      .catch((err) => console.error("Error fetching bots:", err));
  }, []);

  
  const addToArmy = (bot) => {
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  };

  
  const releaseFromArmy = (id) => {
    setArmy(army.filter((b) => b.id !== id));
  };

 
  const dischargeBot = (id) => {
    fetch(`http://localhost:8001/bots/${id}`, { method: "DELETE" })
      .then(() => {
        setArmy(army.filter((b) => b.id !== id));
        setBots(bots.filter((b) => b.id !== id));
      })
      .catch((err) => console.error("Error deleting bot:", err));
  };

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1> Bot Battle</h1>
      <BotsArmy
        army={army}
        releaseFromArmy={releaseFromArmy}
        dischargeBot={dischargeBot}
      />
      <Bots bots={bots} addToArmy={addToArmy} />
    </div>
  );
}

export default App;
