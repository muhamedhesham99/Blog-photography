import ArticleOfOneCard_categoriesSection from "../articleOfOneCard_categoriesSection/ArticleOfOneCard_categoriesSection";

export default function BodyArticle_categoriesSection({
  categories,
  dataPage,
}) {
  const { cate_card_icons } = dataPage; // icons of cards

  return (
    <>
      {/* <!-- Categories Grid --> */}
      <div className="row g-4 justify-content-center">
        {/* <!-- Categories --> */}
        {categories.map((category, index) => (
          <ArticleOfOneCard_categoriesSection
            key={index}
            category={category} //from api
            cate_card_icons={cate_card_icons}
            index={index}
          />
        ))}
      </div>
    </>
  );
}
