import { lazy } from "react";
import { Link, useRoutes } from "react-router-dom";
import MainPage from "../pages/MainPage";

const AboutPage = lazy(() => import("../pages/AboutPage"));
const ExperiencePage = lazy(() => import("../pages/ExpPage"));
const ContactPage = lazy(() => import("../pages/ContactPage"));

function NotFound() {
  return (
    <main className="container">
      <h1>Page not found</h1>
      <p>The address may have changed.</p>
      <Link to="/">Back to home</Link>
    </main>
  );
}

export default function Router() {
  return useRoutes([
    { path: "/", element: <MainPage /> },
    { path: "/about", element: <AboutPage /> },
    { path: "/experience", element: <ExperiencePage /> },
    { path: "/contact", element: <ContactPage /> },
    { path: "*", element: <NotFound /> },
  ]);
}
