import BodyArticle_categoriesSection from "../bodyArticle_categoriesSection/BodyArticle_categoriesSection";
import HeadArticle_categoriesSection from "../headArticle_categoriesSection/HeadArticle_categoriesSection";

export default function CategoriesSection({ dataPage, categories }) {
  return (
    <>
      <section className="categories">
        <div className="container categories-grid">
          <HeadArticle_categoriesSection dataPage={dataPage} />
          <BodyArticle_categoriesSection
            categories={categories}
            dataPage={dataPage}
          />
        </div>
      </section>
    </>
  );
}
