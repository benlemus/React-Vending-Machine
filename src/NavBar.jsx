import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/soda">Soda</Link>
        </li>
        <li>
          <Link to="/chips">Chips</Link>
        </li>
        <li>
          <Link to="/fresh-sardines">Fresh Sardines</Link>
        </li>
      </ul>
    </nav>
  );
}
