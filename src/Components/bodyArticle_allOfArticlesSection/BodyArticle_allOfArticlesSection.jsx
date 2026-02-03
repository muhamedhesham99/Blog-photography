import { Link } from "react-router-dom";

export default function BodyArticle_allOfArticlesSection({
  posts,
  view,
  currentPage,
  numberOfPages,
  active,
  search,
}) {
  let minmumArticles = "";

  for (let i = 0; i < numberOfPages; i++) {
    if (currentPage === i) {
      minmumArticles = i * 6;
    }
  }

  /***************************** Start Search Section *********************************/
  const { filtredPostsByTitle, searchTerm } = search; // get the search term and filtered posts by title
  /***************************** End Search Section *********************************/

  return (
    <>
      {
        searchTerm ? (
          filtredPostsByTitle.map((post) => (
            <div
              key={post.id}
              className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
            >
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
                        <span className="avater-name ">{post.author.name}</span>
                        <span className="avater-date">{post.date}</span>
                      </div>
                      <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                        <span className="me-1">
                          <i className="fa-regular fa-clock "></i>
                        </span>
                        <span className="mx-1 min-width">{post.readTime}</span>
                      </div>
                    </div>
                    <Link
                      to={`/blog/${post.slug}`}
                      onClick={() => window.scrollTo(0, 0)}
                      className="btn btn-article"
                    >
                      اقرأ المقال <i className="fas fa-arrow-left ms-2"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <>
            {active === "جميع المقالات" &&
              posts
                .filter(
                  (_, index) =>
                    index + 1 > minmumArticles &&
                    index + 1 <= minmumArticles + 6,
                ) // get the posts 6 by 6 and pagination on it
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

            {active === "إضاءة" &&
              posts
                .filter((post) => post.category === "إضاءة") // get the posts has category "إضاءة"
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

            {active === "بورتريه" &&
              posts
                .filter((post) => post.category === "بورتريه") // get the posts has category "إضاءة"
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

            {active === "مناظر طبيعية" &&
              posts
                .filter((post) => post.category === "مناظر طبيعية") // get the posts has category "إضاءة"
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

            {active === "تقنيات" &&
              posts
                .filter((post) => post.category === "تقنيات") // get the posts has category "إضاءة"
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

            {active === "معدات" &&
              posts
                .filter((post) => post.category === "معدات") // get the posts has category "إضاءة"
                .map((post) => (
                  <div
                    key={post.id}
                    className={`${view === "grid" ? "col-lg-4 col-md-6" : "col-12"} article-item`}
                  >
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
                              <span className="avater-name ">
                                {post.author.name}
                              </span>
                              <span className="avater-date">{post.date}</span>
                            </div>
                            <div className="d-flex justify-content-center align-items-center flex-wrap text-center">
                              <span className="me-1">
                                <i className="fa-regular fa-clock "></i>
                              </span>
                              <span className="mx-1 min-width">
                                {post.readTime}
                              </span>
                            </div>
                          </div>
                          <Link
                            to={`/blog/${post.slug}`}
                            onClick={() => window.scrollTo(0, 0)}
                            className="btn btn-article"
                          >
                            اقرأ المقال{" "}
                            <i className="fas fa-arrow-left ms-2"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
          </>
        ) // if search term has value get the filtered posts, if not get as ordanary
      }
    </>
  );
}
