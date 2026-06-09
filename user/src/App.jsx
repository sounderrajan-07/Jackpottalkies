import React, { useEffect, useState } from "react";
import Home from "./component/Home";
import About from "./component/About";
import Productions from "./component/Productions";
import Gallery from "./component/Gallery";
import Services from "./component/Services";
import Team from "./component/Team";
import Contact from "./component/Contact";
import PrivacyPolicy from "./component/PrivacyPolicy";
import TermsConditions from "./component/TermsConditions";
function App() {
  const [page, setPage] = useState(() => {
    if (typeof window === "undefined") return "home";
    return window.location.hash.replace("#", "") || "home";
  });

  useEffect(() => {
    const handleHashChange = () => {
      setPage(window.location.hash.replace("#", "") || "home");
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  if (page === "about") return <About />;
  if (page === "productions") return <Productions />;
  if (page === "gallery") return <Gallery />;
  if (page === "services") return <Services />;
  if (page === "team") return <Team />;
  if (page === "contact") return <Contact />;
  if (page === "privacy") return <PrivacyPolicy />;
  if (page === "terms") return <TermsConditions />;
  return <Home />;
}

export default App;
