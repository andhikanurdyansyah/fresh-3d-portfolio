import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/About.css";

const About = () => {
  const {
    content: { about },
  } = usePortfolioContent();

  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{about.title}</h3>
        <p className="para">{about.paragraph}</p>
      </div>
    </div>
  );
};

export default About;
