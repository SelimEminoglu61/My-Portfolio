import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./styleHeader.css";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/experience", label: "Experience" },
  { to: "/contact", label: "Contact" },
];

function Header() {
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === "Escape" && isOpenMenu) {
      setIsOpenMenu(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="headerDiv" onKeyDown={closeOnEscape}>
      <h1 className="bigTitle">
        <Link to="/" onClick={() => setIsOpenMenu(false)}>Selim.Dev</Link>
      </h1>
      <nav className="navbar" aria-label="Main navigation">
        <ul className="navbarList">
          {navigation.map(({ to, label }) => (
            <li key={to}><NavLink to={to} end>{label}</NavLink></li>
          ))}
        </ul>
      </nav>
      <button
        className="hamMenu"
        type="button"
        aria-label={isOpenMenu ? "Close menu" : "Open menu"}
        aria-expanded={isOpenMenu}
        aria-controls="mobile-navigation"
        ref={menuButton}
        onClick={() => setIsOpenMenu((open) => !open)}
      >
        <span className="menuIcon" aria-hidden="true" />
      </button>
      <nav id="mobile-navigation" className="burgerList" aria-label="Mobile navigation" hidden={!isOpenMenu}>
        <ul>
          {navigation.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end onClick={() => setIsOpenMenu(false)}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
