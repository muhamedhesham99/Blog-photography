export default function HeadArticle_categoriesSection({ dataPage }) {
  const { cateIcon, categories_Head_Article, categories_Paragraph_Article } =
    dataPage;

  return (
    <>
      {/* <!-- Header --> */}
      <div className="text-center mb-5 d-flex flex-column justify-content-center align-items-center">
        <span className="category-span mb-4">
          {cateIcon} <i>••</i>
        </span>
        <h1 className="section-title mb-4">{categories_Head_Article}</h1>
        <p className="section-subtitle">{categories_Paragraph_Article}</p>
      </div>
    </>
  );
}
