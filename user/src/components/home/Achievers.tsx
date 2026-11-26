import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from "lucide-react";

import { getAchievements } from "@/services/achievementApi";
import { API_BASE_URL } from "@/config/constants";

export default function AchiverseSection() {
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement>(null);

  const [rankHolders, setRankHolders] = useState<any[]>([]);

  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await getAchievements();
        setRankHolders(res.data);
      } catch (error) {
        console.error("Failed to fetch achievements:", error);
      }
    };

    fetchAchievements();
  }, []);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-white to-[#E0F2FE] px-3 pt-8 pb-4 sm:px-6 sm:pt-14 sm:pb-8">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#00A0E3]/10 blur-[100px]" />

        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#204B86]/10 blur-[110px]" />

        <div className="absolute right-10 top-10 grid grid-cols-6 gap-3 opacity-20">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]"
            />
          ))}
        </div>

    {/* Modern geometric decorations */}
<div className="pointer-events-none absolute inset-0 overflow-hidden">

  {/* Bottom left soft circle */}
  <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full border-[35px] border-[#00A0E3]/[0.06]" />

  {/* Bottom right geometric blocks */}
  <div className="absolute -bottom-12 right-10 h-40 w-40 rotate-45 rounded-3xl border-[18px] border-[#204B86]/[0.05]" />

  {/* Small decorative dots */}
  <div className="absolute bottom-12 left-[35%] grid grid-cols-5 gap-2 opacity-30">
    {Array.from({ length: 15 }).map((_, i) => (
      <span
        key={i}
        className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]"
      />
    ))}
  </div>

  {/* Soft bottom gradient */}
  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#00A0E3]/[0.06] to-transparent" />

</div>
      </div>

      {/* Heading */}
     <div className="relative z-10 -mt-6 mb-7 text-center sm:-mt-8 sm:mb-9">
        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-1.5 text-sm font-semibold text-[#204B86] shadow-sm">
          <Trophy className="h-4 w-4 text-[#00A0E3]" />
          Celebrating Excellence
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-[#204B86] sm:text-3xl md:text-4xl">
          Our Achievements
        </h2>

        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#00A0E3]" />

        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
          Celebrating the success, talent, and achievements of our students.
        </p>
      </div>

      {/* Achievement carousel */}
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Left arrow */}
        <button
          type="button"
          aria-label="Previous achievements"
          onClick={() => scroll("left")}
          className="absolute -left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#204B86] shadow-md transition hover:bg-[#204B86] hover:text-white md:flex lg:-left-5"
        >
          <ChevronLeft size={22} />
        </button>

        {/* Cards */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-1 pb-4 sm:gap-4 sm:px-2"
        >
          {rankHolders.map((student, index) => (
            <article
              key={student.id || index}
              className="group w-[165px] min-w-[165px] snap-start overflow-hidden rounded-xl border border-blue-100 bg-white shadow-[0_5px_20px_rgba(29,71,133,0.07)] transition duration-300 hover:-translate-y-1 hover:border-[#00A0E3]/50 hover:shadow-[0_12px_28px_rgba(29,71,133,0.13)] sm:w-[230px] sm:min-w-[230px] md:w-[250px] md:min-w-[250px] lg:w-[270px] lg:min-w-[270px]">
                   {/* Student image */}
              <div className="relative overflow-hidden bg-blue-50">
                <img
                  src={`${API_BASE_URL}/files/${encodeURIComponent(
                    student.file_name
                  )}`}
                  alt={student.achiever_name || "Student achievement"}
                  loading="lazy"
                 className="h-[145px] w-full object-cover object-top transition duration-500 group-hover:scale-105 sm:h-[165px] md:h-[180px]"
                  onError={(e) => {
                    console.error(
                      "Achievement image failed:",
                      (e.target as HTMLImageElement).src
                    );
                  }}
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#204B86]/10 to-transparent" />
              </div>

              {/* Achievement details */}
              {/* Achievement details */}
<div className="flex h-[112px] flex-col items-center overflow-hidden px-2.5 py-3 text-center sm:h-[120px]">

  <h3 className="w-full truncate text-xs font-bold text-[#204B86] sm:text-sm">
    {student.achiever_name}
  </h3>

  <p className="mt-1 text-[11px] font-medium text-slate-500">
    {student.year}
  </p>

  <p className="mt-2 line-clamp-2 h-8 overflow-hidden text-[10px] leading-4 text-slate-600 sm:text-xs">
    {student.description}
  </p>

</div>
            </article>
          ))}
        </div>

        {/* Right arrow */}
        <button
          type="button"
          aria-label="Next achievements"
          onClick={() => scroll("right")}
          className="absolute -right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#204B86] shadow-md transition hover:bg-[#204B86] hover:text-white md:flex lg:-right-5"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* View more */}
   {/* VIEW MORE */}
<div className="relative z-10 mt-3 flex justify-center pb-0 sm:mt-5">

  <button
    type="button"
    onClick={() => navigate("/about#achievements")}
    className="group inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full border border-[#204B86] bg-gradient-to-r from-[#204B86] to-[#087BC1] px-5 py-2 text-xs font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:min-h-[44px] sm:px-6 sm:py-2.5 sm:text-sm"
  >
    <span>View More</span>

    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white transition-transform duration-300 group-hover:translate-x-1">
      <ArrowRight className="h-3 w-3 text-[#204B86]" />
    </span>
  </button>

</div>
    </section>
  );
}