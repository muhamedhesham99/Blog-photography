import { Link, useOutletContext } from "react-router-dom";

export default function HeadArticle_articleDetails({
  headerData: { image, category, updatedTitle, readTime, updatedDate, author },
}) {
  const { avatar, name, role } = author; // destructing author
  const { goToArticles } = useOutletContext(); // get goToArticles function from blog outlet where geted from layout outlet,
  // where it is the function will put when click on category of detail page,then got to blog and get articles that has same category name

  return (
    <>
      <header
        className="hero-detail"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0), rgba(0,0,0,0.55)), url("${image}")`,
        }}
      >
        <div className="container">
          <div className="text-center">
            <div className="breadcrumb-custom d-inline-flex align-items-center gap-2 text-white">
              <Link to={"/home"} className="text-white text-decoration-none">
                <i className="fa-solid fa-home"></i>
              </Link>
              <i className="fa-solid fa-angle-left"></i>
              <Link to={"/blog"} className="text-white text-decoration-none">
                المدونة
              </Link>
              <i className="fa-solid fa-angle-left"></i>
              <Link
                to={"/blog"}
                className="text-white text-decoration-none"
                onClick={() => {
                  (goToArticles(`${category}`), window.scrollTo(0, 1035));
                }}
              >
                {category}
              </Link>
            </div>

            <h1 className="mt-4">
              {updatedTitle[0]}
              <br />
              {updatedTitle[1]}
            </h1>

            <div className="d-flex justify-content-center gap-4 mt-4 flex-wrap">
              <span className="meta-badge">
                <i className="far fa-clock me-1"></i> {readTime}
              </span>
              <span className="meta-badge">
                <i className="far fa-calendar-alt me-1"></i> {updatedDate}
              </span>
            </div>
            <div
              className="author-box d-flex justify-content-start align-items-center gap-3 p-3"
              style={{
                width: "fit-content",
                position: "absolute",
                bottom: "10%",
                right: "5%",
              }}
            >
              <img
                src={`${avatar}`}
                alt="أحمد سالم"
                className="author-avatar-details"
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                }}
              />
              <div>
                <h5 className="mb-1 fs-5 fw-bolder">{name}</h5>
                <p className="text-muted mb-2 fs-6">{role}</p>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
