import "./Introduction.css";
import IntroPage from "../../images/newassets/Introduction1.jpg";

export const Introduction = () => {
  return (
    <div
      className="intro-image"
      style={{ backgroundImage: `url(${IntroPage})` }}
    ></div>
  );
};
