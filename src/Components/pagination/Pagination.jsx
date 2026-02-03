import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Pagination({
  data: {
    arrayOfNumbers,
    numberOfPages,
    articles_by_page_num,
    active,
    searchTerm,
  },
}) {
  const [activeBtn, setActiveBtn] = useState(0); // btn 1 has class active where it init value where be active when open page by default
  const [pagination_Pages, setPagination_Pages] = useState([]); // get the number of pages in pagination

  useEffect(() => {
    setPagination_Pages(arrayOfNumbers); // make new set array to pagination_pages where the array is array of pages numbers
  }, [numberOfPages]);

  function active_by_click(num) {
    setActiveBtn(num);
  } // function to put active on clicked page where get the num of button to put active class on it

  function forwardBtn() {
    setActiveBtn(activeBtn - 1 >= 0 ? activeBtn - 1 : numberOfPages - 1);
    articles_by_page_num(
      activeBtn - 1 >= 0 ? activeBtn - 1 : numberOfPages - 1,
    );
  }

  function previousBtn() {
    setActiveBtn(activeBtn + 1 < numberOfPages ? activeBtn + 1 : 0);
    articles_by_page_num(activeBtn + 1 < numberOfPages ? activeBtn + 1 : 0);
  }

  return (
    <>
      {
        !searchTerm && (
          <>
            {active === "جميع المقالات" && (
              <div className="mt-5">
                <ul className="pagination justify-content-center">
                  <li className="page-item" onClick={() => forwardBtn()}>
                    <button className="page-link">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </li>
                  {pagination_Pages.map((num, index) => (
                    <li
                      key={index}
                      className={`page-item ${activeBtn === index ? "active" : ""}`}
                      onClick={
                        () => (
                          active_by_click(index), // put active class when click
                          articles_by_page_num(index)
                        ) // get number of button when click on it to get specific articles
                      }
                    >
                      <Link className="page-link" to={""}>
                        {num}
                      </Link>
                    </li>
                  ))}

                  <li className="page-item" onClick={() => previousBtn()}>
                    <button className="page-link">
                      <i className="fas fa-chevron-left"></i>
                    </button>
                  </li>
                </ul>
                <p className="text-center text-muted mt-2">
                  صفحة {activeBtn + 1} من{" "}
                  {arrayOfNumbers[arrayOfNumbers.length - 1]}
                </p>
              </div>
            )}
          </>
        ) //if search term has value doesn't get the pagination, if has value work as ordanary
      }
    </>
  );
}
