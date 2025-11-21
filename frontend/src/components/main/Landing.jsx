import LadingImage from "../../images/newassets/Slide_16_9-143.jpg";
import EnterButton from "../../images/newassets/enterbutton.png";
import "./Landing.css";
import { Link } from "react-router-dom";

export const Landing = () => {
  return (
    <div
      className="hero-image"
      style={{ backgroundImage: `url(${LadingImage})` }}
    >
      <Link to="/introduction">
      <img className="shadow-lg p-3 mb-5 bg-body-tertiary rounded" src={EnterButton} alt="Enter" />
      </Link>
    </div>
  );
};
