import React, { useState } from "react";
import data from "/posts";
import Hero from "../hero/Hero";
import Filter_Search_Bar from "../filter_search_Bar/Filter_Search_Bar";
import Pagination from "../pagination/Pagination";
import HeadArticle_allOfArticlesSection from "../headArticle_allOfArticlesSection/HeadArticle_allOfArticlesSection";
import BodyArticle_allOfArticlesSection from "../bodyArticle_allOfArticlesSection/BodyArticle_allOfArticlesSection";
import { Outlet, useOutletContext, useParams } from "react-router-dom";
import NotFound from "../notFound/NotFound";

export default function Blog() {
  /***************************** Start Hero Section *********************************/
  // the data i put static due to the api don't return hero of blog content, so i don't import data file
  const heroData = {
    welcomeSpan: "مدونتنا",
    firstPart: "استكشف",
    specialWord: "مقالاتنا",
    secondPart: false,
    paragraphHead: "اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث",
    exploreButton: false, // any false value will make if-statement in Hero component
    info: false,
    cardIcons: false,
    cardNumber: false,
    cardCategories: false,
  };
  /***************************** End Hero Section *********************************/

  /***************************** Start Filter and search Bar Section *********************************/
  const { categories, posts } = data; // get data
  const [view, setView] = useState("grid"); // view of cards
  const [active, setActive] = useState("جميع المقالات"); // make "جميع المقالات" is default active when reload
  const { activeFooter, setActiveFooter } = useOutletContext(); // get the context object where put in the layout component

  function gridViewButton() {
    setView("grid");
  } // function that put grid view

  function listViewButton() {
    setView("list");
  } // function that put list view

  function activeBtn(data_category = "جميع المقالات") {
    setActive(data_category);
    setActiveFooter(data_category); // put the active footer in activeBtn where put 'activeBtn' on the categories button to get the value of button,
    //  so tha activeFooter will be the same value and when i select the link on the footer, go to the specific category and clicked on it by the window.click() without the user clicked
  } // put active button by pass data-category or not pass any thing, then "جميع المقالات" button will be active by default when click on it

  /***************************** End Filter and search Bar Section *********************************/

  /***************************** Start Body Article3 Section *********************************/
  const [articls_of_specific_page, setArticls_of_specific_page] = useState(0); // current page of the body

  function articles_by_page_num(num) {
    setArticls_of_specific_page(num);
  } // function that use in pagination where if click on num of page, set the value of current page and pass into bodyArticleFilteration
  /***************************** End Body Article3 Section *********************************/

  /***************************** Start Pagination Section *********************************/
  const numberOfPages = Math.ceil(posts.length / 6); // divided into 6 due to I want 6 posts in each page of pagination where make ceil method of math to return integer number

  let arrayOfNumbers = []; // empty array to push into the numbers of pages
  for (let i = 0; i < numberOfPages; i++) {
    arrayOfNumbers.push(i + 1);
  } // for loop to create array of numbers of pages to loop on it

  /***************************** End Pagination Section *********************************/

  /***************************** Start Search Section *********************************/
  const { searchTerm } = useOutletContext(); // get the search term
  const filtredPostsByTitle = posts.filter((post) =>
    post.title.includes(searchTerm),
  ); // get the posts where filtered by search
  /***************************** End Search Section *********************************/

  /***************************** Start Details Page Section *********************************/
  const { slug } = useParams(); // (is the slug where put in path in endPoint) use "useParams" to get the object in slug where located in the end point of path
  const slugValidate = posts.filter((post) => post.slug === slug).join(); // (compare the slug where get from path with the slug from api) filter the validated slug which return from URL to the slug in api data and make join of array,
  // so if the array return empty,then the return value is false, the NotFound parge will return
  const { goToArticles } = useOutletContext(); // get goToArticles function from layout to put into layout of children of blog


  /***************************** End Details Page Section *********************************/

  return (
    <main>
      {!slug ? ( //if the slug not has value return Blog page, where if  has value will go to next condition if slug is validate or not
        <>
          <Hero
            dataPage={heroData} // object of data
          />
          <section className="filtered-section">
            <Filter_Search_Bar
              categories={categories}
              active={active}
              functions={{ gridViewButton, listViewButton, activeBtn }}
            />

            <div className="container py-5">
              <HeadArticle_allOfArticlesSection
                posts={posts}
                active={active}
                search={{ filtredPostsByTitle, searchTerm }}
              />
              <div id="articles-container" className={`row g-4 view-${view}`}>
                {/* <!-- Grid Cards by default --> */}
                <BodyArticle_allOfArticlesSection
                  posts={posts}
                  view={view}
                  currentPage={articls_of_specific_page}
                  numberOfPages={numberOfPages}
                  active={active}
                  search={{ filtredPostsByTitle, searchTerm }}
                />
              </div>

              <Pagination
                data={{
                  arrayOfNumbers,
                  numberOfPages,
                  articles_by_page_num,
                  active,
                  searchTerm,
                }}
              />
            </div>
          </section>
        </>
      ) : slugValidate ? ( // if slugValidate has value will return Outlet, where if not then will return NotFound page
        <Outlet // outlet of Deatils page, if the slug has value and the slug has validated path
          context={{ slugPath: slug, posts, goToArticles }} // put the slug in context object to use "useOutletContext" in ArticleDetails and put posts where get from api
        />
      ) : (
        <NotFound /> // if the slug path isn't validated, return not found page
      )}
    </main>
  );
}
