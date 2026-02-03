import { Link, useOutletContext } from "react-router-dom";

export default function ArticleOfOneCard_categoriesSection({
  category,
  cate_card_icons,
  index,
}) {
  const { goToArticles } = useOutletContext();

  return (
    <div className="col-lg-3 col-md-4 col-sm-6">
      <Link
        to={category.color && "/blog"} // for page FromUs
        className="category-card d-block text-decoration-none"
        onClick={() => {
          if (category.color) {
            // for page FromUs
            goToArticles(`${category.name}`);
            window.scrollTo(0, 1050);
          }
        }}
      >
        <div className="icon-circle">
          <i className={`fas ${cate_card_icons[index]}`}></i>
        </div>
        <h3 className="category-title">{category.name}</h3>
        <p className="category-count">{category.count} مقالات</p>
      </Link>
    </div>
  );
}
