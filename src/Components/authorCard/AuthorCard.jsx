import React from "react";
import { Link } from "react-router-dom";

export default function AuthorCard({ author }) {

  return (
    <div className="col-lg-4  col-sm-6">
      <div className="category-card cardHover d-block text-decoration-none">
        <div className="icon-circle shadow-none position-relative">
          <img
            className="authorCard"
            src={`${author.avatar}`}
          />
          <i
            className="fa-solid fa-circle-check fs-5"
            style={{
              color: "#ff6900",
              position: "absolute",
              bottom: "0",
              right: "0",
            }}
          ></i>
        </div>
        <h3 className="category-title">{author.name}</h3>
        <p className="category-count">{author.role}</p>

        <div className="d-flex gap-3 justify-content-center">
          <a
            href="https://twitter.com/adasah"
            className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
            target="_blank"
          >
            <i className="fab fa-x-twitter"></i>
          </a>

          <a
            href="https://github.com/adasah"
            className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
            target="_blank"
          >
            <i className="fab fa-github"></i>
          </a>

          <a
            href="https://linkedin.com/company/adasah"
            className="social-icon d-flex align-items-center justify-content-center text-decoration-none"
            target="_blank"
          >
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>
    </div>
  );
}
