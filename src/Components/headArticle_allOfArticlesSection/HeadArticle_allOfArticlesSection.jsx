export default function HeadArticle_allOfArticlesSection({
  posts,
  active,
  search,
}) {
  const allCate = posts.length;
  const lightCate = posts.filter((post) => post.category === "إضاءة").length;
  const portraitCate = posts.filter(
    (post) => post.category === "بورتريه",
  ).length;
  const naturalCate = posts.filter(
    (post) => post.category === "مناظر طبيعية",
  ).length;
  const technoCate = posts.filter((post) => post.category === "تقنيات").length;
  const equipCate = posts.filter((post) => post.category === "معدات").length;

  /***************************** Start Search Section *********************************/
  const { filtredPostsByTitle, searchTerm } = search; // get the search term and filtered posts by title
  /***************************** End Search Section *********************************/

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h2 className="fs-3 fw-bold">عرض جميع المقالات</h2>
        {
          searchTerm ? (
            <span>{filtredPostsByTitle.length} مقالة</span>
          ) : (
            <>
              {active === "جميع المقالات" && <span>{allCate} مقالة</span>}
              {active === "إضاءة" && <span>{lightCate} مقالة</span>}
              {active === "بورتريه" && <span>{portraitCate} مقالة</span>}
              {active === "مناظر طبيعية" && <span>{naturalCate} مقالة</span>}
              {active === "تقنيات" && <span>{technoCate} مقالة</span>}
              {active === "معدات" && <span>{equipCate} مقالة</span>}
            </>
          ) //if search term has value get the length of filtered posts, if not get as ordanary
        }
      </div>
    </>
  );
}
