import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";

export default function Layout() {
  /***************************** Start Search Section *********************************/
  const [searchTerm, setSearchTerm] = useState(""); // search term of input
  /***************************** End Search Section *********************************/

  /***************************** Start Footer Section *********************************/
  const [activeFooter, setActiveFooter] = useState("جميع المقالات"); // make "جميع المقالات" is default active when reload
  // where i use it in activeBtn() in blog line 43 to update its value by pass 'activeFooter' and 'setActiveFooter' to context Outlet

  function goToArticles(category) {
    setActiveFooter(category);
    window.scrollTo(0, 1160);
  } // go to specific articles where pass to footer as props to get the value of button clicked

  /***************************** End Footer Section *********************************/

  return (
    <>
      <Navbar />
      <Outlet
        context={{
          searchTerm,
          setSearchTerm,
          activeFooter,
          setActiveFooter,
          goToArticles,
        }} //put context where if i want in this object in any component, i can use it
        // searchTerm use in 1) Blog , 2) Filter_Search_Bar, 3) HeadArticle_allOfArticlesSection, 4) BodyArticle_allOfArticlesSection, 5) Pagination
        // setSearchTerm use in Filter_Search_Bar
        // activeFooter use in 1) Blog , 2) Filter_Search_Bar
        // setActiveFooter use in Blog
        // goToArticles use in HeadArticle_articleDetails where passing throw blog Outlet
      />
      <Footer toArticles={goToArticles} />
    </>
  );
}
