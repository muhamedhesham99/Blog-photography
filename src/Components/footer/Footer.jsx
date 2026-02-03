import { Link } from "react-router-dom";
import data from "/posts";

export default function Footer({ toArticles }) {
  const {
    siteInfo: { social },
  } = data;

  const github = social.github;
  const linkedin = social.linkedin;
  const twitter = social.twitter;
  const youtube = social.youtube;

  return (
    <>
      <footer>
        <div className="container-xl footer-top ">
          <div className="row g-5">
            {/* <!-- Brand / About --> */}
            <div className="col-lg-2 text-lg-end">
              <div className="d-flex flex-column align-items-lg-start">
                <div className="fs-3 fw-bold mb-2 d-flex">
                  <span className="d-flex w-11 h-11 box-shadow bg-gradient-to-br rounded-xl justify-content-center align-items-center ms-1">
                    ع
                  </span>
                  <span>عدسة</span>
                </div>
                <p className="text-muted small mb-4 text-lg-end">
                  مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                  المحترفين ونصائح عملية لتطوير مهاراتكم.
                </p>
              </div>
            </div>
            {/* <!-- Explore / استكشف --> */}
            <div className="col-lg-3">
              <h5 className="section-title">استكشف</h5>
              <ul className="list-unstyled p-0">
                <li>
                  <Link
                    to={"/home"}
                    className="text-muted text-decoration-none d-block mb-2"
                  >
                    الرئيسية
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                  >
                    المدونة
                  </Link>
                </li>
                <li>
                  <Link
                    to={"/fromUs"}
                    className="text-muted text-decoration-none d-block mb-2"
                  >
                    من نحن
                  </Link>
                </li>
              </ul>
            </div>
            {/* <!-- Categories --> */}
            <div className="col-lg-3">
              <h5 className="section-title">التصنيفات</h5>
              <ul className="list-unstyled p-0">
                <li>
                  <Link
                    to={"blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                    onClick={() => {
                      toArticles("إضاءة");
                      window.scrollTo(0, 1050);
                    }}
                  >
                    إضاءة
                  </Link>
                </li>
                <li>
                  <Link
                    to={"blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                    onClick={() => {
                      toArticles("بورتريه");
                      window.scrollTo(0, 1050);
                    }}
                  >
                    بورتريه
                  </Link>
                </li>
                <li>
                  <Link
                    to={"blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                    onClick={() => {
                      toArticles("مناظر طبيعية");
                      window.scrollTo(0, 1050);
                    }}
                  >
                    مناظر طبيعية
                  </Link>
                </li>
                <li>
                  <Link
                    to={"blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                    onClick={() => {
                      toArticles("تقنيات");
                      window.scrollTo(0, 1050);
                    }}
                  >
                    تقنيات
                  </Link>
                </li>
                <li>
                  <Link
                    to={"blog"}
                    className="text-muted text-decoration-none d-block mb-2"
                    onClick={() => {
                      toArticles("معدات");
                      window.scrollTo(0, 1050);
                    }}
                  >
                    معدات
                  </Link>
                </li>
              </ul>
            </div>
            {/* <!-- Newsletter --> */}
            <div className="col-lg-4">
              <h5 className="section-title">ابق على اطلاع</h5>
              <p className="text-muted mb-4">
                اشترك للحصول على أحدث المقالات والتحديثات والنصائح الحصرية.
              </p>
              <form className="d-flex flex-column gap-3">
                <input
                  type="email"
                  className="form-control form-control-dark py-3"
                  placeholder="أدخل بريدك الإلكتروني"
                  required
                />
                <button type="submit" className="btn btn-orange w-100">
                  اشترك الآن
                </button>
              </form>
            </div>
            {/* <!-- Social media --> */}
            <div className="d-flex gap-3 flex-wrap justify-content-lg-start">
              <a
                href={youtube}
                className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                target="_blank"
              >
                <i className="fab fa-youtube"></i>
              </a>
              <a
                href={linkedin}
                className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                target="_blank"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a
                href={github}
                className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                target="_blank"
              >
                <i className="fab fa-github"></i>
              </a>
              <a
                href={twitter}
                className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
                target="_blank"
              >
                <i className="fab fa-x-twitter"></i>
              </a>
            </div>
          </div>
        </div>

        {/* <!-- Bottom bar --> */}
        <div className="footer-bottom text-center">
          <div className="container-xl">
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
              <div>
                © 2026 عدسة. صنع بكل{" "}
                <i className="fas fa-heart text-danger"></i> جميع الحقوق محفوظة.
              </div>
              <div className="d-flex gap-4">
                <Link
                  to={"/privacy"}
                  className="text-muted text-decoration-none"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  سياسة الخصوصية
                </Link>
                <Link
                  to={"/terms"}
                  className="text-muted text-decoration-none"
                  onClick={() => window.scrollTo(0, 0)}
                >
                  شروط الخدمة
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
