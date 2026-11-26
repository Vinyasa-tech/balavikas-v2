
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  UsersRound,
  UserRound,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  GraduationCap,
  Building2,
} from "lucide-react";

import { getClubById } from "@/services/clubsApi";
import { API_BASE_URL } from "@/config/constants";

const ClubDetail: React.FC = () => {
  const { id } = useParams();

  const [club, setClub] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadClub = async () => {
    try {
      const res = await getClubById(Number(id));
      setClub(res.data);
    } catch (err) {
      console.error("Error loading club:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      setLoading(true);
      loadClub();
    }
  }, [id]);

  const imageUrl = club?.club?.club_image
    ? `${API_BASE_URL}/files/${encodeURIComponent(
        club.club.club_image
      )}`
    : "https://placehold.co/900x650?text=Club";

  if (loading) {
    return (
      <div className="flex min-h-[450px] items-center justify-center bg-[#F5F9FF]">
        <div className="h-11 w-11 animate-spin rounded-full border-4 border-[#D7EAFB] border-t-[#204B86]" />
      </div>
    );
  }

  if (!club?.club) {
    return (
      <div className="flex min-h-[450px] items-center justify-center bg-[#F5F9FF]">
        <p className="font-semibold text-[#204B86]">
          Club details not found.
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen overflow-hidden bg-[#F5F9FF]">

    

{/* HERO SECTION */}
<div className="bg-[#F5F9FF] px-3 py-4 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#D7EAFB] bg-gradient-to-br from-[#142F5C] via-[#204B86] to-[#00A0E3] shadow-lg sm:rounded-3xl">

    {/* DECORATIONS */}
    <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border-[35px] border-white/5 sm:h-80 sm:w-80 sm:border-[45px]" />
    <div className="pointer-events-none absolute -bottom-20 left-1/4 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

    <div className="relative grid items-center gap-6 p-4 sm:gap-9 sm:p-8 md:p-10 lg:grid-cols-2 lg:gap-12 lg:p-12">

      {/* IMAGE - FIRST ON MOBILE */}
      <div className="order-1 min-w-0">
        <div className="group relative mx-auto aspect-[16/10] w-full max-w-[550px] overflow-hidden rounded-xl border-2 border-white/30 shadow-xl sm:aspect-[16/10] sm:rounded-2xl lg:aspect-[4/3]">

          <img
            src={imageUrl}
            alt={club.club.club_name}
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/900x650?text=Club";
            }}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#102B50]/85 via-transparent to-transparent" />

          <div className="absolute bottom-0 left-0 p-4 sm:p-6">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-blue-200 sm:text-xs sm:tracking-[3px]">
              Explore & Discover
            </p>

            <h3 className="mt-1 break-words text-lg font-bold text-white sm:mt-2 sm:text-2xl">
              {club.club.club_name}
            </h3>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="order-2 min-w-0 text-center lg:text-left">

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-semibold text-white sm:mb-6 sm:px-4 sm:text-xs">
          <Sparkles size={14} />
          STUDENT ACTIVITIES
        </div>

        <div className="mb-4">
          <span className="inline-block rounded-full bg-[#00A0E3] px-4 py-2 text-xs font-bold text-white">
            {club.club.club_category || "CLUB"}
          </span>
        </div>

        <h1 className="break-words text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl">
          {club.club.club_name}
        </h1>

        <div className="mx-auto my-5 h-1 w-16 rounded-full bg-[#00A0E3] sm:my-6 sm:w-20 lg:mx-0" />

        <p className="mx-auto max-w-xl text-justify text-sm leading-7 text-blue-50 sm:text-base sm:leading-8 lg:mx-0 lg:text-lg">
          {club.club.club_short_description}
        </p>

        {/* FEATURE LABELS */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 sm:mt-8 sm:gap-3 lg:justify-start">

          <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-medium text-white sm:px-4 sm:py-3 sm:text-sm">
            <UsersRound size={18} className="shrink-0" />
            <span>Student Community</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-xs font-medium text-white sm:px-4 sm:py-3 sm:text-sm">
            <GraduationCap size={19} className="shrink-0" />
            <span>Learning & Growth</span>
          </div>

        </div>
      </div>
    </div>

    <div className="h-1 w-full bg-[#00A0E3]" />
  </div>
</div>


      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-7xl space-y-9 px-3 pt-3 pb-8 sm:space-y-12 sm:px-6 sm:py-10 md:py-14 lg:px-8">

        {/* OVERVIEW SECTION */}
      
{/* OVERVIEW SECTION */}
<div className="grid grid-cols-1 items-start gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-10">

  {/* SECTION HEADING */}
  <div className="lg:col-span-4">

    <div className="lg:sticky lg:top-24">

      {/* MOBILE: ICON AND HEADING IN ONE ROW */}
      <div className="flex items-center gap-4 sm:gap-5 lg:block">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#204B86] text-white shadow-md sm:h-14 sm:w-14 lg:mb-5">
          <BookOpen size={25} />
        </div>

        <div className="min-w-0">

          <p className="mb-1 text-[10px] font-bold uppercase tracking-[2.5px] text-[#00A0E3] sm:text-xs">
            Know More
          </p>

          <h2 className="text-2xl font-extrabold leading-tight text-[#14284B] sm:text-3xl lg:text-4xl">
            About Our <span className="text-[#00A0E3] lg:block">Club</span>
          </h2>

        </div>

      </div>

      {/* DECORATIVE LINE */}
      <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-[#204B86] to-[#00A0E3] sm:mt-5 lg:mt-6" />

      {/* DESCRIPTION */}
      <p className="mt-3 text-sm leading-6 text-slate-500 sm:mt-4 sm:leading-7 lg:max-w-sm">
        Learn about our club, its purpose, activities and the opportunities it provides to students.
      </p>

    </div>
  </div>

  {/* OVERVIEW CONTENT CARD */}
  <div className="min-w-0 lg:col-span-8">

    <div className="relative overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white p-5 shadow-[0_5px_25px_rgba(32,75,134,0.06)] sm:rounded-3xl sm:p-7 lg:p-9">

      {/* DECORATION */}
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#EAF5FF]" />

      <div className="relative">

        <div className="mb-5 flex items-center gap-3 sm:mb-6">

          <div className="h-7 w-1.5 shrink-0 rounded-full bg-[#00A0E3]" />

          <h3 className="text-lg font-bold text-[#204B86] sm:text-xl md:text-2xl">
            Club Overview
          </h3>

        </div>

        {club?.overview?.length > 0 ? (

          <div className="space-y-4 sm:space-y-5">

            {club.overview.map((item: any) => (

              <p
                key={item.id}
                className="break-words text-left text-sm leading-7 text-slate-600 sm:text-base sm:leading-8"
              >
                {item.overview_content}
              </p>

            ))}

          </div>

        ) : (

          <p className="text-sm text-slate-500">
            No overview available.
          </p>

        )}

      </div>

    </div>

  </div>

</div>

      

{/* FACULTY COORDINATORS */}
<div>

  {/* HEADER */}
  <div className="mb-6 sm:mb-8">
    <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#00A0E3]">
      Our Team
    </p>

    <h2 className="text-2xl font-extrabold text-[#14284B] sm:text-3xl lg:text-4xl">
      Faculty Coordinators
    </h2>

    <p className="mt-2 text-sm leading-6 text-slate-500 sm:text-base">
      Meet the faculty members guiding and supporting our club.
    </p>
  </div>

  {/* COORDINATOR LIST */}
  <div className="overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-[0_8px_30px_rgba(32,75,134,0.06)]">

    {/* DESKTOP HEADER */}
    <div className="hidden grid-cols-12 items-center bg-gradient-to-r from-[#204B86] to-[#00A0E3] px-6 py-4 text-sm font-semibold text-white sm:grid">
      <div className="col-span-1">Sl.No</div>
      <div className="col-span-6">Faculty Name</div>
      <div className="col-span-5">Designation</div>
    </div>

    {club?.coordinators?.length > 0 ? (

      <div className="divide-y divide-[#EAF0F7]">

        {club.coordinators.map((item: any, index: number) => (

          <div
            key={item.id}
            className="group grid grid-cols-[35px_minmax(0,1fr)] items-center gap-3 px-3 py-4 transition-colors hover:bg-[#F0F8FF] sm:grid-cols-12 sm:gap-0 sm:px-6 sm:py-5"
          >

            {/* SERIAL NUMBER */}
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF5FF] text-xs font-bold text-[#00A0E3] sm:col-span-1 sm:h-auto sm:w-auto sm:justify-start sm:bg-transparent sm:text-sm">
              {String(index + 1).padStart(2, "0")}
            </div>

            {/* FACULTY DETAILS */}
            <div className="flex min-w-0 items-center gap-3 sm:col-span-6">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5FF] text-[#204B86] transition-colors group-hover:bg-[#204B86] group-hover:text-white sm:h-12 sm:w-12">
                <UserRound size={21} />
              </div>

              <div className="min-w-0 flex-1">

                <h3 className="break-words text-sm font-bold leading-5 text-[#204B86] sm:text-base">
                  {item.club_faculty_name}
                </h3>

                {/* MOBILE DESIGNATION */}
                <p className="mt-1 break-words text-xs leading-5 text-slate-500 sm:hidden">
                  {item.club_faculty_designation}
                </p>

              </div>
            </div>

            {/* DESKTOP DESIGNATION */}
            <div className="hidden text-sm leading-6 text-slate-600 sm:col-span-5 sm:block">
              {item.club_faculty_designation}
            </div>

          </div>

        ))}

      </div>

    ) : (

      <div className="px-4 py-10 text-center">
        <UsersRound className="mx-auto mb-3 text-[#00A0E3]" size={32} />

        <p className="text-sm text-slate-500">
          No faculty coordinators available.
        </p>
      </div>

    )}

  </div>


</div>


        {/* BOTTOM BANNER */}
        <div className="relative overflow-hidden rounded-[25px] bg-gradient-to-r from-[#204B86] to-[#00A0E3] px-6 py-9 text-center sm:px-10 sm:py-12">

          <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />

          <div className="relative">
            <Sparkles className="mx-auto mb-4 text-white" size={30} />

            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Learn. Participate. Achieve.
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-blue-50 sm:text-base">
              Explore opportunities, develop your skills and become an active part of our student community.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ClubDetail;
