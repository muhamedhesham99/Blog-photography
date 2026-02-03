import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

export default function Filter_Search_Bar({
  categories,
  active,
  functions: { gridViewButton, listViewButton, activeBtn },
}) {
  /***************************** Start filter Section *********************************/
  const [gridActive, setGridActive] = useState("active"); // grid active
  const [listActive, setListActive] = useState(""); // list active
  const { activeFooter } = useOutletContext(); // get the context object where put in the layout component

  function gridActiveClass() {
    setGridActive("active");
    setListActive("");
  } // put active when click on button

  function listActiveClass() {
    setListActive("active");
    setGridActive("");
  } // put active when click on button

  useEffect(() => {
    const button = document.querySelector(`[data-category='${activeFooter}']`); //pass the activeFooter value where get from the button in the footer
    button.click(); // click on the button without the user clicked on button
  }); // get button when mounting this component and clicked on it without the user clicked
  /***************************** End filter Section *********************************/

  /***************************** Start Search Section *********************************/
  const { searchTerm, setSearchTerm } = useOutletContext(); // search term of input
  /***************************** End Search Section *********************************/

  return (
    <>
      <div className="top-bar">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
            {/* <!-- Filters --> */}
            <ul className="nav nav-pills flex-nowrap overflow-auto">
              <li className="nav-item">
                <button
                  className={`nav-link  ${active === "جميع المقالات" ? "active" : ""}`}
                  data-category="جميع المقالات"
                  onClick={() => activeBtn()} // get active button by default where not passing thing, then the function has default value "جميع المقالات"
                >
                  جميع المقالات
                </button>
              </li>

              {categories.map((category, index) => (
                <li key={index} className="nav-item">
                  <button
                    className={`nav-link ${active === category.name ? "active" : ""} `}
                    data-category={category.name}
                    onClick={() => {
                      activeBtn(category.name);
                      setSearchTerm(""); // put search term "" when click on categories buttons to reset search and get posts by categories
                    }} // get active button by pass data-category of button
                  >
                    {category.name}
                  </button>
                </li>
              ))}
            </ul>

            {/* <!-- Search + View Toggle --> */}
            <div className="d-flex align-items-center gap-3">
              <form
                className="search-form d-flex"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <input
                  className="form-control"
                  type="search"
                  placeholder="ابحث فى جميع المقالات..."
                  aria-label="Search"
                  value={searchTerm} // put last value of search after updating
                  onChange={(e) => {
                    setSearchTerm(e.target.value); // update on the last value of search
                  }}
                />
                <button className="btn me-1">
                  <i className="fas fa-search"></i>
                </button>
              </form>

              <div className="btn-group view-toggle" role="group">
                <button
                  type="button"
                  className={`btn ${gridActive} rounded-0 rounded-end-3`}
                  data-view="grid"
                  onClick={() => {
                    gridViewButton();
                    gridActiveClass();
                  }} // grid view button
                >
                  <i className="fas fa-th-large"></i>
                </button>
                <button
                  type="button"
                  className={`btn ${listActive} rounded-0 rounded-start-3`}
                  data-view="list"
                  onClick={() => {
                    listViewButton();
                    listActiveClass();
                  }} // list view button
                >
                  <i className="fas fa-list"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
