
import React, { Suspense, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { ChevronUp } from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";

const UserLayout: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen w-full max-w-full flex flex-col overflow-x-hidden scroll-smooth bg-background">
      <Header />

      <main className="flex-1 w-full max-w-full overflow-x-hidden pt-0">
        <Suspense
          fallback={
            <div className="flex items-center justify-center min-h-[50vh] text-base">
              Loading...
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>

      <Footer />

      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-blue-800 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        >
          <ChevronUp size={28} strokeWidth={2} />
        </button>
      )}
    </div>
  );
};

export default UserLayout;
