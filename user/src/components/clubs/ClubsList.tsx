
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, UsersRound } from "lucide-react";
import { getClubs } from "@/services/clubsApi";
import { getClubsCategory } from "@/services/clubsCategoryApi";

import { API_BASE_URL } from "@/config/constants";

interface ClubCategory {
  id: number;
  club_category_name: string;
}

interface Club {
  id: number;
  club_name: string;
  club_category: string;
  club_short_description: string;
  club_image: string;
}

// const cardColors = [
//   "#204B86",
//   "#00A0E3",
//   "#1685B8",
//   "#315D9A",
// ];

const ClubsList: React.FC = () => {
  const navigate = useNavigate();

  const [categories, setCategories] = useState<ClubCategory[]>([]);
  const [clubs, setClubs] = useState<Club[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 1024
      : true
  );

  const [loading, setLoading] = useState(true);

  const clubsPerPage = isDesktop ? 10 : 4;

  // ================= LOAD CLUBS AND CATEGORIES =================

  const loadClubs = async () => {
    try {
      const [clubsRes, categoryRes] = await Promise.all([
        getClubs(),
        getClubsCategory(),
      ]);

      setClubs(clubsRes.data);
      setCategories(categoryRes.data);
    } catch (error) {
      console.error("Error loading clubs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClubs();
  }, []);

  // ================= FILTER CLUBS =================

  const filteredClubs =
    selectedCategory === "All"
      ? clubs
      : clubs.filter(
          (club) => club.club_category === selectedCategory
        );

  // ================= PAGINATION =================

  const totalPages = Math.ceil(
    filteredClubs.length / clubsPerPage
  );

  const startIndex = (currentPage - 1) * clubsPerPage;

  const currentClubs = filteredClubs.slice(
    startIndex,
    startIndex + clubsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    setTimeout(() => {
      document.getElementById("clubs-list")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // ================= SCREEN SIZE =================

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // RESET PAGINATION WHEN CATEGORY OR SCREEN SIZE CHANGES

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, isDesktop]);

  // KEEP PAGE NUMBER VALID

  useEffect(() => {
    if (currentPage > Math.max(1, totalPages)) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  // ================= LOADING =================

  if (loading) {
    return (
      <section className="bg-white py-16">
        <div className="flex min-h-[300px] items-center justify-center">
          <p className="text-sm font-medium text-[#204B86]">
            Loading clubs...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#F8FBFF] pt-8 pb-8">
  <div className="mx-auto w-full max-w-7xl px-3 sm:px-6">

{/* ================= CLUBS HEADER ================= */}
{/* ================= CLUBS HEADER ================= */}

<div className="relative mb-6 overflow-hidden rounded-2xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#204B86] via-[#24558F] to-[#00A0E3] px-5 py-6 text-white shadow-md sm:px-8">

  {/* BACKGROUND DECORATION */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/10" />

  <div className="pointer-events-none absolute -bottom-16 right-32 h-36 w-36 rounded-full bg-white/10" />

  {/* RIGHT SIDE DECORATIVE ICON */}
  <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 rotate-[-12deg] sm:block">
    <UsersRound
      size={115}
      strokeWidth={1.5}
      className="text-white/[0.13]"
    />
  </div>

  {/* LEFT CONTENT */}
  <div className="relative z-10 flex items-center gap-4">

    {/* ICON BOX */}
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 shadow-sm backdrop-blur-sm">
      <UsersRound
        size={28}
        strokeWidth={1.8}
        className="text-white"
      />
    </div>

    {/* TITLE AND DESCRIPTION */}
    <div>
      <h2 className="text-xl font-bold sm:text-2xl">
        Clubs & Activities
      </h2>

      <p className="mt-1 text-sm text-blue-100">
        Explore School Clubs, Student Activities & Campus Life
      </p>
    </div>

  </div>
</div>
        {/* ================= CATEGORY TABS ================= */}

        <div className="sticky top-0 z-40 mb-4 bg-[#F8FBFF]/95 pb-2 backdrop-blur-md sm:mb-3">
         <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
<div className="flex min-w-max items-center justify-center gap-2 px-3 py-1">

              {/* ALL CLUBS */}

              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                className={`rounded-full border  px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  selectedCategory === "All"
                    ? "border-[#204B86] bg-[#204B86] text-white shadow-md"
                    : "border-[#D7EAFB] bg-white text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF5FF]"
                }`}
              >
                All Clubs
              </button>

              {/* CATEGORY LIST */}

              {categories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory(category.club_category_name)
                  }
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    selectedCategory === category.club_category_name
                      ? "border-[#204B86] bg-[#204B86] text-white shadow-md"
                      : "border-[#D7EAFB] bg-white text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF5FF]"
                  }`}
                >
                  {category.club_category_name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ================= SELECTED CATEGORY ================= */}

      <div className="-mt-2 mb-4">
          <h3 className="text-xl font-bold text-[#14284B] sm:text-2xl">
            {selectedCategory === "All"
              ? "All Clubs"
              : selectedCategory}
          </h3>
          <div className="mt-3 h-[2px] w-full bg-gradient-to-r from-[#00A0E3] via-[#D7EAFB] to-transparent" />
        </div>
        {/* ================= CLUB CARDS ================= */}

        {filteredClubs.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#D7EAFB] bg-white py-12 text-center">
            <p className="text-slate-500">
              No clubs available in this category.
            </p>
          </div>
        ) : (
          <div
            id="clubs-list"
            className="grid scroll-mt-28 grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          >
            {currentClubs.map((club) => {
              // const ribbonColor =
              //   cardColors[index % cardColors.length];

              return (
                <div
                  key={club.id}
                  className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E3EDF8] bg-white shadow-[0_5px_15px_rgba(32,75,134,0.09)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_25px_rgba(32,75,134,0.15)]"
                >

                  {/* ================= IMAGE SECTION ================= */}

                 <div className="relative h-[110px] w-full overflow-hidden bg-[#EAF5FF] sm:h-[165px]">

                    <img
                      src={`${API_BASE_URL}/files/${encodeURIComponent(
                        club.club_image
                      )}`}
                      alt={club.club_name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                  </div>

                  {/* ================= CARD CONTENT ================= */}

                 <div className="flex min-w-0 flex-1 flex-col px-2 pb-2 pt-2 sm:px-4 sm:pb-3 sm:pt-3">

{/* CLUB NAME RIBBON - REVERSED DIAGONAL */}
<div
  className="mb-2 flex h-[30px] w-full max-w-full shrink-0 items-center justify-center bg-[#204B86] px-2 shadow-sm sm:h-[32px] sm:w-[206px] sm:px-3"
  style={{
    clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)",
  }}
>
  <h3 className="line-clamp-1 text-center text-[11px] font-bold leading-tight text-white sm:text-sm">
    {club.club_name}
  </h3>
</div>
                    {/* DESCRIPTION */}
<p className="mt-1 line-clamp-2 min-h-[30px] text-[10px] leading-[15px] text-slate-600 sm:min-h-[40px] sm:text-xs sm:leading-relaxed">
  {club.club_short_description}
</p>

                    {/* READ MORE */}

                    <div className="mt-auto border-b border-[#EAF0F7] pt-3 pb-2">
                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/clubs/${club.id}`)
                        }
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#204B86] transition-all duration-300 hover:gap-3 hover:text-[#00A0E3]"
                      >
                        Read More
                        <ArrowRight size={15} />
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ================= PAGINATION ================= */}

        {totalPages > 1 && (
          <div className="mb-6 mt-10 flex flex-col items-center justify-center gap-4">

            {/* RESULTS COUNT */}

            <p className="text-sm text-slate-500">
              Showing{" "}
              <span className="font-semibold text-[#204B86]">
                {startIndex + 1}
              </span>
              {" - "}
              <span className="font-semibold text-[#204B86]">
                {Math.min(
                  startIndex + clubsPerPage,
                  filteredClubs.length
                )}
              </span>
              {" of "}
              <span className="font-semibold text-[#204B86]">
                {filteredClubs.length}
              </span>{" "}
              clubs
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2">

              {/* PREVIOUS */}

              <button
                type="button"
                onClick={() =>
                  handlePageChange(Math.max(currentPage - 1, 1))
                }
                disabled={currentPage === 1}
                className="rounded-lg border border-[#D7EAFB] bg-white px-4 py-2 text-sm font-medium text-[#204B86] shadow-sm transition hover:bg-[#EAF5FF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              {/* PAGE NUMBERS */}

              <div className="flex items-center gap-1">
                {Array.from(
                  { length: totalPages },
                  (_, index) => index + 1
                ).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    aria-label={`Go to page ${page}`}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                    className={`h-9 w-9 rounded-lg text-sm font-semibold transition ${
                      currentPage === page
                        ? "bg-[#204B86] text-white shadow-md"
                        : "border border-[#D7EAFB] bg-white text-[#204B86] hover:bg-[#EAF5FF]"
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              {/* NEXT */}

              <button
                type="button"
                onClick={() =>
                  handlePageChange(
                    Math.min(currentPage + 1, totalPages)
                  )
                }
                disabled={currentPage === totalPages}
                className="rounded-lg border border-[#D7EAFB] bg-white px-4 py-2 text-sm font-medium text-[#204B86] shadow-sm transition hover:bg-[#EAF5FF] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default ClubsList;
