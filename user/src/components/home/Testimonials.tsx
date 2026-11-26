
import { useEffect, useState } from "react";
import axios from "axios";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { API_BASE_URL } from "@/config/constants";

interface Testimonial {
  id: number;
  testimonial_name: string;
  testimonial_role: string;
  testimonial_description: string;
  testimonial_photo: string;
}

const LeadershipSection = () => {
  const [leaders, setLeaders] = useState<Testimonial[]>([]);
  const [selectedLeader, setSelectedLeader] =
    useState<Testimonial | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Fetch testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get(
          `${API_BASE_URL}/api/testimonials`
        );

        setLeaders(Array.isArray(res.data) ? res.data : []);
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };

    fetchTestimonials();
  }, []);

  // Keep the current index valid if data changes
  useEffect(() => {
    if (currentIndex >= leaders.length) {
      setCurrentIndex(0);
    }
  }, [leaders.length, currentIndex]);

  // Next slide
  const nextSlide = () => {
    if (leaders.length <= 1) return;

    setCurrentIndex((prev) => (prev + 1) % leaders.length);
  };

  // Previous slide
  const prevSlide = () => {
    if (leaders.length <= 1) return;

    setCurrentIndex(
      (prev) => (prev - 1 + leaders.length) % leaders.length
    );
  };

  // Automatic sliding
  useEffect(() => {
    if (leaders.length <= 1) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % leaders.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, [leaders.length]);

  // Determine card position
  const getCardPosition = (index: number) => {
    if (leaders.length === 1) return "center";

    const prevIndex =
      (currentIndex - 1 + leaders.length) % leaders.length;
    const nextIndex = (currentIndex + 1) % leaders.length;

    if (index === currentIndex) return "center";
    if (index === prevIndex) return "left";
    if (index === nextIndex) return "right";

    return "hidden";
  };

  const getPhotoUrl = (photo: string) =>
    `${API_BASE_URL}/files/${encodeURIComponent(photo)}`;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF4FF] via-[#F8FBFF] to-white py-7 sm:py-10">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-[#00A0E3]/15 blur-[150px]" />

        <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#204B86]/10 blur-[170px]" />

        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100/40 blur-[150px]" />

        <div className="absolute left-0 top-0 h-24 w-full bg-gradient-to-r from-[#00A0E3]/10 via-transparent to-[#204B86]/10" />

        {/* Decorative dots */}
        <div className="absolute right-8 top-10 grid grid-cols-5 gap-3 opacity-30 sm:right-16">
          {Array.from({ length: 25 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]"
            />
          ))}
        </div>
      </div>

      {/* Main container */}
    <div className="relative z-10 mx-auto w-full max-w-none px-0">

       
{/* Heading */}
<div className="relative z-10 mb-6 flex flex-col items-center text-center sm:mb-8">

  {/* Title */}
  <h2 className="relative block text-3xl font-extrabold tracking-tight text-[#204B86] sm:text-4xl">
    Testimonials

    <span className="absolute left-1/2 top-full mt-2 h-[3px] w-20 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />
  </h2>

  {/* Description */}
  <p className="mx-auto mt-6 max-w-2xl px-2 text-sm leading-6 text-slate-600 sm:text-base">
    Meet the visionary leaders whose dedication and guidance
    shape the future of our institution.
  </p>

</div>


        {/* Testimonial slider */}
        {leaders.length > 0 ? (
          <div className="relative mx-auto w-full max-w-[1250px]">
<div className="relative mx-auto flex min-h-[480px] w-full max-w-none items-center justify-center overflow-visible px-0 pt-16 pb-6 sm:min-h-[520px] sm:pt-20">      
              {leaders.map((leader, index) => {
                const position = getCardPosition(index);

                return (
                  <article
                    key={leader.id}
                    aria-hidden={position === "hidden"}
                    className={`
  absolute w-[255px] overflow-visible rounded-[26px]
  border border-blue-100 bg-white/95
  px-5 pb-5 pt-16
  shadow-[0_12px_35px_rgba(32,75,134,0.12)]
  backdrop-blur-sm
  transition-all duration-700 ease-in-out
  sm:w-[340px] sm:px-7 sm:pb-6 sm:pt-20
  lg:w-[380px]
 ${
  position === "center"
    ? "z-30 translate-x-0 scale-100 opacity-100"
    : position === "left"
    ? "z-20 -translate-x-[230px] scale-[0.78] opacity-50 sm:-translate-x-[310px] lg:-translate-x-[350px]"
    : position === "right"
    ? "z-20 translate-x-[230px] scale-[0.78] opacity-50 sm:translate-x-[310px] lg:translate-x-[350px]"
    : "pointer-events-none z-0 translate-x-0 scale-50 opacity-0"
}
`}
                  >
                    
{/* Profile image */}
<div className="absolute left-1/2 top-0 z-40 -translate-x-1/2 -translate-y-[50%]">
  <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-[#00A0E3] bg-white shadow-[0_5px_20px_rgba(0,160,227,0.25)] sm:h-32 sm:w-32 lg:h-36 lg:w-36">
    <img
      src={getPhotoUrl(leader.testimonial_photo)}
      alt={leader.testimonial_name}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover"
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src =
          "https://placehold.co/200x200/EAF4FF/204B86?text=Profile";
      }}
    />
  </div>
</div>

                    {/* Name */}
                    <h3 className="text-center text-lg font-bold text-[#204B86] sm:text-xl">
                      {leader.testimonial_name}
                    </h3>

                    {/* Role */}
                    <p className="mt-1 text-center text-sm font-semibold text-[#00A0E3] sm:text-base">
                      {leader.testimonial_role}
                    </p>

                    {/* Decorative divider */}
                    <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

                    {/* Description */}
                    <p className="mt-4 text-justify text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                      {leader.testimonial_description.length > 180
                        ? `${leader.testimonial_description.substring(0, 180)}...`
                        : leader.testimonial_description}
                    </p>

                    {/* Read More */}
                    <div className="mt-5 text-center">
                      <button
                        type="button"
                        onClick={() => setSelectedLeader(leader)}
                        className="rounded-full bg-[#204B86] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:bg-[#16396D] hover:shadow-lg"
                      >
                        Read More
                      </button>
                    </div>
                  </article>
                );
              })}

              {/* Previous button */}
              {leaders.length > 1 && (
                <button
  type="button"
  onClick={prevSlide}
  aria-label="Previous testimonial"
  className="absolute left-0 top-1/2 z-40 flex h-9 w-9
    -translate-y-1/2 items-center justify-center
    rounded-full border border-blue-100 bg-white
    text-[#204B86] shadow-lg transition
    hover:scale-110 hover:bg-[#204B86] hover:text-white
    sm:left-1 sm:h-11 sm:w-11"
>
  <ChevronLeft size={23} />
</button>
              )}

              {/* Next button */}
              {leaders.length > 1 && (
                <button
  type="button"
  onClick={nextSlide}
  aria-label="Next testimonial"
  className="absolute right-0 top-1/2 z-40 flex h-9 w-9
    -translate-y-1/2 items-center justify-center
    rounded-full border border-blue-100 bg-white
    text-[#204B86] shadow-lg transition
    hover:scale-110 hover:bg-[#204B86] hover:text-white
    sm:right-1 sm:h-11 sm:w-11"
>
  <ChevronRight size={23} />
</button>
              )}
            </div>

            {/* Slider dots */}
            {leaders.length > 1 && (
              <div className="mt-1 flex justify-center gap-2">
                {leaders.map((leader, index) => (
                  <button
                    key={leader.id}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={currentIndex === index ? "true" : undefined}
                    className={`
                      h-2.5 rounded-full transition-all duration-300
                      ${
                        currentIndex === index
                          ? "w-8 bg-[#204B86]"
                          : "w-2.5 bg-[#00A0E3]/30 hover:bg-[#00A0E3]"
                      }
                    `}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex h-64 items-center justify-center">
            <p className="text-slate-500">
              No testimonials available.
            </p>
          </div>
        )}
      </div>

      {/* Read More modal */}
      {selectedLeader && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102C60]/60 px-4 backdrop-blur-sm"
          onClick={() => setSelectedLeader(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="testimonial-modal-title"
            className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-blue-100 bg-gradient-to-b from-white to-[#F4F9FF] p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedLeader(null)}
              aria-label="Close testimonial"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xl text-[#204B86] transition hover:bg-[#204B86] hover:text-white"
            >
              ×
            </button>

            {/* Modal image */}
            <div className="flex justify-center">
              <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-[#00A0E3] shadow-lg">
                <img
                  src={getPhotoUrl(selectedLeader.testimonial_photo)}
                  alt={selectedLeader.testimonial_name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/200x200/EAF4FF/204B86?text=Profile";
                  }}
                />
              </div>
            </div>

            <h2
              id="testimonial-modal-title"
              className="mt-4 text-center text-2xl font-bold text-[#204B86]"
            >
              {selectedLeader.testimonial_name}
            </h2>

            <p className="mt-1 text-center font-semibold text-[#00A0E3]">
              {selectedLeader.testimonial_role}
            </p>

            <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

            <p className="mt-5 whitespace-pre-line break-words text-justify leading-7 text-slate-600">
              {selectedLeader.testimonial_description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default LeadershipSection;
