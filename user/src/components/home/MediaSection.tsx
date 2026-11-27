import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Images,
  PlayCircle,
  Video,
} from "lucide-react";

import { getVideos } from "@/services/videoApi";
import { getSliderImages } from "@/services/sliderApi";
import { API_BASE_URL } from "@/config/constants";

const getYouTubeVideoId = (url: string = ""): string => {
  try {
    const parsed = new URL(url);

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }

    if (
      parsed.hostname.includes("youtube.com") ||
      parsed.hostname.includes("youtube-nocookie.com")
    ) {
      return (
        parsed.searchParams.get("v") ||
        parsed.pathname.match(/\/(?:embed|shorts|live)\/([^/]+)/)?.[1] ||
        ""
      );
    }
  } catch {
    return "";
  }

  return "";
};

const getYouTubeEmbedUrl = (url: string = "") => {
  const id = getYouTubeVideoId(url);

  return id
    ? `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=1&rel=0&playsinline=1`
    : "";
};

// const getVideoThumbnail = (url: string = "") => {
//   const id = getYouTubeVideoId(url);

//   return id
//     ? `https://img.youtube.com/vi/${id}/mqdefault.jpg`
//     : "";
// };

const getImageUrl = (filename: string = "") => {
  return filename
    ? `${API_BASE_URL}/files/${encodeURIComponent(filename)}`
    : "";
};

export default function MediaSection() {
  const [videos, setVideos] = useState<any[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [videoRes, sliderRes] = await Promise.all([
          getVideos(),
          getSliderImages(),
        ]);

        const activeVideos = (
          Array.isArray(videoRes.data) ? videoRes.data : []
        ).filter(
          (item: any) =>
            item.status === "Active" &&
            getYouTubeVideoId(item.video)
        );

        const activeImages = (
          Array.isArray(sliderRes.data) ? sliderRes.data : []
        ).filter(
          (item: any) =>
            item.status === "Active" && item.slider_image
        );

        setVideos(activeVideos);
        setImages(activeImages);
      } catch (error) {
        console.error("Failed to load campus media:", error);
      }
    };

    fetchData();
  }, []);

  const currentVideo = videos[activeVideoIndex];
  const currentImage = images[activeImageIndex];

  // Video navigation
  const changeVideo = (direction: number) => {
    if (videos.length < 2) return;

    setActiveVideoIndex(
      (previous) =>
        (previous + direction + videos.length) % videos.length
    );
  };

  // Gallery navigation
  const changeImage = (direction: number) => {
    if (images.length < 2) return;

    setActiveImageIndex(
      (previous) =>
        (previous + direction + images.length) % images.length
    );
  };

  // Automatically slide gallery images every 4 seconds
  useEffect(() => {
    if (images.length < 2) return;

    const interval = window.setInterval(() => {
      setActiveImageIndex(
        (previous) => (previous + 1) % images.length
      );
    }, 4000);

    return () => window.clearInterval(interval);
  }, [images.length]);

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#EAF4FF] via-[#F8FBFF] to-white px-3 pb-3 pt-4 sm:px-5 sm:pt-5 sm:pb-4 lg:px-8 lg:pt-6">

      {/* School building background at the top */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[230px] overflow-hidden sm:h-[270px] lg:h-[300px]">
        <img
          src="/school.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center sm:object-[center_40%]"
        />

        {/* Light overlay for readable heading */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#EAF4FF]/95 via-[#EAF4FF]/80 to-white/25" />

        {/* Fade into the section background */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-[#EAF4FF]/15 to-[#F8FBFF]" />
      </div>

      {/* Background accents */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -left-28 top-20 h-64 w-64 rounded-full bg-[#00A0E3]/15 blur-[90px]" />

        <div className="absolute -right-28 top-24 h-72 w-72 rounded-full bg-[#204B86]/10 blur-[100px]" />

        {/* Small decorative dots */}
        <div className="absolute right-5 top-8 grid grid-cols-6 gap-2 opacity-30 sm:right-12 sm:top-10">
          {Array.from({ length: 24 }).map((_, index) => (
            <span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-[#00A0E3]"
            />
          ))}
        </div>
      </div>


      {/* Video and Gallery panels */}
      <div className="relative z-10 mx-auto grid max-w-[1600px] grid-cols-1 items-start gap-4 sm:gap-5 lg:grid-cols-2 lg:gap-6">

        {/* Campus Videos */}
       <article className="relative isolate overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_12px_30px_rgba(29,71,133,0.22)] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(29,71,133,0.28)] sm:p-3">


{/* RESPONSIVE BLUE CURVED BACKGROUND */}
<div className="pointer-events-none absolute left-0 top-0 z-0 h-[230px] w-full overflow-hidden">
  <svg
    viewBox="0 0 600 230"
    preserveAspectRatio="none"
    className="h-full w-full"
  >
    <path
      d="M0 0 H600 V220 C480 220 420 130 300 130 C180 130 120 220 0 220 Z"
      fill="#204B86"
    />
  </svg>
</div>
 
    {/* Video heading */}
         <div className="relative z-10 mb-2.5 flex items-center gap-3 px-1 py-1 sm:mb-3">
                   <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00A0E3] text-white shadow-sm">
              <PlayCircle size={23} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-base font-extrabold text-white sm:text-lg">
                Campus Videos
              </h3>

              <p className="text-xs text-blue-100 sm:text-sm">
                Life and activities at our school
              </p>
            </div>

            {currentVideo && (
              <a
                href={currentVideo.video}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-white transition hover:text-sky-200 sm:text-sm"
              >
                Watch All
                <ArrowRight size={16} />
              </a>
            )}
          </div>

          {/* Main video player */}
         <div className="relative z-10 overflow-hidden rounded-xl bg-[#102C60] ring-1 ring-white/20">
              {currentVideo ? (
              <div className="aspect-video w-full">
                <iframe
                  key={currentVideo.id || currentVideo.video}
                  src={getYouTubeEmbedUrl(currentVideo.video)}
                  title="Balavikasa campus video"
                  className="h-full w-full border-0"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  loading="eager"
                />
              </div>
            ) : (
              <div className="flex aspect-video items-center justify-center text-sm text-white/80">
                <Video className="mr-2" size={20} />
                No videos available
              </div>
            )}

            {/* Previous and next video buttons */}
            {videos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous video"
                  onClick={() => changeVideo(-1)}
                  className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#204B86] shadow-md transition hover:bg-[#00A0E3] hover:text-white sm:left-3 sm:h-9 sm:w-9"
                >
                  <ChevronLeft size={21} />
                </button>

                <button
                  type="button"
                  aria-label="Next video"
                  onClick={() => changeVideo(1)}
                  className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#204B86] shadow-md transition hover:bg-[#00A0E3] hover:text-white sm:right-3 sm:h-9 sm:w-9"
                >
                  <ChevronRight size={21} />
                </button>

                <span className="absolute bottom-2 right-2 rounded-full bg-[#102C60]/80 px-2.5 py-1 text-[11px] font-semibold text-white">
                  {activeVideoIndex + 1} / {videos.length}
                </span>
              </>
            )}
          </div>
        </article>

        {/* Campus Gallery */}
       
{/* Campus Gallery */}
  <article className="relative isolate overflow-hidden rounded-2xl bg-white p-2.5 shadow-[0_12px_30px_rgba(29,71,133,0.22)] transition-shadow duration-300 hover:shadow-[0_18px_42px_rgba(29,71,133,0.28)] sm:p-3">

{/* CURVED BLUE BACKGROUND */}

{/* RESPONSIVE BLUE CURVED BACKGROUND */}
<div className="pointer-events-none absolute left-0 top-0 z-0 h-[230px] w-full overflow-hidden">
  <svg
    viewBox="0 0 600 230"
    preserveAspectRatio="none"
    className="h-full w-full"
  >
    <path
      d="M0 0 H600 V220 C480 220 420 130 300 130 C180 130 120 220 0 220 Z"
      fill="#204B86"
    />
  </svg>
</div>


{/* Gallery heading - consistent sizing on all screens */}
<div className="relative z-10 mb-3 flex items-center gap-3 px-1 py-1">

  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#00A0E3] text-white shadow-sm">
    <Images size={22} />
  </div>

  <div className="min-w-0 flex-1">
    <h3 className="text-base font-extrabold text-white">
      Campus Gallery
    </h3>

    <p className="text-xs text-blue-100">
      Memories and moments from our campus
    </p>
  </div>

  {images.length > 0 && (
    <button
      type="button"
      onClick={() => changeImage(1)}
      disabled={images.length < 2}
      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-white disabled:opacity-40"
    >
      View All
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00A0E3] text-white">
        <ArrowRight size={15} />
      </span>
    </button>
  )}
</div>

  {/* MAIN GALLERY IMAGE */}
  <div className="group relative aspect-video overflow-hidden rounded-xl bg-[#EAF4FF] ring-1 ring-white/20">

    {currentImage ? (
      <img
        key={currentImage.id || currentImage.slider_image}
        src={getImageUrl(currentImage.slider_image)}
        alt="Balavikasa school campus"
        className="h-full w-full object-cover transition duration-500"
      />
    ) : (
      <div className="flex h-full items-center justify-center text-sm text-slate-500">
        No gallery images available
      </div>
    )}

    {/* PREVIOUS AND NEXT BUTTONS */}
    {images.length > 1 && (
      <>
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => changeImage(-1)}
          className="absolute left-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#204B86] shadow-md transition hover:bg-[#00A0E3] hover:text-white sm:left-3 sm:h-9 sm:w-9"
        >
          <ChevronLeft size={22} />
        </button>

        <button
          type="button"
          aria-label="Next photo"
          onClick={() => changeImage(1)}
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/70 bg-white/95 text-[#204B86] shadow-md transition hover:bg-[#00A0E3] hover:text-white sm:right-3 sm:h-9 sm:w-9"
        >
          <ChevronRight size={22} />
        </button>

        <span className="absolute bottom-2 right-2 rounded-full bg-[#102C60]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
          {activeImageIndex + 1} / {images.length}
        </span>
      </>
    )}
  </div>
</article>

      </div>
    </section>
  );
}
