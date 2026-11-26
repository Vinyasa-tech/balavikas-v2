
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import { API_BASE_URL } from "@/config/constants";
import { getGalleryImages } from "@/services/galleryImageApi";

interface GalleryImage {
  id: number;
  title: string;
  gallery_category_name: string;
  image_url: string;
}

const Facilities = () => {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);

  useEffect(() => {
    const fetchGalleryImages = async () => {
      try {
        const response = await getGalleryImages();
        setGalleryImages(
          Array.isArray(response.data) ? response.data : []
        );
      } catch (error) {
        console.error("Failed to fetch gallery images:", error);
      }
    };

    fetchGalleryImages();
  }, []);

  return (
    <section className="relative isolate w-full overflow-hidden bg-gradient-to-br from-[#EAF4FF] via-white to-[#E0F2FE] px-3 py-8 sm:px-6 sm:py-10 lg:py-12">

      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute -left-24 -top-20 h-80 w-80 rounded-full bg-[#00A0E3]/15 blur-[110px]" />

        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#204B86]/15 blur-[120px]" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100/50 blur-[130px]" />

        {/* Decorative dots */}
        <div className="absolute right-8 top-10 grid grid-cols-6 gap-3 opacity-25 sm:right-16">
          {Array.from({ length: 30 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]"
            />
          ))}
        </div>

        {/* Bottom wave */}
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="absolute bottom-0 h-20 w-full opacity-40"
        >
          <path
            d="M0 90 C250 10 430 150 720 80 S1180 20 1440 90 L1440 150 L0 150Z"
            fill="#B9E2FA"
          />
        </svg>
      </div>

      {/* Heading */}
      <div className="relative z-10 mb-7 text-center sm:mb-9">

        <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#204B86] shadow-sm sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-[#00A0E3]" />
          Explore Our Campus
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-[#204B86] sm:text-4xl">
          Campus <span className="text-[#00A0E3]">Moments</span>
        </h2>

        <div className="mx-auto mt-3 h-1 w-20 rounded-full bg-gradient-to-r from-[#00A0E3] to-[#204B86]" />

        <p className="mx-auto mt-3 max-w-2xl px-2 text-sm text-slate-600 sm:text-base">
          Explore our campus facilities, vibrant spaces and memorable moments.
        </p>
      </div>

      {/* Gallery slider */}
      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-8">

        {/* Previous button */}
        <button
          type="button"
          className="spotlight-prev absolute -left-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#204B86] shadow-lg transition hover:scale-110 hover:bg-[#204B86] hover:text-white md:flex"
          aria-label="Previous image"
        >
          <ChevronLeft size={23} />
        </button>

        {/* Next button */}
        <button
          type="button"
          className="spotlight-next absolute -right-1 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-blue-100 bg-white text-[#204B86] shadow-lg transition hover:scale-110 hover:bg-[#204B86] hover:text-white md:flex"
          aria-label="Next image"
        >
          <ChevronRight size={23} />
        </button>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            nextEl: ".spotlight-next",
            prevEl: ".spotlight-prev",
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={galleryImages.length > 4}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            640: {
              slidesPerView: 2,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 22,
            },
          }}
          className="pb-5"
        >
          {galleryImages.length > 0 ? (
            galleryImages.map((item) => (
              <SwiperSlide key={item.id}>
                <div className="group relative h-[300px] overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-[0_8px_25px_rgba(32,75,134,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(32,75,134,0.18)] sm:h-[330px]">

                  {/* Image */}
                  <img
                    src={`${API_BASE_URL}/files/${encodeURIComponent(item.image_url)}`}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      console.error("Image failed:", item.image_url);
                      e.currentTarget.src = "/placeholder.png";
                    }}
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102C60]/90 via-[#102C60]/15 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" />

                  {/* Top accent */}
                  <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#00A0E3] to-[#204B86] opacity-0 transition duration-300 group-hover:opacity-100" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">

                    <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-sky-300">
                      {item.gallery_category_name}
                    </p>

                    <h3 className="line-clamp-2 text-xl font-bold leading-tight text-white sm:text-2xl">
                      {item.title}
                    </h3>

                    <div className="mt-3 h-1 w-10 rounded-full bg-[#00A0E3] transition-all duration-300 group-hover:w-20" />

                  </div>

                  {/* Border */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl border border-white/20" />

                </div>
              </SwiperSlide>
            ))
          ) : (
            <SwiperSlide>
              <div className="flex h-[300px] items-center justify-center rounded-2xl border border-dashed border-blue-200 bg-white/80">
                <p className="text-sm font-medium text-slate-500">
                  No Gallery Images Available
                </p>
              </div>
            </SwiperSlide>
          )}
        </Swiper>
      </div>

    

    </section>
  );
};

export default Facilities;
