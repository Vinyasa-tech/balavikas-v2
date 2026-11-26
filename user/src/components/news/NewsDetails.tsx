
import {
  ArrowLeft,
  CalendarDays,
  User,
  Folder,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { API_BASE_URL } from "@/config/constants";

interface Props {
  news: any;
  relatedNews?: any[];
  onBack: () => void;
  onSelectNews: (news: any) => void;
}

const NewsDetails = ({
  news,
  relatedNews = [],
  onBack,
  onSelectNews,
}: Props) => {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-0 md:px-6">

        {/* BACK BUTTON */}
        <Button
          variant="outline"
          onClick={onBack}
          className="mt-4 border-[#204B86] text-[#204B86] transition-all hover:bg-[#204B86] hover:text-white"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>

        {/* BREADCRUMB */}
        <div className="mt-4 text-sm text-slate-500">
          Home
          <span className="mx-2">›</span>
          News
          <span className="mx-2">›</span>
          <span className="font-medium text-[#00A0E3]">
            {news.category}
          </span>
        </div>

        {/* MAIN ARTICLE */}
        <Card className="mt-4 overflow-hidden rounded-2xl border border-[#D7EAFB] !bg-white !text-[#14284B] shadow-lg">
          <div className="bg-white px-6 pb-8 pt-0 md:px-10 md:pb-10">

            {/* TITLE */}
            <h1 className="text-2xl font-bold leading-tight text-[#14284B] md:text-4xl lg:text-4xl">
              {news.title}
            </h1>

            {/* META INFORMATION */}
            <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-[#D7EAFB] pb-6 text-sm text-slate-500">

              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[#00A0E3]" />
                <span>{news.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-[#00A0E3]" />
                <span>Admin</span>
              </div>

              <div className="flex items-center gap-2">
                <Folder className="h-4 w-4 text-[#00A0E3]" />
                <span>{news.category}</span>
              </div>

            </div>

            {/* FEATURED IMAGE */}
            <div className="mx-auto mt-5 max-w-4xl overflow-hidden rounded-2xl border border-[#D7EAFB] shadow-md">
              <img
                src={
                  news.banner_image
                    ? `${API_BASE_URL}/files/${encodeURIComponent(
                        news.banner_image
                      )}`
                    : "/placeholder-image.jpg"
                }
                alt={news.title}
                className="h-[220px] w-full object-cover md:h-[320px] lg:h-[380px]"
              />
            </div>

            {/* ARTICLE CONTENT */}
            <div className="mt-6 space-y-3 text-justify text-base leading-6 text-slate-700">
              {news.paragraphs?.map(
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

        {/* RELATED NEWS */}
        <div className="mt-10">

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
              relatedNews.map((item: any, index: number) => (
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
                        <span>{item.date}</span>
                      </div>

                      <span className="font-semibold text-[#204B86] transition-colors hover:text-[#00A0E3]">
                        Read More
                      </span>

                    </div>
                  </div>
                </Card>
              ))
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
