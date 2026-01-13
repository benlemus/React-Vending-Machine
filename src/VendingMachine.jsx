import { Link } from "react-router-dom";

export default function VendingMachine() {
  return (
    <div className="vending-machine">
      <h1>Vending Machine</h1>

      <div className="welcome">
        <p>HELLO, I AM A VENDING MACHINE. WHAT WOULD YOU LIKE TO EAT?</p>
      </div>

      <div className="items">
        <div className="item">
          <Link to="/soda">Soda</Link>
        </div>
        <div className="item">
          <Link to="/chips">Chips</Link>
        </div>
        <div className="item">
          <Link to="/fresh-sardines">Fresh Sardines</Link>
        </div>
      </div>
    </div>
  );
}
