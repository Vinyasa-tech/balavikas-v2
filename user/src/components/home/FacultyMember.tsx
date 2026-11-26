
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  GraduationCap,
  BookOpen,
  Users,
  Lightbulb,
  ArrowRight,
} from "lucide-react";

import { getFaculty } from "@/services/facultyApi";
import { API_BASE_URL } from "@/config/constants";

interface Faculty {
  id: number;
  faculty_photo: string;
  faculty_quote: string;
  created_at?: string;
}

const facultyFeatures = [
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    description: "A team of qualified and experienced educators.",
    orange: false,
  },
  {
    icon: BookOpen,
    title: "Student-Centric Approach",
    description: "Focused on individual growth and holistic development.",
    orange: true,
  },
  {
    icon: Users,
    title: "Supportive Environment",
    description: "Mentoring and guiding students at every step.",
    orange: true,
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description: "Regular training and skill development.",
    orange: false,
  },
];

export default function FacultyMember() {
  const navigate = useNavigate();

  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch Faculty API
  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const response = await getFaculty();

        setFaculty(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.error("Failed to fetch faculty:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFaculty();
  }, []);

  // Latest faculty record
  const currentFaculty = faculty[0];

  // Linode Image URL
  const facultyImage = currentFaculty?.faculty_photo
    ? `${API_BASE_URL}/files/${encodeURIComponent(
        currentFaculty.faculty_photo
      )}`
    : "";

  return (
  <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-[#F5FAFF] to-[#EAF4FF] px-4 pt-2 pb-10 sm:px-6 sm:pt-3 sm:pb-12 lg:px-8 lg:pt-4 lg:pb-14">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Left Blue Glow */}
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#00A0E3]/10 blur-[100px]" />

        {/* Right Blue Glow */}
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#204B86]/10 blur-[120px]" />

        {/* Decorative Circle */}
        <div className="absolute left-[28%] top-10 h-36 w-36 rounded-full bg-[#DCEEFF]/60 blur-2xl" />

        {/* Bottom Accent */}
        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#00A0E3]/40 via-[#204B86]/20 to-[#00A0E3]/40" />

      </div>

      {/* Main Content */}
   <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">        {/* LEFT - FACULTY IMAGE */}
       <div className="relative mx-auto w-full max-w-full lg:mx-0">

          {/* Decorative Background Shape */}
         <div className="absolute -left-3 -top-2 h-32 w-[65%] rounded-2xl bg-[#DCEEFF]/80 sm:h-36" />

          <div className="absolute -bottom-5 right-[5%] h-28 w-[35%] rounded-2xl bg-[#DCEEFF]/80 sm:h-32" />

          {/* Image Container */}
          <div className="group relative z-10 overflow-hidden rounded-2xl border-[3px] border-white bg-white shadow-[0_12px_35px_rgba(32,75,134,0.16)]">

            {loading ? (
              <div className="flex h-[260px] items-center justify-center bg-[#EAF4FF] text-sm font-medium text-[#204B86] sm:h-[350px] lg:h-[400px]">
                Loading faculty image...
              </div>
            ) : facultyImage ? (
              <img
                src={facultyImage}
                alt="Balavikasa English Medium School Faculty Members"
                loading="lazy"
                decoding="async"
               className="h-[280px] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.02] sm:h-[380px] lg:h-[440px]"     onError={(e) => {
                  console.error("Faculty image failed:", facultyImage);
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="flex h-[260px] items-center justify-center bg-[#EAF4FF] text-sm font-semibold text-[#204B86] sm:h-[350px] lg:h-[400px]">
                No Faculty Image Available
              </div>
            )}

          </div>
        </div>

        {/* RIGHT - CONTENT */}
        <div className="relative flex flex-col justify-center">

          {/* Small Heading */}
          <div className="mb-2 flex items-center gap-3">

            <span className="h-[3px] w-10 rounded-full bg-[#00A0E3]" />

            <span className="text-xs font-bold uppercase tracking-[2px] text-[#204B86]">
              Our Faculty
            </span>

          </div>

          {/* Main Heading */}
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#204B86] sm:text-4xl lg:text-[42px]">

            Dedicated Educators

            <span className="block text-[#00A0E3]">
              Shaping Brighter Futures
            </span>

          </h2>

          {/* Description - API Quote */}
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7 text-justify">
            {loading
              ? "Loading faculty information..."
              : currentFaculty?.faculty_quote ||
                "Our faculty members are the strength of our institution. With their dedication, expertise and caring approach, they create a supportive learning environment that inspires every child to grow academically, socially and personally."}
          </p>

          {/* Feature Cards */}
          <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2 sm:gap-y-6">

            {facultyFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group flex items-start gap-3 transition duration-300"
                >

                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full transition duration-300 group-hover:scale-110 ${
                      feature.orange
                        ? "bg-[#E2F1FF] text-[#00A0E3]"
                        : "bg-[#E2F1FF] text-[#204B86]"
                    }`}
                  >
                    <Icon size={25} strokeWidth={2.3} />
                  </div>

                  {/* Text */}
                  <div className="pt-1">

                    <h3 className="text-sm font-bold text-[#204B86] sm:text-[15px]">
                      {feature.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-[13px]">
                      {feature.description}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}
