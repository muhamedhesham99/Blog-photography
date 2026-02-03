export default function Subscribe({ posts }) {
  const startNumber = Math.floor(Math.random() * (posts.length - 3)); // start number will put in slice to return a random avater in view
  const endNumber = startNumber + 3; // end number will put in slice to return a random avater in view

  return (
    <>
      <section
        id="subscribe-section"
        className="subscripe-section vh-100 d-flex justify-content-center align-items-center"
      >
        {/* <!-- Newsletter Section --> */}
        <div className="newsletter-box">
          <div className="newsletter-icon">
            <i className="far fa-envelope"></i>
          </div>
          <h3 className="fs-3 fw-bold mb-3 text-white">
            اشترك فى
            <span className="gradient-text"> نشرتنا الإخبارية</span>
          </h3>
          <p className="lead mb-4">
            احصل على أحدث دروس ونصائح التصوير الحصرية مباشرة في بريدك الإلكتروني
          </p>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <form
                className="d-flex gap-2 flex-column flex-sm-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="form-control form-control-lg"
                  placeholder="أدخل بريدك الإلكتروني"
                />
                <button type="submit" className="btn btn-subscribe">
                  اشترك الآن
                </button>
              </form>

              <small className="mt-3 d-flex justify-content-center align-items-center">
                {
                  posts.slice(startNumber, endNumber).map((post) => (
                    <div key={post.id} className="avater-subscribe">
                      <img
                        src={post.author.avatar}
                        alt="جمال عبدالله"
                        className="avater-subscribe-image"
                      />
                    </div>
                  )) // make slice with random numbers to return 3 random avatar image and then view
                }

                <div>
                  <span className="avater-subscribe-paragraph mx-3">
                    انضم لـ <span className="text-white">+10,000</span> مصور
                  </span>
                  •
                  <span className="avater-subscribe-paragraph mx-3">
                    بدون إزعاج{" "}
                  </span>{" "}
                  •
                  <span className="avater-subscribe-paragraph mx-3">
                    إلغاء الاشتراك في أي وقت
                  </span>
                </div>
              </small>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
