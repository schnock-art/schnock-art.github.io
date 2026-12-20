import { useState, useEffect } from "react";
import SocialIconsDiv from "./SocialIcons";
import sections from "../../data/sections.json";

function Navbar() {
  const [navActive, setNavActive] = useState(false);

  const [current, setCurrent] = useState("heroSection");

  const toggleNav = () => {
    setNavActive(!navActive);
  };

  const closeMenu = () => {
    setNavActive(false);
  };

  useEffect(() => {
    const handleResize = () => setNavActive(false);
    const targets = sections.sections.map(({ to }) => document.getElementById(to));
    const updateSection = () => {
      const visible = targets.filter(el => el && el.getBoundingClientRect().top <= 160);
      if (visible.length) setCurrent(visible[visible.length - 1].id);
    };
    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className={`navbar ${navActive ? "active" : ""}`}>
      <div>
        <img src="./img/logo.png" alt="Jan Gebert"  width="120" height="120" viewBox="0 0 187 40" />
      </div>
      <button type="button" aria-label="Toggle navigation" aria-expanded={navActive}
        className={`nav__hamburger ${navActive ? "active" : ""}`}
        onClick={toggleNav}
      >
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
        <span className="nav__hamburger__line"></span>
      </button>
      <div className={`navbar--items ${navActive ? "active" : ""}`}>
        <ul>
          {sections?.sections?.map((item, index) => (
          <li key={item.id}>
            <a
              onClick={closeMenu}
              href={"#" + item.to}
              aria-current={current === item.to ? "location" : undefined}
              className={current === item.to ? "navbar--content navbar--active-content" : "navbar--content"}
            >
              {item.title}
            </a>
          </li>
          ))}
        </ul>
      </div>
      <SocialIconsDiv />
    </nav>
  );
}

export default Navbar;
