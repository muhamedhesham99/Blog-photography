import { Link, useOutletContext } from "react-router-dom";

function HeadArticle_latestArticlesSection({ dataPage }) {
  const { goToArticles } = useOutletContext();

  const {
    latest_Head_Article,
    latest_Paragraph_Article,
    latest_Button_Article,
  } = dataPage;

  return (
    <>
      <div className="mb-5">
        <h2 className="section-title mb-4">{latest_Head_Article}</h2>
        <div className="d-flex justify-content-between align-content-center">
          <p className="subtitle p-0 m-0 d-flex align-items-center fs-6">
            {latest_Paragraph_Article}
          </p>
          <Link
            to={"/blog"}
            className="all-articles fs-6"
            onClick={() => {
              goToArticles(`جميع المقالات`);
              window.scrollTo(0, 1050);
            }}
          >
            {latest_Button_Article} ←
          </Link>
        </div>
      </div>
    </>
  );
}

export default HeadArticle_latestArticlesSection;
