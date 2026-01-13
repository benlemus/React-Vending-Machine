import { Link } from "react-router-dom";
import { useState } from "react";

export default function Chips() {
  const [chipsEaten, setChipsEaten] = useState(0);

  const handleClick = () => {
    setChipsEaten(chipsEaten + 1);
  };

  return (
    <>
      <div className="text-container">
        <p>
          BAGS EATEN: {chipsEaten} <br />
          <button onClick={handleClick}>NOM NOM NOM</button> <br />
          <Link to="/">GO BACK</Link>
        </p>
      </div>
    </>
  );
}
