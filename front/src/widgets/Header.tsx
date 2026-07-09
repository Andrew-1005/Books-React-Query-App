import { Link } from "react-router";
import "./Header.css";

function Header() {
  return (
    <nav>
      <ul className={"header"}>
        <li>
          <Link to={"/register"}>register</Link>
        </li>
        <li>
          <Link to={"/login"}>login</Link>
        </li>
        <li>
          <Link to={"/books"}>books</Link>
        </li>
        <li>
          <Link to={"/categories"}>categories</Link>
        </li>
        <li>
          <Link to={"/cart"}>cart</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
