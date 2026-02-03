import { Link } from "react-router-dom";

export default function ArticleOfOneCard_latestArticleSection({
  filteredItem,
}) {
  return (
    <div className="col-lg-4 col-md-6">
      <Link
        className="text-white"
        to={`/blog/${filteredItem.slug}`}
        onClick={() => {
          window.scrollTo(0, 0);
        }}
      >
        <div className="card-article">
          <img
            src={filteredItem.image}
            className="card-img"
            alt={filteredItem.tags.join(" ")}
          />

          <div className="card-overlay"></div>
          <div className="card-content">
            <span className="badge-tag">{filteredItem.category}</span>
            <h3 className="card-title">{filteredItem.title} </h3>
            <p className="card-desc">{filteredItem.excerpt}</p>
            <div className="author-info gap-2">
              <div className="author-avatar">
                <img
                  src={filteredItem.author.avatar}
                  alt={filteredItem.author.name}
                />
              </div>
              <div>
                <strong>{filteredItem.author.name}</strong>
                <br />
                <small>{filteredItem.author.role}</small>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
