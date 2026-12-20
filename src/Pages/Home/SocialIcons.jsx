import { SocialIcon } from "react-social-icons";
import cvPdf from "../../data/CV Jan Gebert.pdf";

export default function SocialIconsDiv() {
  return (
    <div className="footer--social--icon">
      <ul>
        <li><a className="cv-download btn btn-navbar" href={cvPdf} download="CV Jan Gebert.pdf">Download CV</a></li>
        <li><SocialIcon url="https://www.linkedin.com/in/data-scientist-engineer-jan-gebert/" target="_blank" rel="noopener noreferrer" /></li>
        <li><SocialIcon url="https://github.com/schnock-art" target="_blank" rel="noopener noreferrer" /></li>
      </ul>
    </div>
  );
}
