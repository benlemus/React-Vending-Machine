import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from "./Chips.module.css";
import chipBag from "./assets/chip-transparent.png";

export default function Chips() {
  const windowWidth = window.innerWidth;
  const windowHeight = window.innerHeight;

  const [chipsEaten, setChipsEaten] = useState(0);
  const [chipPositions, setChipPositions] = useState([]);

  const getRandomPosition = () => {
    const margin = 80;
    const x =
      Math.floor(Math.random() * (window.innerWidth - margin * 2)) + margin;
    const y =
      Math.floor(Math.random() * (window.innerHeight - margin * 2)) + margin;
    return { left: x, top: y };
  };

  const handleClick = () => {
    setChipsEaten(chipsEaten + 1);
  };

  useEffect(() => {
    if (chipsEaten > chipPositions.length) {
      const newPos = getRandomPosition();
      setChipPositions((prev) => [...prev, newPos]);
    }
  }, [chipsEaten]);

  return (
    <>
      <div className="content">
        <div className={styles.chipContainer}>
          {chipPositions.map((pos, index) => (
            <img
              key={index}
              src={chipBag}
              alt="crinkled chip bag"
              className={styles.chipBag}
              style={{
                left: `${pos.left}px`,
                top: `${pos.top}px`,
              }}
            />
          ))}
        </div>

        <div className="textContainer">
          <p>
            BAGS EATEN: {chipsEaten} <br />
            <button onClick={handleClick}>NOM NOM NOM</button> <br />
            <Link to="/">GO BACK</Link>
          </p>
        </div>
      </div>
    </>
  );
}
