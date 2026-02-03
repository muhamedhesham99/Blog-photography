import { Link } from "react-router-dom";

export default function ArticleOfOneCard_chosenSection({ post }) {
  return (
    <div className="col-12">
      <div className="card-article">
        <img
          src={post.image}
          className="card-img-bg"
          alt={post.tags.join(" ")}
        />
        <div className="card-overlay"></div>
        <div className="card-content">
          <span className="badge-category">{post.category}</span>
          <h3 className="card-title">{post.title}</h3>
          <p className="card-text">{post.excerpt}</p>
          <div className="author-info d-flex align-items-center justify-content-between">
            <div className="d-flex justify-content-start align-items-center">
              <img
                src={post.author.avatar}
                className="author-avatar"
                alt={post.author.name}
              />
              <div className="d-flex flex-column justify-content-center align-items-center">
                <span className="avater-name">{post.author.name}</span>
                <span className="avater-date">{post.date}</span>
              </div>
              <span className="me-3">
                <i className="fa-regular fa-clock"></i>
              </span>
              <span className="mx-1">{post.readTime}</span>
            </div>
            <Link
              to={`/blog/${post.slug}`}
              className="btn btn-article"
              onClick={() => window.scrollTo(0,0)}
            >
              اقرأ المقال <i className="fas fa-arrow-left ms-2"></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
