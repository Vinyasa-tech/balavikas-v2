
import { useEffect, useState } from "react";
import { Trophy, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getAchievements } from "@/services/achievementApi";
import { API_BASE_URL } from "@/config/constants";

export default function AchieversDetails() {
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined"
      ? window.innerWidth >= 1024
      : true
  );

  const studentsPerPage = isDesktop ? 10 : 4;

  const totalPages = Math.ceil(students.length / studentsPerPage);
  const startIndex = (currentPage - 1) * studentsPerPage;

  const currentStudents = students.slice(
    startIndex,
    startIndex + studentsPerPage
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);

    setTimeout(() => {
      document.getElementById("school-achievers")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  // Fetch achievements
  useEffect(() => {
    const fetchAchievements = async () => {
      try {
        const res = await getAchievements();
        setStudents(res.data);
      } catch (err) {
        console.error("Failed to fetch achievements:", err);
      }
    };

    fetchAchievements();
  }, []);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset page when screen size changes
  useEffect(() => {
    setCurrentPage(1);
  }, [isDesktop]);

  // Keep current page valid
  useEffect(() => {
    if (currentPage > Math.max(1, totalPages)) {
      setCurrentPage(Math.max(1, totalPages));
    }
  }, [currentPage, totalPages]);

  return (
    <section
      id="school-achievers"
      className="relative overflow-hidden bg-gradient-to-br from-[#F0F8FF] via-white to-[#EAF4FF] pb-16 pt-6"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,160,227,0.10),transparent_35%)]" />

      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#00A0E3]/10 blur-3xl" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#204B86]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-2">
            <span className="h-[3px] w-8 rounded-full bg-[#00A0E3]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#204B86]">
              Our Achievements
            </span>
            <span className="h-[3px] w-8 rounded-full bg-[#00A0E3]" />
          </div>

          <h2 className="text-3xl font-bold text-[#204B86] sm:text-4xl md:text-5xl">
            Achievers
          </h2>

          <p className="mt-3 text-sm text-slate-600 sm:text-base md:text-lg">
            Excellence in Action: Applauding Student Success
          </p>
        </div>

        {/* Achievers Cards */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

          {currentStudents.length > 0 ? (
            currentStudents.map((student, index) => (
              <Card
                key={student.id || index}
                className="
                  h-full cursor-pointer overflow-hidden rounded-xl
                  border border-[#00A0E3]/20 !bg-white !text-slate-900
                  p-0 shadow-sm transition-all duration-300
                  hover:-translate-y-1 hover:border-[#00A0E3]/50
                  hover:shadow-lg
                "
              >
                {/* Image */}
               <div className="relative m-0 overflow-hidden p-0">
                  <img
                    src={`${API_BASE_URL}/files/${encodeURIComponent(
                      student.file || student.file_name
                    )}`}
                    alt={student.achiever_name}
                    className="h-[140px] w-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder-image.jpg";
                    }}
                  />

                  {/* Year */}
                {/* Year Badge - Bottom of Image */}
<div className="absolute bottom-2 left-2 flex items-center gap-1 rounded-full bg-[#204B86] px-2 py-1 text-[10px] font-semibold text-white shadow-sm">
  <Trophy size={11} />
  <span>{student.year || "2025"}</span>
</div>
                </div>

                {/* Content */}
<CardContent className="flex flex-col !bg-white px-2 pb-2 pt-0 sm:px-3 sm:pb-3 sm:pt-0">
  <h2 className="m-0 line-clamp-2 text-sm font-bold leading-5 text-[#204B86]">
    {student.achiever_name?.trim()}
  </h2>

  <p className="mt-1 line-clamp-2 min-h-[40px] text-xs leading-5 text-slate-600">
    {student.description?.trim()}
  </p>

  <button
    type="button"
    onClick={() => setSelectedStudent(student)}
    className="mt-auto self-start pt-2 text-xs font-semibold text-[#204B86] transition hover:text-[#00A0E3] hover:underline"
  >
    Read More →
  </button>
</CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full py-16 text-center text-lg text-slate-500">
              No achievements found.
            </div>
          )}

        </div>
      </div>

      {/* Achiever Details Popup */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="achiever-popup-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedStudent(null)}
              aria-label="Close achiever details"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF4FF] text-[#204B86] transition hover:bg-[#204B86] hover:text-white"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <img
              src={`${API_BASE_URL}/files/${encodeURIComponent(
                selectedStudent.file || selectedStudent.file_name
              )}`}
              alt={selectedStudent.achiever_name}
              className="h-64 w-full rounded-xl object-cover sm:h-72"
              onError={(e) => {
                e.currentTarget.src = "/placeholder-image.jpg";
              }}
            />

            {/* Year */}
            <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-[#204B86]">
              <Trophy size={17} className="text-[#00A0E3]" />
              <span>{selectedStudent.year || "2025"}</span>
            </div>

            {/* Name */}
            <h2
              id="achiever-popup-title"
              className="mt-2 text-xl font-bold text-[#204B86] sm:text-2xl"
            >
              {selectedStudent.achiever_name}
            </h2>

            {/* Full Description */}
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
              {selectedStudent.description || "No description available."}
            </p>

            {/* Close Button */}
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg bg-[#204B86] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#00A0E3]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mb-6 mt-10 flex flex-col items-center justify-center gap-4">

          <p className="text-sm text-slate-500">
            Showing{" "}
            <span className="font-semibold text-[#204B86]">
              {startIndex + 1}
            </span>
            {" - "}
            <span className="font-semibold text-[#204B86]">
              {Math.min(startIndex + studentsPerPage, students.length)}
            </span>
            {" of "}
            <span className="font-semibold text-[#204B86]">
              {students.length}
            </span>{" "}
            achievers
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">

            {/* Previous */}
            <button
              type="button"
              onClick={() =>
                handlePageChange(Math.max(currentPage - 1, 1))
              }
              disabled={currentPage === 1}
              className="rounded-xl border border-[#00A0E3]/30 bg-white px-3 py-2 text-sm font-medium text-[#204B86] shadow-sm transition hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {/* Page numbers */}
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
                  aria-current={currentPage === page ? "page" : undefined}
                  className={`h-9 w-9 rounded-xl text-sm font-semibold transition ${
                    currentPage === page
                      ? "bg-[#204B86] text-white shadow-md"
                      : "border border-[#00A0E3]/30 bg-white text-[#204B86] hover:bg-[#EAF4FF]"
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>

            {/* Next */}
            <button
              type="button"
              onClick={() =>
                handlePageChange(
                  Math.min(currentPage + 1, totalPages)
                )
              }
              disabled={currentPage === totalPages}
              className="rounded-xl border border-[#00A0E3]/30 bg-white px-3 py-2 text-sm font-medium text-[#204B86] shadow-sm transition hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>

          </div>
        </div>
      )}

    </section>
  );
}
