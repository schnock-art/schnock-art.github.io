import React from "react";
import SocialIconsDiv from "./SocialIcons";
import sections from "../../data/sections.json";

function Footer() {
  return (
    <footer className="footer--container">
      <div className="footer--link--container">
        <div>
        <img src="./img/logo.png" alt="Jan Gebert"  width="120" height="120" viewBox="0 0 187 40" />
        </div>
        <div className="footer--items">
          <ul>
            {sections?.sections?.map((item, index) => (
            <li key={item.id}>
              <a
                href={"#" + item.to}
                className="text-md"
              >
                {item.title}
              </a>
            </li>
            ))}
          </ul>
        </div>
        <SocialIconsDiv/>
      </div>
      <hr className="divider" />
      <div className="footer--content--container">
        <p className="footer--content">Made by me</p>
      </div>
    </footer>
  );
}

export default Footer;
