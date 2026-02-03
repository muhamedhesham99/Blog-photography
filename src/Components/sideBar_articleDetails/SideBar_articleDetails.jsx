import React from "react";

export default function SideBar_articleDetails({ updatedContent }) {
  return (
    <div className="toc-sidebar sticky-top" style={{ top: "80px" }}>
      <h5 className="toc-title">
        <i className="fas fa-list-ul section-icon float-end ms-2 fs-6"></i>
        محتويات المقال
      </h5>

      <ul className="toc-list p-0 pe-3 mt-4">
        {updatedContent.slice(1).map((ques, index) => (
          <li
            key={index}
            className="d-flex justify-content-start align-items-center"
          >
            <span className="numbers d-inline-block d-flex justify-content-center align-items-center ms-2">
              {index + 1}
            </span>
            <a href={`#section-${index + 1}`}>{ques.split("\n\n")[0]}</a>
          </li>
        ))}
      </ul>

      <hr className="bg-secondary my-4" />
      <div className="newsletter-small d-flex flex-column justify-content-center align-items-center p-4">
        <i className="fa-solid fa-envelope section-icon fs-6 mb-3"></i>

        <h5 className="mb-3 text-white">لا تفوّت جديدنا</h5>
        <p className="text-muted small mb-3">اشترك للحصول على أحدث المقالات</p>
        <button className="btn btn-orange w-100 text-white fw-bolder fs-5 p-0 py-2">
          تصفح المزيد
        </button>
      </div>
    </div>
  );
}
