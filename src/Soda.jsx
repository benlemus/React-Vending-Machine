import { Link } from "react-router-dom";
import coke from "./assets/coke-transparent.png";
import styles from "./Soda.module.css";

export default function Soda() {
  return (
    <>
      <div className="content">
        <div className="textContainer">
          <p>
            OMG SUGARRRRR <br />
            <Link to="/">GO BACK</Link>
          </p>
        </div>
        <div className={styles.imgContainer}>
          <img src={coke} alt="coke-a-cola" className={styles.spinningCoke} />
        </div>
      </div>
    </>
  );
}
