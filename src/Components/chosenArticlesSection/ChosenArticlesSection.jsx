import { Link, useOutletContext } from "react-router-dom";
import ArticleOfOneCard_chosenSection from "../articleOfOneCard_chosenSection/ArticleOfOneCard_chosenSection";

export default function ChosenArticlesSection({ posts }) {
  const { goToArticles } = useOutletContext();

  return (
    <>
      <section id="chosen-articles-section" className="article-bg">
        <div className="py-5 px-3 px-md-5">
          <div className="container">
            <h2 className="section-title mb-4">مقالات مختارة</h2>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <p className="text-small m-0 p-0">محتوى منتقى لبدء رحلة تعلمك</p>
              <Link
                to={"/blog"}
                className="btn btn-all text-small"
                onClick={() => {
                  goToArticles(`جميع المقالات`);
                  window.scrollTo(0, 1050);
                }}
              >
                عرض الكل <i className="fas fa-arrow-left ms-2"></i>
              </Link>
            </div>
            {/* <!-- Cards --> */}
            <div className="row g-4">
              {posts
                .filter((post) => post.featured) // get the posts has feature "true"
                .map((post) => (
                  <ArticleOfOneCard_chosenSection key={post.id} post={post} />
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
