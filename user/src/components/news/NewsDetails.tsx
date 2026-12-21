import { useEffect, useState } from "react";

import {
  ArrowLeft,
  CalendarDays,
  User,
  Folder,
  Play,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { API_BASE_URL } from "@/config/constants";
import { getNewsById } from "@/services/newsApi";

interface Props {
  news: any;
  relatedNews?: any[];
  onBack: () => void;
  onSelectNews: (news: any) => void;
}

// ================= YOUTUBE VIDEO URL =================

const getYouTubeEmbedUrl = (url: string): string | null => {
  try {
    const parsedUrl = new URL(url);

    if (
      parsedUrl.hostname === "youtu.be" ||
      parsedUrl.hostname.endsWith(".youtu.be")
    ) {
      const videoId = parsedUrl.pathname.slice(1);

      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : null;
    }

    if (
      parsedUrl.hostname === "youtube.com" ||
      parsedUrl.hostname.endsWith(".youtube.com") ||
      parsedUrl.hostname === "youtube-nocookie.com"
    ) {
      const videoId = parsedUrl.searchParams.get("v");

      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}`;
      }

      if (parsedUrl.pathname.startsWith("/embed/")) {
        return url;
      }

      if (parsedUrl.pathname.startsWith("/shorts/")) {
        const id = parsedUrl.pathname.split("/")[2];

        return id
          ? `https://www.youtube.com/embed/${id}`
          : null;
      }
    }

    return null;
  } catch {
    return null;
  }
};

// ================= NEWS DETAILS =================

const NewsDetails = ({
  news,
  relatedNews = [],
  onBack,
  onSelectNews,
}: Props) => {

  const [storedNews, setStoredNews] = useState<any>(news);

  const [videoLoading, setVideoLoading] = useState(false);

  // ================= FETCH STORED NEWS =================

  useEffect(() => {
    let active = true;

    setStoredNews(news);

    const fetchNewsDetails = async () => {
      if (!news?.id) return;

      try {
        setVideoLoading(true);

        const response = await getNewsById(news.id);

        if (active && response.data) {
          setStoredNews(response.data);
        }
      } catch (error) {
        console.error(
          "Failed to fetch news details:",
          error
        );
      } finally {
        if (active) {
          setVideoLoading(false);
        }
      }
    };

    fetchNewsDetails();

    return () => {
      active = false;
    };
  }, [news?.id]);

  // ================= VIDEO DATA =================

  const videoUrl =
    storedNews?.video_url?.trim() || "";

const youtubeUrl = videoUrl
  ? `${getYouTubeEmbedUrl(videoUrl) || ""}${
      getYouTubeEmbedUrl(videoUrl)?.includes("?") ? "&" : "?"
    }autoplay=1&mute=1&playsinline=1`
  : null;
  // ================= IMAGE URL =================

  const imageUrl = storedNews?.banner_image
    ? `${API_BASE_URL}/files/${encodeURIComponent(
        storedNews.banner_image
      )}`
    : "/placeholder-image.jpg";

  // ================= PARAGRAPHS =================

  const paragraphs =
    storedNews?.paragraphs ||
    news?.paragraphs ||
    [];


  return (
 <div className="w-full min-w-0 max-w-none overflow-x-hidden px-0 pb-8 pt-0">
  <div className="w-full min-w-0 max-w-none">
     <div className="w-full px-2 sm:px-3">
  {/* Back button */}
  <Button
    variant="outline"
    onClick={onBack}
    className="mt-4 border-[#204B86] text-[#204B86] transition-all hover:bg-[#204B86] hover:text-white"
  >
    <ArrowLeft className="mr-2 h-4 w-4" />
    Back
  </Button>

  {/* Breadcrumb */}
  <div className="mt-4 text-sm text-slate-500">
    Home <span className="mx-2">›</span> News
    <span className="mx-2">›</span>
    <span className="font-medium text-[#00A0E3]">
      {storedNews?.category}
    </span>
  </div>
</div>

        {/* ================= MAIN ARTICLE ================= */}
<Card className="mt-4 w-full min-w-0 max-w-none overflow-hidden rounded-none border-0 !bg-white !text-[#14284B] shadow-none">
<div className="w-full bg-white px-3 pb-8 pt-5 sm:px-4 md:px-5 md:pb-10">

            {/* ================= TITLE ================= */}

            <h1 className="text-2xl font-bold leading-tight text-[#14284B] md:text-4xl lg:text-4xl">
              {storedNews?.title}
            </h1>

            {/* ================= META INFORMATION ================= */}

            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#D7EAFB] pb-6 text-sm text-slate-500">

              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#00A0E3]" />

                <span>
                  {storedNews?.news_date || storedNews?.date}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#00A0E3]" />

                <span>Admin</span>
              </div>

              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4 text-[#00A0E3]" />

                <span>{storedNews?.category}</span>
              </div>

            </div>

{/* ================= IMAGE + VIDEO SECTION ================= */}

<div
  className={`mt-6 grid grid-cols-1 gap-5 ${
    videoUrl ? "lg:grid-cols-2" : "lg:grid-cols-1"
  }`}
>
  {/* LEFT - FEATURED IMAGE */}

  <div className="h-[280px] w-full sm:h-[350px] lg:h-[400px]">
    <div className="h-full w-full overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white p-1.5 shadow-md">
      <img
        src={imageUrl}
        alt={storedNews?.title || "News image"}
        onError={(e) => {
          e.currentTarget.src = "/placeholder-image.jpg";
        }}
        className="h-full w-full rounded-xl object-cover"
      />
    </div>
  </div>

  {/* RIGHT - EVENT VIDEO */}

  {videoUrl && (
    <div className="h-[280px] w-full sm:h-[350px] lg:h-[400px]">
      <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#D7EAFB] bg-white shadow-md">

        {/* HEADER */}

        <div className="flex shrink-0 items-center gap-2 bg-gradient-to-r from-[#204B86] to-[#00A0E3] px-4 py-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/20">
            <Play size={16} className="fill-white text-white" />
          </div>

          <h3 className="text-sm font-bold text-white sm:text-base">
            Event Video
          </h3>
        </div>

        {/* VIDEO */}

        <div className="flex min-h-0 flex-1 items-center justify-center bg-[#EAF5FF] p-2 sm:p-3">
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#14284B]">
            {youtubeUrl ? (
          <iframe
  src={youtubeUrl}
  title={`${storedNews?.title} video`}
  className="absolute inset-0 h-full w-full"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  referrerPolicy="strict-origin-when-cross-origin"
  allowFullScreen
/>
            ) : (
            <video
  src={videoUrl}
  autoPlay
  muted
  loop
  controls
  playsInline
  preload="auto"
  className="absolute inset-0 h-full w-full object-contain"
>
  Your browser does not support video playback.
</video>
            )}
          </div>
        </div>

        {/* FOOTER */}


      </div>
    </div>
  )}
</div>
            {/* ================= ARTICLE CONTENT ================= */}

            <div className="mt-7 space-y-3 text-justify text-base leading-6 text-slate-700">

              {paragraphs.map(
                (para: string, index: number) => (

                  <p
                    key={index}
                    className="mb-5 leading-8 text-slate-700"
                  >
                    {para}
                  </p>

                )
              )}

            </div>

          </div>

        </Card>

        {/* ================= RELATED NEWS ================= */}

        <div className="mt-10 w-full">

          {/* SECTION HEADER */}

          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="text-2xl font-bold text-[#204B86] md:text-3xl">
                Related News
              </h2>

              <div className="mt-2 h-1 w-20 rounded-full bg-gradient-to-r from-[#204B86] to-[#00A0E3]" />

            </div>

            {/* VIEW ALL */}

            <Button
              variant="outline"
              onClick={() => {
                onBack();

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="w-full border-[#204B86] text-[#204B86] transition-all hover:bg-[#204B86] hover:text-white sm:w-auto"
            >
              View All News
            </Button>

          </div>

          {/* RELATED NEWS GRID */}

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">

            {relatedNews.length > 0 ? (

              relatedNews.map(
                (item: any, index: number) => (

                  <Card
                    key={item.id ?? index}
                    onClick={() => {
                      onSelectNews(item);

                      window.scrollTo({
                        top: 0,
                        behavior: "smooth",
                      });
                    }}
                    className="h-full cursor-pointer overflow-hidden rounded-xl border border-[#D7EAFB] !bg-white !text-[#14284B] p-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00A0E3]/50 hover:shadow-lg"
                  >

                    {/* IMAGE */}

                    <div className="relative overflow-hidden">

                      <img
                        src={
                          item.banner_image
                            ? `${API_BASE_URL}/files/${encodeURIComponent(
                                item.banner_image
                              )}`
                            : "/placeholder-image.jpg"
                        }
                        alt={item.title}
                        className="h-[140px] w-full object-cover transition duration-500 hover:scale-105"
                      />

                      {/* CATEGORY */}

                      <div className="absolute left-2 top-2 rounded-full border border-white/30 bg-[#204B86]/90 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                        {item.category || "NEWS"}
                      </div>

                    </div>

                    {/* CONTENT */}

                    <div className="flex h-[170px] flex-col bg-white p-3">

                      {/* TITLE */}

                      <h2 className="line-clamp-3 min-h-[60px] text-sm font-bold leading-5 text-[#14284B]">
                        {item.title}
                      </h2>

                      {/* DESCRIPTION */}

                      <p className="line-clamp-2 text-xs leading-5 text-slate-600">
                        {item.description || item.content}
                      </p>

                      {/* FOOTER */}

                      <div className="mt-auto flex items-center justify-between pt-4 text-[11px]">

                        <div className="flex items-center gap-1 text-slate-500">

                          <CalendarDays
                            size={12}
                            className="text-[#00A0E3]"
                          />

                          <span>
                            {item.news_date || item.date}
                          </span>

                        </div>

                        <span className="font-semibold text-[#204B86] transition-colors hover:text-[#00A0E3]">
                          Read More
                        </span>

                      </div>

                    </div>

                  </Card>

                )
              )

            ) : (

              <div className="col-span-full py-8 text-center text-slate-500">
                No Related News Available
              </div>

            )}

          </div>

        </div>

      </div>

    </div>
  );
};

export default NewsDetails;