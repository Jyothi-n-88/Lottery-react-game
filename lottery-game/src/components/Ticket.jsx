import TicketNumber from "./TicketNumber";

function Ticket({ ticket }) {
  return (
    <div className="ticket">
      {ticket.map((num, index) => (
        <TicketNumber key={index} number={num} />
      ))}
    </div>
  );
}

export default Ticket;