import { Link } from "react-router-dom";

export default function Hero({ dataPage }) {
  const {
    welcomeSpan,
    firstPart,
    specialWord,
    paragraphHead,
    secondPart,
    exploreButton,
    info,
    cardIcons,
    cardNumber,
    cardCategories,
  } = dataPage;

  return (
    <>
      <section id="hero-section" className="hero mt-5">
        <div className="blob blob-orange"></div>
        <div className="blob blob-yellow"></div>

        <div className="container text-center position-relative z-2">
          {/* <!-- Welcome badge --> */}
          <div className="welcome-badge my-5 mx-auto">
            {welcomeSpan}
            <i className="fas font-sm fa-circle fa-beat-fade"></i>
          </div>

          {/* <!-- Main headline --> */}
          <h1 className="main-title">
            {firstPart} <span className="gradient-text">{specialWord}</span>
            <br />
            {secondPart}
          </h1>

          {/* <!-- Subtitle --> */}
          <p className="subtitle fs-6">{paragraphHead}</p>

          {cardIcons && ( // if cardIcons is true will continue and return this section, where if not it will break and not continue
            <>
              {/* <!-- Buttons --> */}
              <div className="d-flex flex-column flex-sm-row justify-content-center gap-4 mb-5">
                <Link className="d-contents" to={"/blog"}>
                  <button className="btn btn-brand">{exploreButton}</button>
                </Link>
                {info && (
                  <Link className="d-contents" to={"/fromUs"}>
                    <button className="btn-secondary fw-bold">
                      <i className="fa-solid fa-circle-info"></i> {info}
                    </button>
                  </Link>
                )}
              </div>

              {/* <!-- Stats cards --> */}
              <div className="stats-grid">
                {cardIcons.map((icon, index) => {
                  return (
                    <div key={index} className="stat-card">
                      <div className="stat-icon">
                        <i className={icon}></i>
                      </div>
                      <div className="stat-number gradient-text">
                        {cardNumber[index]}
                      </div>
                      <div className="stat-label">{cardCategories[index]}</div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
