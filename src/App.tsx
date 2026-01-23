import { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Team } from "./components/Team";
import { Footer } from "./components/Footer";

const getRouteFromHash = () => {
  if (typeof window === "undefined") {
    return "home";
  }

  const hash = window.location.hash.replace(/^#\/?/, "");
  return hash || "home";
};

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  const pages: Record<string, JSX.Element> = {
    home: (
      <>
        <Hero />
        <About />
      </>
    ),
    fonctionnement: (
      <>
        <Services />
        <Team />
      </>
    )
  };

  const currentPage = pages[route] ?? pages.home;

  return (
    <div className="min-h-screen">
      <Header />
      <main>{currentPage}</main>
      <Footer />
    </div>
  );
}
