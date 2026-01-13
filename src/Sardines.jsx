import { Link } from "react-router-dom";
import styles from "./Sardines.module.css";
import sardines from "./assets/sardines.gif";

export default function FreshSardines() {
  return (
    <>
      <div className="content">
        <div className={styles.gifContainer}>
          <img
            src={sardines}
            alt="sardines-gif"
            className={styles.sardinesGif}
          />
        </div>
        <div className="textContainer" id={styles.sardineTextContainer}>
          <p>
            YOU DON'T EAT THE SARDINES. THE SARDINES, THEY EAT YOU! <br />
            <Link to="/">GO BACK</Link>
          </p>
        </div>
      </div>
    </>
  );
}
