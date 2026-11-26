import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { X } from "lucide-react";
import  { useEffect, useState } from "react";
import {
  getGoverningBody,
} from "@/services/governingBodyApi";
import { API_BASE_URL } from "@/config/constants";

export default function GoverningBodyPage() {
  const [selectedMember, setSelectedMember] =
    useState<any>(null);

  const [members, setMembers] =
    useState<any[]>([]);

  

    // ================= PAGINATION =================
const [currentPage, setCurrentPage] = useState(1);

const [isDesktop, setIsDesktop] = useState(
  typeof window !== "undefined" ? window.innerWidth >= 1024 : true
);

// Desktop: 10 cards per page
// Mobile and tablet: 4 cards per page
const membersPerPage = isDesktop ? 10 : 4;

const totalPages = Math.ceil(members.length / membersPerPage);

const startIndex = (currentPage - 1) * membersPerPage;

const currentMembers = members.slice(
  startIndex,
  startIndex + membersPerPage
);

const handlePageChange = (page: number) => {
  if (page >= 1 && page <= totalPages) {
    setCurrentPage(page);

    setTimeout(() => {
      document.getElementById("governing-body-members")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }, 100);
  }
};

//Member fetch
const fetchMembers =
  async () => {

    try {

      const res =
        await getGoverningBody();

      setMembers(
        res.data
      );
    } catch (error) {
      console.log(error);
    }
  };
useEffect(() => {
  fetchMembers();
 
}, []);

useEffect(() => {
  const handleResize = () => {
    setIsDesktop(window.innerWidth >= 1024);
  };

  handleResize();

  window.addEventListener("resize", handleResize);

  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []);
  return (
    <div className="min-h-screen px-6 md:px-16 pt-4 pb-12 bg-gradient-to-br from-orange-50 via-white to-orange-100">
{/* ================= GOVERNING BODY MEMBERS ================= */}
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  id="governing-body-members"
 className="mt-0 scroll-mt-24">

  {/* Section Heading */}
  <div className="mb-2 text-center">
    <span className="mb-2 inline-block rounded-full bg-[#E5F2FF] px-4 py-1.5 text-sm font-semibold text-[#204B86]">
      Our Team
    </span>

    <h2 className="text-2xl font-bold text-[#204B86] sm:text-3xl">
      Faculty Members
    </h2>

    <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

    <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
      Meet our distinguished governing body members who contribute to
      the growth and development of our institution.
    </p>
  </div>

  {/* Member Cards */}
  {members.length > 0 ? (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {currentMembers.map((member, index) => (
        <motion.div
          key={member.id ?? index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.08 }}
          className="h-full"
        >
          <Card className="group relative h-full overflow-hidden rounded-xl border border-[#D7EAFB] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

            {/* Light Blue Wave */}
            <div className="absolute inset-x-0 top-0 h-[90px] overflow-hidden bg-gradient-to-br from-[#DDF0FF] via-[#C9E8FF] to-[#EAF6FF]">
              <div className="absolute -right-5 -top-10 h-28 w-28 rounded-full bg-white/60" />
              <div className="absolute -left-10 top-10 h-20 w-40 rotate-[-15deg] rounded-full bg-white/50" />
              <div className="absolute -right-8 top-12 h-16 w-32 rotate-[-15deg] rounded-full bg-[#A9D9FA]/40" />
            </div>

           <CardContent className="relative z-10 flex h-full flex-col items-center px-3 pb-0 pt-3 text-center sm:px-4 sm:pb-0">
              {/* Member Photo */}
              <div className="relative z-10 -mt-5 mb-2 h-28 w-28 overflow-hidden rounded-full border-[4px] border-white bg-white shadow-lg sm:h-36 sm:w-36">
                <img
                  src={
                    member.photo
                      ? `${API_BASE_URL}/files/${encodeURIComponent(member.photo)}`
                      : "https://via.placeholder.com/300x300?text=No+Image"
                  }
                  alt={member.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://via.placeholder.com/300x300?text=No+Image";
                  }}
                />
              </div>

              {/* Member Name */}
              <h3 className="flex min-h-9 items-center justify-center text-sm font-bold leading-5 text-[#204B86] sm:text-base">
                {member.name}
              </h3>

              {/* Role */}
              <div className="mt-auto">
                <span className="inline-flex max-w-full items-center justify-center rounded-full bg-[#E5F2FF] px-3 py-1.5 text-[10px] font-semibold text-[#204B86] sm:text-xs">
                  {member.role}
                </span>
              </div>
{/* Description */}
<div className="mt-2 w-full px-1">
  <p className="truncate whitespace-nowrap text-center text-xs leading-5 text-slate-600">
    {member.content || "No description available."}
  </p>
</div>

              <div className="mt-1 h-[3px] w-12 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

              {/* Read More */}
              {member.content && (
            <button
  type="button"
  onClick={() => setSelectedMember(member)}
  className="mt-2 mb-0 text-xs font-semibold leading-none text-[#00A0E3] hover:text-[#204B86] sm:text-sm"
>
  Read More
</button>
              )}

            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  ) : (
    <p className="py-10 text-center text-slate-500">
      No governing body members available.
    </p>
  )}

  {/* Pagination */}
  {totalPages > 1 && (
    <div className="mt-10 mb-6 flex flex-col items-center justify-center gap-4">

      <p className="text-sm text-slate-600">
        Showing{" "}
        <span className="font-semibold text-[#204B86]">
          {startIndex + 1}
        </span>
        {" - "}
        <span className="font-semibold text-[#204B86]">
          {Math.min(startIndex + membersPerPage, members.length)}
        </span>
        {" of "}
        <span className="font-semibold text-[#204B86]">
          {members.length}
        </span>
        {" members"}
      </p>

      <div className="flex items-center justify-center gap-2">

        <button
          type="button"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="rounded-xl border border-[#C9DFF2] bg-white px-4 py-2 text-sm font-semibold text-[#204B86] shadow-sm transition hover:border-[#00A0E3] hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => handlePageChange(page)}
              aria-label={`Page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
              className={`h-9 w-9 rounded-xl text-sm font-semibold shadow-sm transition ${
                currentPage === page
                  ? "border border-[#204B86] bg-[#204B86] text-white shadow-md"
                  : "border border-[#C9DFF2] bg-white text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="rounded-xl border border-[#C9DFF2] bg-white px-4 py-2 text-sm font-semibold text-[#204B86] shadow-sm transition hover:border-[#00A0E3] hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>

      </div>
    </div>
  )}
</motion.div>

      {/* 🌟 Vision Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-20 text-center max-w-3xl mx-auto"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Vision & Leadership
        </h2>
        <p className="text-gray-600">
          Our governing body ensures continuous innovation, strong academic
          foundations, and a future-ready environment for students to thrive.
        </p>
      </motion.div>

{selectedMember && (
  <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center px-4">
    <div className="relative bg-white rounded-3xl p-5 max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
      <button
        onClick={() => setSelectedMember(null)}
        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#E5F2FF] text-[#204B86] transition hover:bg-[#204B86] hover:text-white"    >
        <X size={20} />
      </button>

    <img
  src={`${API_BASE_URL}/files/${encodeURIComponent(
    selectedMember.photo
  )}`}
  alt={selectedMember.name}
  className="w-full h-[300px] rounded-2xl object-cover"
  onError={(e) => {
    e.currentTarget.src =
      "https://via.placeholder.com/600x400?text=No+Image";
  }}
/>

      <h2 className="text-2xl text-[#204B86] font-bold text-center mt-4">
        {selectedMember.name}
      </h2>

    <p className="text-center text-[#204B86] font-semibold mt-2">
  {selectedMember.role}
</p>

      <p className="text-gray-600 leading-7 text-justify mt-4">
        {selectedMember.content}
      </p>
    </div>
  </div>
)}
    </div>
  );
}

