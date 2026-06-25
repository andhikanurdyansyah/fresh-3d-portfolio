import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/Career.css";

const Career = () => {
  const {
    content: { career },
  } = usePortfolioContent();

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          {career.headingLine1.replace(/&\s*$/, "").trim()} <span>&</span>
          <br /> {career.headingLine2}
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {career.entries.map((entry) => (
            <div className="career-info-box" key={entry.id}>
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{entry.role}</h4>
                  <h5>{entry.org}</h5>
                </div>
                <h3>{entry.period}</h3>
              </div>
              <p>{entry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
