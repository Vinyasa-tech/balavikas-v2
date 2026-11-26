
import { useEffect, useState } from "react";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Lightbulb,
  Heart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { getHomeAbout } from "@/services/homeAboutApi";
import { API_BASE_URL } from "@/config/constants";

interface HomeAboutData {
  id?: number;
  school_heading: string;
  content: string;
  school_photo?: string | null;
}

const features = [
  {
    title: "Quality Education",
    description: "Strong academic foundation with modern learning methods.",
    icon: GraduationCap,
    bg: "bg-[#EAF6FD]",
    iconBg: "bg-[#087BC1]",
  },
  {
    title: "Experienced Faculty",
    description: "Dedicated and caring teachers who guide and inspire.",
    icon: Users,
    bg: "bg-[#F0F6FF]",
    iconBg: "bg-[#204B86]",
  },
  {
    title: "Holistic Development",
    description: "Focus on academics, sports, arts and life skills.",
    icon: Lightbulb,
    bg: "bg-[#EAF6FD]",
    iconBg: "bg-[#087BC1]",
  },
  {
    title: "Values & Discipline",
    description: "Building character and responsible citizens.",
    icon: Heart,
    bg: "bg-[#F0F6FF]",
    iconBg: "bg-[#204B86]",
  },
];

export default function AboutSection() {
  const navigate = useNavigate();

  const [aboutData, setAboutData] = useState<HomeAboutData | null>(null);
  const [loading, setLoading] = useState(true);

  // =====================================
  // FETCH HOME ABOUT API
  // =====================================

  useEffect(() => {
    const fetchHomeAbout = async () => {
      try {
        const res = await getHomeAbout();

        const responseData = res.data?.data ?? res.data;

        const record: HomeAboutData | null = Array.isArray(responseData)
          ? responseData[0] || null
          : responseData || null;

        setAboutData(record);
      } catch (error) {
        console.error("Failed to fetch Home About:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeAbout();
  }, []);

  // =====================================
  // IMAGE URL
  // =====================================

  const imageUrl = aboutData?.school_photo
    ? `${API_BASE_URL}/files/${encodeURIComponent(
        aboutData.school_photo
      )}`
    : "/images/school-students.jpg";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FBFF] to-[#EAF4FF] px-4 py-4 sm:px-6 sm:py-10 lg:px-8 lg:py-12">

      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#00A0E3]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-10 h-56 w-56 rounded-full bg-[#204B86]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Main About Section */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

         {/* LEFT CONTENT */}
<div className="flex min-w-0 flex-col justify-center">

  {/* Section Label */}
  <div className="mb-2 flex items-center gap-3">
    <span className="h-[2px] w-8 rounded-full bg-[#00A0E3]" />
    <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#204B86] sm:text-xs">
      Our Story
    </span>
  </div>

  {/* Heading */}
  <h2 className="text-2xl font-extrabold leading-tight text-[#204B76] sm:text-4xl lg:text-[42px]">
    {loading
      ? "About Our School"
      : aboutData?.school_heading || "About Our School"}
  </h2>

  {/* Description */}
  <div className="mt-3 sm:mt-4">
    {loading ? (
      <p className="text-sm text-slate-600">
        Loading school information...
      </p>
    ) : (
      <p className="text-justify text-[12px] leading-[1.8] text-slate-600 [text-align-last:left] sm:text-[15px] sm:leading-7">
        {aboutData?.content ||
          "Welcome to our school. We are committed to providing quality education and nurturing every student's potential."}
      </p>
    )}
  </div>

  {/* Learn More */}
  <div className="mt-4 sm:mt-5">
    <button
      type="button"
      onClick={() => navigate("/about")}
      className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#204B86] to-[#087BC1] px-4 py-2 text-xs font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-lg sm:px-5 sm:py-2.5 sm:text-sm"
    >
      Learn More
      <ArrowRight
        size={15}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </button>
  </div>

</div>

          {/* Right Image Composition */}
         <div className="relative mx-auto w-full max-w-[540px] px-1 pb-5 sm:px-0 sm:pb-7">

            {/* Decorative background circle */}
            <div className="pointer-events-none absolute -right-4 -top-5 h-40 w-40 rounded-full bg-[#00A0E3]/10 sm:h-52 sm:w-52" />

            <div className="pointer-events-none absolute -bottom-2 left-4 h-28 w-28 rounded-full bg-[#204B86]/10 blur-2xl" />

            
        {/* Main Image */}
<div className="relative z-10 mr-2 overflow-hidden rounded-2xl border-[5px] border-white bg-white shadow-[0_12px_35px_rgba(32,75,134,0.15)] sm:mr-12">

  <img
    src={imageUrl}
    alt={aboutData?.school_heading || "School"}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.src = "/images/school-students.jpg";
    }}
    className="
      block
      h-[210px]
      w-full
      object-contain
      object-center
      sm:h-[300px]
      sm:object-cover
      lg:h-[310px]
    "
  />

</div>
            {/* Caption */}
            <div className="absolute bottom-0 left-1 z-30 rounded-xl bg-white/95 px-3 py-2 shadow-sm sm:left-4">
              <p className="text-xs font-bold text-[#204B86]">
                Learn Today,
              </p>
              <p className="text-xs font-bold text-[#00A0E3]">
                Lead Tomorrow.
              </p>
            </div>

            {/* Decorative accent */}
            <div className="pointer-events-none absolute right-4 top-0 h-12 w-12 rounded-full border-2 border-dashed border-[#00A0E3]/40 sm:right-8 sm:h-16 sm:w-16" />
          </div>
        </div>

       
{/* Feature Cards */}
<div className="relative z-10 mt-7 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-4 lg:mt-8">

  {features.map((feature) => {
    const Icon = feature.icon;

    return (
      <div
        key={feature.title}
        className={`group flex min-h-[135px] flex-col items-center justify-center rounded-xl ${feature.bg} px-2.5 py-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-h-[165px] sm:px-4 sm:py-5`}
      >
        {/* ICON */}
        <div
          className={`mb-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${feature.iconBg} text-white shadow-sm transition duration-300 group-hover:scale-110 sm:h-11 sm:w-11`}
        >
          <Icon size={20} className="sm:h-[22px] sm:w-[22px]" />
        </div>

        {/* TITLE */}
        <h3 className="text-[11px] font-bold leading-4 text-[#204B86] sm:text-sm sm:leading-5">
          {feature.title}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-1.5 max-w-[180px] text-[10px] leading-[15px] text-slate-600 sm:text-xs sm:leading-5">
          {feature.description}
        </p>
      </div>
    );
  })}

</div>


      </div>
    </section>
  );
}
