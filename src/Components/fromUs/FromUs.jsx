import React from "react";
import Hero from "../hero/Hero";
import CategoriesSection from "../categoriesSection/CategoriesSection";
import HeadArticle_categoriesSection from "../headArticle_categoriesSection/HeadArticle_categoriesSection";
import AuthorCard from "../authorCard/authorCard";
import data from "../../../posts";
import { Link } from "react-router-dom";
export default function FromUs() {
  /***************************** Start Hero Section *********************************/
  const heroData = {
    welcomeSpan: `من نحن`,
    firstPart: "مهمتنا هي",
    specialWord: "الإعلام والإلهام",
    secondPart: "",
    paragraphHead:
      "مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.",
    exploreButton: " استكشف المقالات ←",
    info: null,
    cardIcons: [
      "fas fa-newspaper",
      "fas fa-users",
      "fas fa-folder-open",
      "fas fa-pen-nib",
    ],
    cardNumber: ["+500", "+2مليون", "+15", "+50"],
    cardCategories: ["مقالة منشورة", "قارئ شهرياً", "تصنيف", "كاتب خبير"],
  }; //data of hero section of FromUs

  /***************************** End Hero Section *********************************/

  /***************************** Start Categories Section *********************************/
  const categoriesData = {
    cateIcon: "", // head icon article of categories articles
    categories_Head_Article: "قيمنا", // head article of categories articles
    categories_Paragraph_Article: "المبادئ التي توجه كل ما نقوم بإنشائه", // paragraph article of categories articles
    cate_card_icons: [
      " fa-bullseye",
      "fa-bolt",
      "fa-handshake",
      "fa-arrows-rotate",
    ], // Icons of categories cards
  };

  const categories = [
    { name: "الجودة أولاً", count: "محتوى مدروس ومكتوب بخبرة " },
    { name: "تركيز عملي", count: "أمثلة واقعية يمكنك تطبيقها اليوم" },
    { name: "المجتمع", count: "تعلم مع آلاف المصورين" },
    { name: "دائماً محدث", count: "أحدث الاتجاهات وأفضل الممارسات" },
  ]; // put in categories cards
  /***************************** End Categories Section *********************************/

  /***************************** Start head know books Section *********************************/
  const headKnowBook = {
    cateIcon: "فريقنا", // head icon article of categories articles
    categories_Head_Article: "تعرف على كتابنا", // head article of categories articles
    categories_Paragraph_Article:
      "فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.", // paragraph article of categories articles
    cate_card_icons: [
      " fa-bullseye",
      "fa-bolt",
      "fa-handshake",
      "fa-arrows-rotate",
    ], // Icons of categories cards
  };

  /***************************** End head know books Section*********************************/

  return (
    <>
      <Hero dataPage={heroData} />
      <CategoriesSection dataPage={categoriesData} categories={categories} />
      <section className="categories bg-black">
        <div className="container categories-grid">
          <HeadArticle_categoriesSection dataPage={headKnowBook} />
          <div className="row g-4 justify-content-center">
            {data.posts.map((post) => (
              <AuthorCard key={post.id} author={post.author} />
            ))}
          </div>
        </div>
      </section>
      <div className="haveQuestions text-center">
        <h2 className="text-white fw-bold fs-2 mb-4">
          لديك أسئلة؟ دعنا نتحدث!
        </h2>
        <p>
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو
          تريد فقط إلقاء التحية، لا تتردد في التواصل.
        </p>
        <div className="row buttonsQuestions justify-content-center align-items-center gap-4">
          <a
            href="mailto:hello@adasah.com"
            className="col-9 col-lg-3 col-md-6 text-white text-decoration-none"
          >
            <i className="fa-regular fa-envelope fs-5 ms-2"></i>
            <span>تواصل معنا</span>
          </a>
          <Link
            to={"/blog"}
            className="col-9 col-lg-3 col-md-6 text-white text-decoration-none"
            onClick={() => window.scrollTo(0, 1050)}
          >
            <span>تصفح المقالات</span>
          </Link>
        </div>
      </div>
    </>
  );
}
