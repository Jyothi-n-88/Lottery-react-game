import { useState } from "react";
import "./App.css";

function App() {

  function generateTicket() {
    return Math.floor(100 + Math.random() * 900);
  }

  const [ticket, setTicket] = useState(generateTicket());

  function checkWinner(num) {
    const digits = num.toString().split("").map(Number);
    const sum = digits.reduce((acc, curr) => acc + curr, 0);
    return sum === 15;
  }

  function getNewTicket() {
    setTicket(generateTicket());
  }

  const isWinner = checkWinner(ticket);

 return (
  <div className="container">
    <h1>🎰 Lottery Game</h1>

    {isWinner && (
      <h2 className="winner">🎉 Congratulations! You Won!</h2>
    )}

    <div className="ticket-box">
      <p>Your Ticket</p>
      <div className="ticket-number">{ticket}</div>
    </div>

    <button onClick={getNewTicket}>Generate New Ticket</button>
  </div>
);
}

export default App;