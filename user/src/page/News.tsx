
import React, { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";

import NewsList from "@/components/news/NewsList";
import NewsDetails from "@/components/news/NewsDetails";

import { getNews } from "@/services/newsApi";
import { getNewsCategory } from "@/services/newsCategoryApi";

interface NewsCategory {
  id: number;
  news_category_name: string;
}

const News: React.FC = () => {
  const [categories, setCategories] = useState<NewsCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [newsData, setNewsData] = useState<any[]>([]);
  const [selectedNews, setSelectedNews] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // FETCH NEWS CATEGORIES
  const fetchCategories = async () => {
    try {
      const res = await getNewsCategory();
      setCategories(res.data);
    } catch (error) {
      console.log("Category Error:", error);
    }
  };

  // FETCH NEWS
  const fetchNews = async () => {
    try {
      const res = await getNews();

      const formatted = res.data.map((item: any) => ({
        id: item.id,
        title: item.title,
        category: item.category,
        description: item.description,
        banner_image: item.banner_image,

        date: new Date(item.news_date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),

        paragraphs: item.paragraphs || [],
        content: (item.paragraphs || []).join("\n\n"),
      }));

      setNewsData(formatted);
    } catch (err) {
      console.log("News Fetch Error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
    fetchCategories();
  }, []);

  // LOADING
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm font-medium text-[#204B86]">
        <div className="flex items-center gap-3">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#D7EAFB] border-t-[#00A0E3]" />
          Loading News...
        </div>
      </div>
    );
  }

  // FILTER NEWS
  const filteredNews =
    selectedCategory === "All"
      ? newsData
      : newsData.filter(
          (item) => item.category === selectedCategory
        );

  
    return (
<div
  className={
    selectedNews
      ? "w-full min-w-0 px-3 sm:px-4 lg:px-5"
      : "m-0 w-full min-w-0 max-w-none px-3 sm:px-4 lg:px-5"
  }
>

      {!selectedNews && (
        <>
          {/* NEWS HEADER */}
          
{/* NEWS HEADER */}
<div className="relative mb-6 overflow-hidden rounded-2xl border border-[#00A0E3]/10 bg-gradient-to-r from-[#204B86] via-[#24558F] to-[#00A0E3] px-5 py-6 text-white shadow-md sm:px-8">

  {/* EXISTING DECORATIVE CIRCLES */}
  <div className="pointer-events-none absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/10" />
  <div className="pointer-events-none absolute -bottom-16 right-32 h-36 w-36 rounded-full bg-white/10" />

  {/* RIGHT SIDE NEWSPAPER ILLUSTRATION */}
  <div className="pointer-events-none absolute right-10 top-1/2 hidden -translate-y-1/2 sm:block">

    <div className="relative flex h-32 w-48 items-center justify-center">

      {/* Newspaper Icon */}
      <Newspaper
        className="h-28 w-28 rotate-[-8deg] text-white/25"
        strokeWidth={1}
      />

      {/* Decorative Lines */}
      <div className="absolute right-0 top-3 h-2 w-2 rounded-full bg-white/30" />
      <div className="absolute right-5 top-10 h-2 w-2 rounded-full bg-white/20" />
      <div className="absolute bottom-1 left-5 h-2 w-2 rounded-full bg-white/20" />

    </div>
  </div>

  {/* LEFT CONTENT */}
  <div className="relative z-10 flex items-center gap-4">

    {/* ICON */}
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 shadow-sm backdrop-blur-sm">
      <Newspaper className="h-7 w-7 text-white" />
    </div>

    {/* TITLE */}
    <div>
      <h1 className="text-xl font-bold sm:text-2xl">
        News & Updates
      </h1>

      <p className="mt-1 text-sm text-blue-100">
        Latest News, Events & Announcements
      </p>
    </div>

  </div>
</div>


          {/* NEWS CATEGORIES */}
          <div className="sticky top-0 z-40 mb-5 border-b border-[#D7EAFB] bg-white/95 backdrop-blur-md">

            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex min-w-max items-center justify-center gap-2 px-3 py-2">

                {/* ALL NEWS */}
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`my-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    selectedCategory === "All"
                      ? "border-[#204B86] bg-[#204B86] text-white shadow-md"
                      : "border-[#D7EAFB] bg-[#EAF4FF] text-[#204B86] hover:border-[#00A0E3] hover:bg-[#204B86] hover:text-white"
                  }`}
                >
                  All News
                </button>

                {/* CATEGORY BUTTONS */}
                {categories.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(category.news_category_name)
                    }
                    className={`my-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category.news_category_name
                        ? "border-[#204B86] bg-[#204B86] text-white shadow-md"
                        : "border-[#D7EAFB] bg-[#EAF4FF] text-[#204B86] hover:border-[#00A0E3] hover:bg-[#204B86] hover:text-white"
                    }`}
                  >
                    {category.news_category_name}
                  </button>
                ))}

              </div>
            </div>
          </div>

          {/* NEWS LIST */}
          {filteredNews.length > 0 ? (
            <NewsList
              news={filteredNews}
              onSelect={(item) => {
                setSelectedNews(item);
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            />
          ) : (
            <div className="rounded-xl border border-[#D7EAFB] bg-[#F5FAFF] py-12 text-center">
              <Newspaper className="mx-auto mb-3 h-10 w-10 text-[#00A0E3]" />

              <h3 className="font-semibold text-[#204B86]">
                No News Available
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                No news found in this category.
              </p>
            </div>
          )}
        </>
      )}

      {/* NEWS DETAILS */}
      {selectedNews && (
        <NewsDetails
          news={selectedNews}
          relatedNews={newsData.filter(
            (item) =>
              item.id !== selectedNews.id &&
              item.category === selectedNews.category
          )}
          onBack={() => setSelectedNews(null)}
          onSelectNews={(item: any) => {
            setSelectedNews(item);
          }}
        />
      )}

    </div>
  );
};

export default News;
