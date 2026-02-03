import { useOutletContext } from "react-router-dom";
import HeadArticle_articleDetails from "../headArticle_articleDetails/HeadArticle_articleDetails";
import BodyArticle_articleDetails from "../bodyArticle_articleDetails/BodyArticle_articleDetails";
import LatestArticlesSection from "../latestArticlesSection/LatestArticlesSection";

export default function ArticleDetails() {
  const { slugPath, posts } = useOutletContext(); // get slug path if validated from Blog Section and posts from Blog from api

  const detailedPage = posts.filter((post) => post.slug === slugPath); // get the details article of the target slug

  const [
    {
      author,
      category,
      content,
      date,
      excerpt,
      featured,
      id,
      image,
      readTime,
      slug,
      tags,
      title,
    },
  ] = detailedPage; // destructing details article

  const updatedDate = new Date(date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }); // get the date as arabic with the long month as string

  const updatedContent = content.split("##"); // get updated content after split the content to get array has numbers of question and its answer in same index

  const updatedTitle = title.split(":"); // get updated title after split by ":"

  const headerData = {
    image: image,
    category: category,
    updatedTitle: updatedTitle,
    readTime: readTime,
    updatedDate: updatedDate,
    author: author,
  }; // data will pass as props into header article

  const bodyData = {
    updatedContent: updatedContent,
    excerpt: excerpt,
    tags: tags,
    author: author,
  }; // data will pass as props into body article

  const lastArticlesData = {
    latest_Head_Article: "مقالات قد تعجبك", // head article of latest articles
    latest_Paragraph_Article: "استكشف المزيد من المحتوى المميز", // paragraph article of latest articles
    latest_Button_Article: "عرض الكل", // button article of latest articles
  }; // to pass to articles may like you

  return (
    <>
      <section className="detail-page">
        <HeadArticle_articleDetails headerData={headerData} />
        <BodyArticle_articleDetails bodyData={bodyData} />
        <LatestArticlesSection //Articles may like you
          dataPage={lastArticlesData}
          posts={posts}
        />
      </section>
    </>
  );
}
