import logoImg from "../../assets/logo-GdqARQRt.png";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark navbar-custom fixed-top shadow-sm">
        <div className="container-fluid px-3 px-lg-4">
          {/* <!-- Brand --> */}
          <Link
            className="navbar-brand d-flex align-items-center gap-2"
            to={"/home"}
          >
            <div className=" w-12 h-12">
              <img
                className="w-100 h-100 object-fit-cover"
                src={logoImg}
                alt="Photography Logo"
              />
            </div>
            <div className="d-flex flex-column">
              <span className="text-xl font-bold bg-linear-to-r from-white to-neutral-300 bg-clip-text">
                عدسة
              </span>
              <span className="brand-text">عالم التصوير الفوتوغرافي</span>
            </div>
          </Link>

          {/* <!-- Toggler --> */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNav"
            aria-controls="mainNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* <!-- Collapsible content --> */}
          <div className="collapse navbar-collapse" id="mainNav">
            {/* <!-- Center nav items --> */}
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-1 gap-lg-4">
              <li className="nav-item">
                <NavLink className="nav-link" to={"/home"}>
                  الرئيسية
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/blog"}>
                  المدونة
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/fromUs"}>
                  من نحن
                </NavLink>
              </li>
            </ul>

            {/* <!-- Right side --> */}
            <div className="d-flex align-items-center gap-3">
              <Link
                to={"blog"}
                className="btn search-icon-btn btn-link p-2"
                type="button"
                onClick={() => window.scrollTo(0, 1160)}
              >
                <i className="fa-solid fa-magnifying-glass fa-lg"></i>
              </Link>

              <Link to={"/blog"} className="btn btn-brand">
                ابدأ القراءة
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
