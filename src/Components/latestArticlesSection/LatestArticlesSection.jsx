import BodyArticle_latestArticlesSection from "../bodyArticle_latestArticlesSection/BodyArticle_latestArticlesSection";
import HeadArticle_latestArticlesSection from "../headArticle_latestArticlesSection/HeadArticle_latestArticlesSection";

export default function LatestArticlesSection({ dataPage, posts }) {
  return (
    <>
      <section id="latest-articles-section" className="py-5 latest-articles-bg">
        <div className="container">
          <HeadArticle_latestArticlesSection dataPage={dataPage} />
          <BodyArticle_latestArticlesSection posts={posts} />
        </div>
      </section>
    </>
  );
}
