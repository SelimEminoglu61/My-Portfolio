import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./styleHeader.css";
import homePng from "/icons/home.webp";
import userPng from "/icons/user.webp";
import telephonePng from "/icons/telephone.webp";
import briefcasePng from "/icons/briefcase.webp";

const navigation = [
  { to: "/", label: "Home", icon: homePng },
  { to: "/about", label: "About", icon: userPng },
  { to: "/experience", label: "Experience", icon: briefcasePng },
  { to: "/contact", label: "Contact", icon: telephonePng },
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
      <div>
        <h1 className="bigTitle">Selim.Dev</h1>
      </div>
      <nav className="navbar" aria-label="Main navigation">
        <ul className="navbarList">
          {navigation.map(({ to, label }) => (
            <li key={to}><Link to={to}>{label}</Link></li>
          ))}
        </ul>
      </nav>
      <button
        className={isOpenMenu ? "hamMenu hamMenuBlue" : "hamMenu"}
        type="button"
        aria-label={isOpenMenu ? "Close menu" : "Open menu"}
        aria-expanded={isOpenMenu}
        aria-controls="mobile-navigation"
        ref={menuButton}
        onClick={() => setIsOpenMenu(!isOpenMenu)}
      />
      <nav id="mobile-navigation" className="burgerList" aria-label="Mobile navigation" hidden={!isOpenMenu}>
        <ul>
          {navigation.map(({ to, label, icon }) => (
            <li key={to}>
              <Link to={to} onClick={() => setIsOpenMenu(false)}>
                <img src={icon} alt="" width={20} height={20} />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Header;
