
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import {
  Users,
  BookOpen,
  Trophy,
  Building2,
  MapPin,
  GraduationCap,
  ArrowRight,
  Target,
} from "lucide-react";

import { getAbout } from "@/services/aboutApi";
import { API_BASE_URL } from "@/config/constants";
import { Card, CardContent } from "@/components/ui/card";

// =====================================
// ABOUT DATA TYPE
// =====================================

interface AboutData {
  id?: number;
  school_name: string;
  quote: string;
  content: string;
  vision: string;
  mission: string;
  school_photo: string;
}

export default function AboutUs() {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  // =====================================
  // FETCH ABOUT DATA
  // =====================================

  const fetchAbout = async () => {
    try {
      const res = await getAbout();
      const responseData = res.data?.data ?? res.data;
      setAbout(responseData || null);
    } catch (error) {
      console.error("Failed to fetch About details:", error);
      setAbout(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbout();
  }, []);

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-[#F5F9FF]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DCEEFF] border-t-[#00A0E3]" />
          <p className="mt-3 text-sm font-medium text-[#204B86]">
            Loading About Us...
          </p>
        </div>
      </div>
    );
  }

  // =====================================
  // NO ABOUT DATA
  // =====================================

  if (!about) {
    return (
      <div className="flex min-h-[300px] items-center justify-center bg-[#F5F9FF]">
        <p className="text-[#204B86]">
          About information is not available.
        </p>
      </div>
    );
  }

  // =====================================
  // STATISTICS
  // =====================================

  const stats = [
    {
      icon: Users,
      end: 1989,
      desc: "Establishment",
    },
    {
      icon: BookOpen,
      end: 1995,
      desc: "Introduction of Montessori Method",
    },
    {
      icon: Trophy,
      end: 2023,
      desc: "Introduction of CBSE",
    },
    {
      icon: Building2,
      end: 2025,
      desc: "Introducing Residential School",
    },
  ];

  // =====================================
  // SCHOOL IMAGE URL
  // =====================================

  const schoolImage = about.school_photo
    ? `${API_BASE_URL}/files/${encodeURIComponent(
        about.school_photo
      )}`
    : "";

  // =====================================
  // UI
  // =====================================

  return (
    <div className="overflow-hidden bg-white text-slate-800">

      {/* ================= HERO SECTION ================= */}

      <section className="relative h-[180px] overflow-hidden bg-[#204B86] sm:h-[220px] md:h-[260px] lg:h-[300px]">
        <img
          src="/school.webp"
          alt="School Campus"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.65 }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#102C60]/90 via-[#204B86]/55 to-transparent" />

        <div className="relative z-10 flex h-full flex-col justify-center px-6 sm:px-10 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <div className="mb-2 flex items-center gap-2">
              <MapPin className="text-[#00A0E3]" size={15} />
              <span className="text-xs uppercase tracking-[0.2em] text-white/80">
                Vidyanagar, Peraje, Mani
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
              About Us
            </h1>

            <div className="mt-3 h-1 w-16 rounded-full bg-[#00A0E3]" />

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/85 sm:text-base">
              {about.quote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FBFF] to-[#F0F7FF] px-4 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-12 md:px-10 lg:px-12">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#00A0E3]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* IMAGE FIRST ON MOBILE */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-1 mb-8 w-full px-2 pb-2 pt-2 sm:px-3 lg:float-left lg:mb-5 lg:mr-9 lg:w-[48%]"
          >
            <div className="absolute left-0 top-0 h-16 w-28 rounded-tl-2xl border-l-[8px] border-t-[8px] border-[#00A0E3]" />

            <div className="absolute bottom-0 right-0 h-16 w-28 rounded-br-2xl border-b-[8px] border-r-[8px] border-[#00A0E3]" />

            <div className="relative z-10 h-[260px] overflow-hidden rounded-2xl border-[4px] border-white bg-[#EAF4FF] shadow-[0_12px_30px_rgba(32,75,134,0.18)] sm:h-[340px] lg:h-[300px] xl:h-[340px]">
              {schoolImage ? (
                <img
                  src={schoolImage}
                  alt="School campus"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="h-full w-full rounded-xl object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-[#204B86]">
                  <GraduationCap size={50} />
                </div>
              )}
            </div>
          </motion.div>

          {/* ABOUT CONTENT - AFTER IMAGE ON MOBILE */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2"
          >
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[3px] w-8 rounded-full bg-[#00A0E3]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#204B86]">
                About Us
              </span>
            </div>

            <h2 className="mb-4 text-2xl font-extrabold leading-tight text-[#10488D] sm:text-3xl lg:text-[34px]">
              {about.school_name || "Our Educational Institution"}
            </h2>

            {about.quote && (
              <p className="mb-2 text-lg font-semibold leading-7 text-[#00A0E3] sm:text-2xl">
                {about.quote}
              </p>
            )}

            <p className="max-w-full text-justify text-sm leading-7 text-slate-600 sm:text-[15px] sm:leading-8">
              {about.content}
            </p>
          </motion.div>

          {/* CLEAR FLOAT BEFORE STATISTICS */}

          <div className="clear-both" />

          {/* STATISTICS */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-8 w-full"
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#07539A] to-[#073D79] px-3 py-5 shadow-[0_12px_30px_rgba(7,61,121,0.2)] sm:px-4 sm:py-7 lg:px-3 lg:py-8">
              <div className="grid grid-cols-2 sm:grid-cols-4">
                {stats.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.desc}
                      className={`
                        flex min-w-0 flex-col items-center justify-start
                        px-2 py-4 text-center
                        sm:px-2 sm:py-3
                        ${index % 2 === 0 ? "border-r border-white/20 sm:border-r-0" : ""}
                        ${index < 2 ? "border-b border-white/20 sm:border-b-0" : ""}
                        ${index !== 3 ? "sm:border-r sm:border-white/20" : ""}
                      `}
                    >
                      <div className="flex h-11 w-full items-center justify-center sm:h-12">
                        <Icon
                          size={34}
                          strokeWidth={2.4}
                          className="shrink-0 text-[#00A0E3]"
                        />
                      </div>

                      <h3 className="mt-2 flex h-9 items-center justify-center whitespace-nowrap text-xl font-extrabold leading-none text-white sm:text-xl lg:text-2xl">
                        {item.end}
                      </h3>

                      <p className="mt-2 flex min-h-[42px] w-full items-start justify-center text-center text-[11px] font-semibold leading-[1.4] text-white sm:min-h-[48px] sm:text-xs lg:text-[13px]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}

      <section className="bg-[#F8FBFF] px-4 pb-8 pt-2 sm:px-6 sm:pb-10 sm:pt-3 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-5 md:grid-cols-2">

            {/* MISSION */}

            <Card className="group relative h-full overflow-hidden rounded-2xl border border-[#00A0E3]/20 bg-white shadow-sm transition duration-300 hover:shadow-lg">
              <CardContent className="relative flex h-full flex-col p-5 sm:p-7 lg:p-8">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#00A0E3]/5 transition group-hover:scale-110" />

                <div className="relative">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#00A0E3] sm:h-12 sm:w-12">
                      <Target size={24} />
                    </div>

                    <h3 className="text-lg font-extrabold text-[#204B86] sm:text-xl">
                      Our Mission
                    </h3>
                  </div>

                  <p className="break-words text-left text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                    {about.mission || "No mission available"}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* VISION */}

            <Card className="group relative h-full overflow-hidden rounded-2xl border border-[#204B86]/15 bg-white shadow-sm transition duration-300 hover:shadow-lg">
              <CardContent className="relative flex h-full flex-col p-5 sm:p-7 lg:p-8">
                <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#204B86]/5 transition group-hover:scale-110" />

                <div className="relative">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#204B86] sm:h-12 sm:w-12">
                      <GraduationCap size={24} />
                    </div>

                    <h3 className="text-lg font-extrabold text-[#204B86] sm:text-xl">
                      Our Vision
                    </h3>
                  </div>

                  <p className="break-words text-left text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                    {about.vision || "No vision available"}
                  </p>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#204B86] to-[#087BC1] px-4 py-10 text-center text-white sm:py-14 md:py-16">
        <div className="pointer-events-none absolute -left-20 -top-32 h-72 w-72 rounded-full bg-[#00A0E3]/25 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white">
            <GraduationCap size={15} />
            Begin Your Journey
          </span>

          <h2 className="mb-3 mt-4 text-2xl font-extrabold sm:text-3xl">
            Join Our Community
          </h2>

          <p className="mx-auto mb-6 max-w-md px-2 text-sm leading-6 text-white/80 sm:text-base">
            Be part of a journey that transforms knowledge into success.
          </p>

          <button
            type="button"
            onClick={() => (window.location.href = "/admissions")}
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#204B86] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#EAF4FF] hover:shadow-xl"
          >
            Explore Admissions

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </button>
        </motion.div>
      </section>

    </div>
  );
}
