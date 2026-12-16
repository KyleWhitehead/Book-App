import { useState } from "react";
import "./Landing.css";
import landing from "../../assets/landing.png";
import Auth from "../Auth/Auth";

const Landing = () => {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <>
      <section id="landing">
        <div className="row">
          <div className="landing__wrapper">
            <div className="landing__description">
              <div className="landing__content__title">
                Gain more knowledge in less time
              </div>
              <div className="landing__content__subtitle">
                Great summaries for busy people, Idviduals who have barely anytime
                to read, and even people who don't like to read.
              </div>
              <button
                type="button"
                className="btn home__cta--btn"
                onClick={() => setShowAuth(true)}
              >
                Login
              </button>
            </div>
            <figure className="landing__image--mask">
              <img src={landing} alt="Landing" />
            </figure>
          </div>
        </div>
      </section>
      <Auth isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </>
  );
};

export default Landing;
