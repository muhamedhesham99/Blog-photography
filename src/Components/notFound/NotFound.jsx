import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "404 - الصفحة غير موجودة | عدسة"; // when mounting

    return () => {
      document.title = "عدسة - عالم التصوير"; // when Unmounting
    };
  }, []); // this for SEO to know this page is not found

  return (
    <>
      <div className="big-container">
        <div className="dots dot1"></div>
        <div className="dots dot2"></div>
        <div className="dots dot3"></div>

        <div className="error-container">
          <div className="error-number">404</div>

          <div className="sad-icon">☹️</div>

          <h1>عفواً! الصفحة غير موجودة</h1>

          <p>
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها أو حذفها.
            <br />
            جرب البحث مرة أخرى أو العودة إلى المسار الصحيح.
          </p>

          <div className="mt-4">
            <Link to={"/home"} className="btn btn-custom">
              الذهاب للرئيسية <i className="fas fa-home ms-2"></i>
            </Link>
            <Link to={"/blog"} className="btn btn-outline">
              تصفح المقالات <i className="fas fa-arrow-left ms-2"></i>
            </Link>
          </div>

          <div className="footer-links">
            <Link to={"/"}>الخصوصية</Link> • <Link to={"/fromUs"}>من نحن</Link>{" "}
            •<Link to={"/blog"}>المدونة</Link>
          </div>
        </div>
      </div>
    </>
  );
}
