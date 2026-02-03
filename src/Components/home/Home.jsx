// this is a home page
import data from "/posts";
import Hero from "../hero/Hero";
import Subscribe from "../subscribe/Subscribe";
import ChosenArticlesSection from "../chosenArticlesSection/ChosenArticlesSection";
import LatestArticlesSection from "../latestArticlesSection/LatestArticlesSection";
import CategoriesSection from "../categoriesSection/CategoriesSection";

export default function Home() {
  const { siteInfo, posts, categories } = data; // the data

  /***************************** Start Hero Section *********************************/
  const heroData = {
    welcomeSpan: `مرحباً بك في ${siteInfo.name}`, // name from api
    firstPart: "اكتشف",
    specialWord: "فن",
    secondPart: siteInfo.tagline, // tagline from api
    paragraphHead: siteInfo.description, // description from api
    exploreButton: " استكشف المقالات ←",
    info: "اعرف المزيد",
    cardIcons: [
      "fas fa-newspaper",
      "fas fa-users",
      "fas fa-folder-open",
      "fas fa-pen-nib",
    ],
    cardNumber: ["50+", "110ألف+", "4", "6"],
    cardCategories: ["مقالة", "قارئ", "تصنيفات", "كاتب"],
  };

  /***************************** End Hero Section *********************************/

  /***************************** Start Latest Articles Section *********************************/
  const lastArticlesData = {
    latest_Head_Article: "أحدث المقالات", // head article of latest articles
    latest_Paragraph_Article: "محتوى جديد طازج من المطبعة", // paragraph article of latest articles
    latest_Button_Article: "عرض جميع المقالات", // button article of latest articles
  };
  /***************************** End Latest Articles Section *********************************/

  /***************************** Start Categories Section *********************************/
  const categoriesData = {
    cateIcon: "التصنيفات", // head icon article of categories articles
    categories_Head_Article: "استكشف حسب الموضوع", // head article of categories articles
    categories_Paragraph_Article: "اعثر على محتوى مصمم حسب اهتماماتك", // paragraph article of categories articles
    cate_card_icons: [
      "fa-camera-retro",
      "fa-mountain",
      "fa-user",
      "fa-lightbulb",
      "fa-cog",
    ], // Icons of categories cards
  };
  /***************************** End Categories Section *********************************/

  return (
    <main>
      <Hero
        dataPage={heroData} // object of data
      />

      <ChosenArticlesSection
        posts={posts} // posts from api
      />

      <CategoriesSection
        dataPage={categoriesData} // object of data
        categories={categories} // from api
      />

      <LatestArticlesSection
        dataPage={lastArticlesData} // object of data
        posts={posts} // posts from api
      />

      <Subscribe
        posts={posts} // posts from api
      />
    </main>
  );
}
