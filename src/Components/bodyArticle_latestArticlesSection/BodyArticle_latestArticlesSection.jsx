import ArticleOfOneCard_latestArticleSection from "../articleOfOneCard_latestArticleSection/ArticleOfOneCard_latestArticleSection";

export default function BodyArticle_latestArticlesSection({ posts }) {
  const startNumber = Math.floor(Math.random() * (posts.length - 6)); // start number will put in slice to return a random articles in view
  const endNumber = startNumber + 3; // end number will put in slice to return a random articles in view

  return (
    <>
      <div className="row g-4">
        {/* <!-- Articles --> */}
        {
          posts
            .filter((post) => !post.featured)
            .slice(startNumber, endNumber) // start number posts array length - 6, due to the api has 3 posts features has value true, and i want the feature has value false where data from api posts array length = 29
            .map((filteredItem) => (
              <ArticleOfOneCard_latestArticleSection
                key={filteredItem.id}
                filteredItem={filteredItem}
              />
            )) //make filter to return featured posts has false and slice 3 posts only to view
        }
      </div>
    </>
  );
}
