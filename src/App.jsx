import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/layout/Layout";
import Home from "./Components/home/Home";
import Blog from "./Components/blog/Blog";
import NotFound from "./Components/notFound/NotFound";
import ArticleDetails from "./Components/articleDetails/ArticleDetails";
import FromUs from "./Components/fromUs/FromUs";
import Privacy from "./Components/privacy/Privacy";
import ServicesPage from "./Components/servicesPage/ServicesPage";

const Routes = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: "home", element: <Home /> },
      {
        path: "blog",
        element: <Blog />,
        children: [
          {
            path: ":slug",
            element: <ArticleDetails />,
          },
        ],
      },
      { path: "fromUs", element: <FromUs /> },
      { path: "privacy", element: <Privacy /> },
      { path: "terms", element: <ServicesPage /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={Routes} />
    </>
  );
}

export default App;
