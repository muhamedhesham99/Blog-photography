import React from "react";
import { Link } from "react-router-dom";

export default function HeadPrivacyAndService({ dataPage }) {
  const { namePage, icon, firstPart, paragraphHead } = dataPage;

  return (
    <>
      <section id="hero-section" className="hero mt-5 hero-privacy-service">
        <div className="blob blob-orange"></div>
        <div className="blob blob-yellow"></div>

        <div className="container text-center position-relative z-2">
          {/* <!-- Welcome badge --> */}
          <div className="breadcrumb-custom d-inline-flex align-items-center gap-2 text-white position-static">
            <Link
              className="text-white text-decoration-none"
              to={"/home"}
              data-discover="true"
            >
              <i className="fa-solid fa-home ms-2"></i>
              الرئيسية
            </Link>
            <i className="fa-solid fa-angle-left"></i>
            <Link
              className="text-white text-decoration-none active-text"
              data-discover="true"
            >
              {namePage}
            </Link>
          </div>
          <div className="d-flex justify-content-center">
            <i className={`${icon} section-icon ms-2 fs-5 p-4`}></i>
          </div>

          {/* <!-- Main headline --> */}
          <h1 className="main-title">{firstPart}</h1>

          {/* <!-- Subtitle --> */}
          <p className="subtitle fs-6">{paragraphHead}</p>
        </div>
      </section>
    </>
  );
}
