
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Flag ,Newspaper,Phone,GraduationCap,ArrowUpRight } from "lucide-react";

import { getCarousel } from "@/services/carouselApi";
import { API_BASE_URL } from "@/config/constants";

const HeroSection: React.FC = () => {
  const [slides, setSlides] = useState<string[]>([]);
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState<number | null>(null);

  const currentRef = useRef(0);
  const clearPrevTimerRef = useRef<number | null>(null);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // CHANGE SLIDE
  const goTo = useCallback(
    (nextIndex: number) => {
      if (slides.length === 0) return;

      const safeNext =
        ((nextIndex % slides.length) + slides.length) %
        slides.length;

      setPrevious(currentRef.current);
      setCurrent(safeNext);
      currentRef.current = safeNext;

      if (clearPrevTimerRef.current !== null) {
        window.clearTimeout(clearPrevTimerRef.current);
      }

      clearPrevTimerRef.current = window.setTimeout(() => {
        setPrevious(null);
        clearPrevTimerRef.current = null;
      }, 1100);

      // Preload next image
      const nextToPreload = (safeNext + 1) % slides.length;
      const img = new Image();

      img.decoding = "async";
      img.src = slides[nextToPreload];
    },
    [slides]
  );

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // AUTO SLIDE
  useEffect(() => {
    if (slides.length === 0) return;

    const timer = window.setInterval(() => {
      goTo(currentRef.current + 1);
    }, 5000);

    return () => {
      window.clearInterval(timer);

      if (clearPrevTimerRef.current !== null) {
        window.clearTimeout(clearPrevTimerRef.current);
      }
    };
  }, [goTo, slides.length]);

  // TOUCH EVENTS
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      goTo(currentRef.current + 1);
    }

    if (touchEndX.current - touchStartX.current > 50) {
      goTo(currentRef.current - 1);
    }
  };

  // LOAD CAROUSEL IMAGES
  useEffect(() => {
    const loadCarousel = async () => {
      try {
        const res = await getCarousel();

        const images = res.data.map(
          (item: any) =>
            `${API_BASE_URL}/files/${encodeURIComponent(
              item.carousel_image
            )}`
        );

        setSlides(images);
        setCurrent(0);
        currentRef.current = 0;
      } catch (err) {
        console.error("Carousel Loading Error:", err);
      }
    };

    loadCarousel();
  }, []);

  return (
    <>


{/* SCHOOL QUICK LINKS */}
<div className="w-full bg-white py-6">

<section className="bg-[#1D4785] px-3 py-5 sm:px-5 sm:py-7 mt-2 mb-4">

  <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">

    {[
      {
        title: "CONTACT",
        description: "Get in touch with us",
        icon: Phone,
        link: "/contact",
      },
      {
        title: "ADMISSIONS",
        description: "Explore our courses",
        icon: GraduationCap,
        link: "/admissions",
      },
      {
        title: "SCHOOL NEWS",
        description: "Latest news and updates",
        icon: Newspaper,
        link: "/news",
      },
      {
        title: "APPLY NOW",
        description: "Start your application",
        icon: Play,
        link: "/admissions/application-form",
      },
    ].map((item) => {
      const Icon = item.icon;

      return (
        <a
          href={item.link}
          key={item.title}
          className="group relative flex min-w-0 items-center gap-2 rounded-xl border border-[#00A0E3]/25 bg-gradient-to-br from-[#203854]/80 to-[#091626]/80 px-2 py-3 shadow-md backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#00A0E3]/70 hover:shadow-[0_5px_20px_rgba(0,160,227,0.15)] sm:gap-3 sm:px-3 sm:py-4"
        >

          {/* CIRCULAR ICON DESIGN - UNCHANGED */}
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center sm:h-16 sm:w-16">

            {/* OUTER BLUE CIRCLE */}
            <div className="absolute inset-0 rounded-full border border-[#00A0E3]/80 transition-transform duration-500 group-hover:rotate-45" />

            {/* INNER CIRCLE */}
            <div className="absolute inset-[5px] rounded-full border border-[#00A0E3]/50 bg-gradient-to-b from-[#1D4785] to-[#091626] transition-colors duration-300 group-hover:bg-[#204B86]" />

            {/* ICON */}
            <Icon className="relative z-10 h-5 w-5 text-white transition-transform duration-300 group-hover:scale-110 sm:h-6 sm:w-6" />

            {/* BLUE DOT */}
            <div className="absolute -bottom-1 right-1 h-1.5 w-1.5 rounded-full bg-[#00A0E3]" />

          </div>

          {/* TEXT OUTSIDE CIRCLE */}
          <div className="min-w-0 flex-1">
            <h3 className="text-[9px] font-bold tracking-wide text-white transition-colors group-hover:text-[#00A0E3] sm:text-xs">
              {item.title}
            </h3>

            <p className="mt-1 text-[7px] leading-relaxed text-gray-300 sm:text-[10px]">
              {item.description}
            </p>
          </div>

          {/* HOVER ARROW */}
          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#00A0E3] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />

        </a>
      );
    })}

  </div>
  <div className="mx-auto mt-4 h-[2px] max-w-6xl bg-gradient-to-r from-transparent via-[#00A0E3] to-transparent" />

</section>
   
{/* HERO SECTION */}
<section
  className="relative h-[220px] w-full overflow-hidden bg-[#EAF4FF] sm:h-[320px] md:h-[400px] lg:h-[450px] xl:h-[480px]"
  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}
>
  {/* SLIDES */}
  {slides.map((src, i) => (
    <div
      key={i}
      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-[1200ms] ease-in-out ${
        i === current
          ? "z-20 opacity-100"
          : "z-10 opacity-0"
      }`}
    >
      {(i === current || i === previous) && (
        <img
          src={src}
          alt={`School campus slide ${i + 1}`}
          loading={i === current ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={i === current ? "high" : "auto"}
          className="h-full w-full object-contain object-center"
        />
      )}
    </div>
  ))}

  {/* BLUE OVERLAY */}
  <div className="pointer-events-none absolute inset-0 z-[21] bg-gradient-to-r from-[#14284B]/5 via-transparent to-[#204B86]/5" />

  {/* CONTENT */}
  <div className="pointer-events-none relative z-20 flex h-full flex-col justify-start px-6 pt-6 sm:justify-center sm:px-12 sm:pt-0">
    <div className="max-w-xl text-[#14284B]">
      {/* Add hero content here if required */}
    </div>
  </div>

  {/* SLIDE DOTS */}
  {slides.length > 1 && (
    <div className="absolute bottom-3 z-30 flex w-full justify-center gap-1.5 sm:bottom-5 sm:gap-2">
      {slides.map((_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === current ? "true" : undefined}
          onClick={() => goTo(i)}
          className={`rounded-full transition-all duration-300 ${
            i === current
              ? "h-2 w-5 bg-[#00A0E3] sm:w-7"
              : "h-2 w-2 bg-white/80 shadow-sm hover:bg-[#204B86] sm:h-3 sm:w-3"
          }`}
        />
      ))}
    </div>
  )}
</section>

      </div>

     
    </>
  );
};

export default React.memo(HeroSection);
