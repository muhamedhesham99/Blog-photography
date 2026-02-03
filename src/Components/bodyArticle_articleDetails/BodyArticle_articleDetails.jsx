import SideBar_articleDetails from "../sideBar_articleDetails/SideBar_articleDetails";
import QuestionAndAnswer_ArticleDetails from "../questionAndAnswer_ArticleDetails/QuestionAndAnswer_ArticleDetails";

export default function BodyArticle_articleDetails({
  bodyData: { updatedContent, excerpt, tags, author },
}) {
  return (
    <>
      <div className="container py-5">
        <div className="row">
          {/* <!-- Sidebar --> */}
          <div className="col-lg-4 order-lg-2 mb-5">
            <SideBar_articleDetails updatedContent={updatedContent} />
          </div>

          {/* <!-- Main Article Content --> */}
          <div className="col-lg-8 order-lg-1">
            <div className="tip p-4 rounded-4 mb-5">
              <blockquote className="lead fst-italic text-center mb-0">
                "{excerpt}"
              </blockquote>
            </div>

            <p>{updatedContent.slice(0, 1)}</p>

            {updatedContent.slice(1).map((ques, index) => (
              <QuestionAndAnswer_ArticleDetails
                key={index}
                question={ques}
                index={index}
              />
            ))}

            {/* <!-- Tags + Share + letterPerson --> */}
            <div className="mt-5 pt-4">
              <div className="tags mb-4 p-4">
                <div className="d-flex justify-content-start align-items-center mb-3">
                  <i className="fa-solid fa-tags section-icon float-end ms-3 fs-6"></i>
                  <span className="text-white font-bold fs-4">الوسوم</span>
                </div>
                <div className="d-flex justify-content-start align-items-center">
                  {tags.map((tag, index) => (
                    <span key={index} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="tags mb-4 p-4 d-flex justify-content-between align-items-center">
                <div className="d-flex justify-content-start align-items-center mb-3">
                  <i className="fa-solid fa-share-nodes section-icon float-end ms-3 fs-6"></i>
                  <span className="text-white font-bold fs-4">
                    شارك المقال{" "}
                  </span>
                </div>
                <div className="d-flex justify-content-between align-items-center gap-4">
                  <a
                    href="https://twitter.com/adasah"
                    className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                    target="_blank"
                  >
                    <i className="fab fa-x-twitter"></i>
                  </a>

                  <a
                    href="https://linkedin.com/company/adasah"
                    className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                    target="_blank"
                  >
                    <i className="fab fa-linkedin-in"></i>
                  </a>

                  <a
                    href="https://Facebook.com"
                    className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                    target="_blank"
                  >
                    <i className="fab fa-facebook-f"></i>
                  </a>

                  <a
                    href="tel:+201000000000"
                    className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                    target="_blank"
                  >
                    <i className="fa-brands fa-whatsapp"></i>
                  </a>
                </div>
              </div>

              <div className="row">
                <div className="col-12">
                  <div className="author-box d-flex justify-content-start align-items-center gap-3">
                    <img
                      src={`${author.avatar}`}
                      alt="أحمد سالم"
                      className="author-avatar-details"
                    />
                    <div>
                      <span
                        className="fw-bold d-inline-block mb-2"
                        style={{ color: "#f97316" }}
                      >
                        كاتب المقال
                      </span>
                      <h5 className="mb-1 fs-3 fw-bolder">{author.name}</h5>
                      <p className="text-muted mb-2 fs-6"> {author.role}</p>
                      <small className="fs-6">{excerpt}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
