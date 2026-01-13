import { Link } from "react-router-dom";
import machineImg from "./assets/vending-machine.png";
import styles from "./VendingMachine.module.css";

export default function VendingMachine() {
  return (
    <div
      className={styles.vendingMachine}
      style={{ backgroundImage: `url(${machineImg})` }}
    >
      <div className={styles.content}>
        <div className={styles.welcome}>
          <p>
            HELLO, I AM A VENDING MACHINE. <br />
            WHAT WOULD YOU LIKE TO HAVE?
          </p>
        </div>

        <div className={styles.items}>
          <div className={styles.item} id="soda">
            <Link to="/soda">Soda</Link>
          </div>
          <div className={styles.item} id="chips">
            <Link to="/chips">Chips</Link>
          </div>
          <div className={styles.item}>
            <Link to="/fresh-sardines">Fresh Sardines</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
