import { PropsWithChildren } from "react";
import { usePortfolioContent } from "../context/PortfolioContentProvider";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  const {
    content: { identity },
  } = usePortfolioContent();

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>{identity.greeting}</h2>
            <h1>
              {identity.firstName}
              <br />
              <span>{identity.lastName}</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>{identity.rolePrefix}</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">{identity.roleWordA}</div>
              <div className="landing-h2-2">{identity.roleWordB}</div>
            </h2>
            <h2>
              <div className="landing-h2-info">{identity.roleWordB}</div>
              <div className="landing-h2-info-1">{identity.roleWordA}</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
