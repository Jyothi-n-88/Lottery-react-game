import { useState } from "react";
import Ticket from "./components/Ticket";
import Controls from "./components/Controls";
import { generateTicket, sum } from "./utils/helper";
import "./App.css";

function App() {
  const [ticket, setTicket] = useState(generateTicket(3));

  const isWinning = sum(ticket) === 15;

  function buyTicket() {
    setTicket(generateTicket(3));
  }

  return (
    <div className="container">
      <h1>🎰 Lottery Game</h1>

      <Ticket ticket={ticket} />

     <h2 className={isWinning ? "winner" : "loser"}>
         {isWinning ? "🎉 You Won!" : "Try Again"}
     </h2>

      <Controls onBuy={buyTicket} />
    </div>
  );
}

export default App;