import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Nav } from "@/components/site/Nav";
import { About } from "@/components/site/About";
import { Projects } from "@/components/site/Projects";
import { Journey } from "@/components/site/Journey";
import { ContactPage } from "@/components/site/ContactPage";
import { CustomCursor } from "@/components/site/CustomCursor";
import { siteConfig } from "@/data/waleed";
import Home from "@/pages/Home";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <CustomCursor />
    <Nav />
    <main className="relative min-h-screen overflow-x-clip">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/about"
          element={
            <div className="pt-16">
              <About />
              <Journey />
            </div>
          }
        />
        <Route
          path="/portfolio"
          element={
            <div className="pt-16">
              <Projects />
            </div>
          }
        />
        <Route
          path="/contact"
          element={
            <div className="pt-16">
              <ContactPage />
            </div>
          }
        />
        <Route
          path="*"
          element={
            <div className="px-5 py-48 text-center">
              <h1 className="display text-5xl">Page not found</h1>
              <Link to="/" className="mt-6 inline-block underline">
                Go home
              </Link>
            </div>
          }
        />
      </Routes>
    </main>
    <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:px-8">
      <p>
        © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.role}
      </p>
      <p className="mono-label">{siteConfig.location}</p>
    </footer>
  </BrowserRouter>
);

export default App;
