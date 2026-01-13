import { Link } from "react-router-dom";
import { useState } from "react";
import styles from "./NavBar.module.css";

export default function NavBar() {
  const [curPage, setCurPage] = useState("home");

  function handleClick(page) {
    setCurPage(page);
  }

  return (
    <nav>
      <ul>
        <li className={curPage === "home" ? styles.active : ""}>
          <Link
            to="/"
            onClick={() => handleClick("home")}
            className={styles.linkItem}
          >
            Home
          </Link>
        </li>
        <li className={curPage === "soda" ? styles.active : ""}>
          <Link
            to="/soda"
            onClick={() => handleClick("soda")}
            className={styles.linkItem}
          >
            Soda
          </Link>
        </li>
        <li className={curPage === "chips" ? styles.active : ""}>
          <Link
            to="/chips"
            onClick={() => handleClick("chips")}
            className={styles.linkItem}
          >
            Chips
          </Link>
        </li>
        <li className={curPage === "fresh-sardines" ? styles.active : ""}>
          <Link
            to="/fresh-sardines"
            onClick={() => handleClick("fresh-sardines")}
            className={styles.linkItem}
          >
            Fresh Sardines
          </Link>
        </li>
      </ul>
    </nav>
  );
}
