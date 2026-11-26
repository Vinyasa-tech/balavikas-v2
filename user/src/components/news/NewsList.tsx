
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { API_BASE_URL } from "@/config/constants";
import { useState, useEffect } from "react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  content: string;
  date: string;
  banner_image: string;
  category?: string;
}

interface Props {
  news: NewsItem[];
  onSelect: (item: NewsItem) => void;
}

const formatDate = (dateString: string) => {
  if (!dateString) return { day: "", month: "", year: "" };

  let date: Date;
  const match = dateString.match(/^(\d{4})-(\d{2})-(\d{2})/);

  if (match) {
    date = new Date(
      Number(match[1]),
      Number(match[2]) - 1,
      Number(match[3])
    );
  } else {
    date = new Date(dateString);
  }

  if (isNaN(date.getTime())) {
    return { day: "", month: "", year: "" };
  }

  return {
    day: date.getDate().toString().padStart(2, "0"),
    month: date.toLocaleString("en-US", { month: "short" }),
    year: date.getFullYear().toString(),
  };
};

const NewsList = ({ news, onSelect }: Props) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(15);

  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerPage(15);
      } else if (window.innerWidth >= 1024) {
        setItemsPerPage(12);
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(9);
      } else {
        setItemsPerPage(6);
      }
      setCurrentPage(1);
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);

    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [news]);

  const totalPages = Math.ceil(news.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentNews = news.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="w-full min-w-0">
      {/* NEWS GRID */}
      <div className="grid w-full min-w-0 grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {currentNews.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="min-w-0"
          >
            <Card
              onClick={() => onSelect(item)}
              className="flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-[#D7EAFB] !bg-white !text-[#14284B] p-0 shadow-sm transition-all duration-300 hover:border-[#00A0E3]/50 hover:shadow-lg"
            >
              {/* IMAGE */}
              <div className="relative h-[115px] w-full overflow-hidden sm:h-[145px] md:h-[150px] lg:h-[160px]">
                <img
                  src={
                    item.banner_image
                      ? `${API_BASE_URL}/files/${encodeURIComponent(item.banner_image)}`
                      : "/placeholder-image.jpg"
                  }
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* CATEGORY BADGE */}
                <div className="absolute bottom-0 right-0 z-10 max-w-[90%]">
                  <div
                    className="bg-white p-[2px]"
                    style={{
                      clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
                    }}
                  >
                    <div
                      className="bg-[#204B86] px-3 py-1.5 sm:px-5 sm:py-2"
                      style={{
                        clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
                      }}
                    >
                      <span className="block truncate whitespace-nowrap text-[9px] font-semibold text-white sm:text-xs md:text-[13px]">
                        {item.category || "NEWS"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* CONTENT */}
           <CardContent className="!m-0 flex min-w-0 flex-1 flex-col !bg-white !px-2.5 !pt-0 !pb-3 sm:!px-3 sm:!pt-0">
                {/* TITLE */}
<h2 className="!m-0 !mt-0 !pt-0 line-clamp-2 break-words text-[12px] font-bold leading-[17px] text-[#14284B] sm:text-sm sm:leading-5">
  {item.title}
</h2>

{/* DESCRIPTION */}
<p className="!mt-1 line-clamp-2 break-words text-[10px] leading-[15px] text-slate-600 sm:text-xs sm:leading-5">
  {item.description}
</p>
                {/* FOOTER */}
                <div className="mt-auto flex items-center justify-end pt-3 text-[10px] sm:text-[11px]">
                  <span className="font-semibold text-[#204B86] transition-colors hover:text-[#00A0E3]">
                    Read More →
                  </span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* EMPTY STATE */}
      {news.length === 0 && (
        <div className="py-10 text-center text-sm text-slate-500">
          No news available.
        </div>
      )}

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-2">
          {/* PREVIOUS */}
          <button
            onClick={() => {
              setCurrentPage((p) => Math.max(p - 1, 1));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={currentPage === 1}
            className="rounded-lg border border-[#D7EAFB] bg-white px-2.5 py-2 text-xs font-medium text-[#204B86] transition hover:border-[#204B86] hover:bg-[#204B86] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-sm"
          >
            Previous
          </button>

          {/* PAGE NUMBERS */}
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentPage(index + 1);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold transition sm:h-10 sm:w-10 sm:text-sm ${
                currentPage === index + 1
                  ? "bg-[#204B86] text-white shadow-md"
                  : "border border-[#D7EAFB] bg-white text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
              }`}
            >
              {index + 1}
            </button>
          ))}

          {/* NEXT */}
          <button
            onClick={() => {
              setCurrentPage((p) => Math.min(p + 1, totalPages));
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            disabled={currentPage === totalPages}
            className="rounded-lg border border-[#D7EAFB] bg-white px-2.5 py-2 text-xs font-medium text-[#204B86] transition hover:border-[#204B86] hover:bg-[#204B86] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 sm:px-4 sm:text-sm"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default NewsList;
