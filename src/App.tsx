import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import WayHomeBanner from "./components/WayHomeBanner";
import BestPlacesCarousel from "./components/BestPlacesCarousel";
import DifferenceSection from "./components/DifferenceSection";
import InteractiveMap from "./components/InteractiveMap";
import BlogCarousel from "./components/BlogCarousel";
import Testimonials from "./components/Testimonials";
import ContactBanner from "./components/ContactBanner";
import WhereWeBuildDirectory from "./components/WhereWeBuildDirectory";
import Footer from "./components/Footer";
import WhereWeBuildDrawer from "./components/WhereWeBuildDrawer";
import MenuDrawer from "./components/MenuDrawer";
import AiAgentDrawer from "./components/AiAgentDrawer";

type DrawerType = "where" | "menu" | "ai" | null;

export default function App() {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [activeDrawer, setActiveDrawer] = useState<DrawerType>(null);

  const isAiOpen = activeDrawer === "ai";
  const isOverlayDrawer = activeDrawer === "where" || activeDrawer === "menu";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 120);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOverlayDrawer ? "hidden" : "";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveDrawer(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOverlayDrawer]);

  return (
    <>
      <div className={`app-layout ${isAiOpen ? "is-ai-open" : ""}`}>
        <div className="page-shell">
          <Header
            isScrolled={isScrolled}
            isAiOpen={isAiOpen}
            onOpenWhereWeBuild={() => setActiveDrawer("where")}
            onOpenMenu={() => setActiveDrawer("menu")}
            onOpenAiAgent={() => setActiveDrawer((prev) => (prev === "ai" ? null : "ai"))}
          />

          <main id="top">
            <Hero />
            <WayHomeBanner />
            <BestPlacesCarousel onOpenWhereWeBuild={() => setActiveDrawer("where")} />
            <DifferenceSection />
            <InteractiveMap onOpenWhereWeBuild={() => setActiveDrawer("where")} />
            <BlogCarousel />
            <Testimonials />
            <ContactBanner />
            <WhereWeBuildDirectory />
          </main>

          <Footer />
        </div>

        <AiAgentDrawer
          isOpen={isAiOpen}
          onClose={() => setActiveDrawer(null)}
        />
      </div>

      {activeDrawer && (
        <div
          className={`drawer-backdrop ${isAiOpen ? "drawer-backdrop--mobile-only" : ""}`}
          onClick={() => setActiveDrawer(null)}
        />
      )}

      <WhereWeBuildDrawer
        isOpen={activeDrawer === "where"}
        onClose={() => setActiveDrawer(null)}
      />
      <MenuDrawer
        isOpen={activeDrawer === "menu"}
        onClose={() => setActiveDrawer(null)}
      />
    </>
  );
}
