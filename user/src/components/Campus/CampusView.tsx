
import { useEffect, useState } from "react";
import { MapPin, Images, X } from "lucide-react";
import campusImage from "/school.webp";
import { getGalleryCategory } from "@/services/galleryCategoryApi";
import { getGalleryImages } from "@/services/galleryImageApi";
import { API_BASE_URL } from "@/config/constants";

interface GalleryCategory {
  id: number;
  gallery_category_name: string;
}

interface GalleryImage {
  id: number;
  title: string;
  gallery_category_name: string;
  image_url: string;
  description: string;
}

const CampusView = () => {
  const [categories, setCategories] = useState<GalleryCategory[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [selectedItem, setSelectedItem] = useState<GalleryImage | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // FETCH CATEGORIES AND GALLERY IMAGES
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoryRes, imageRes] = await Promise.all([
          getGalleryCategory(),
          getGalleryImages(),
        ]);

        setCategories(
          Array.isArray(categoryRes.data) ? categoryRes.data : []
        );

        setGalleryImages(
          Array.isArray(imageRes.data) ? imageRes.data : []
        );
      } catch (error) {
        console.error("Failed to load campus gallery:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // GET IMAGES BY CATEGORY
  const getImagesByCategory = (categoryName: string) => {
    return galleryImages.filter(
      (item) => item.gallery_category_name === categoryName
    );
  };

  // SCROLL TO CATEGORY
  const scrollToSection = (section: string) => {
    document
      .getElementById(section.replace(/\s+/g, "-"))
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const accentColors = ["bg-[#008FE5]"];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative h-[260px] overflow-hidden sm:h-[320px] md:h-[400px]">

        <img
          src={campusImage}
          alt="Campus"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#102C60]/65" />

        <div className="relative z-10 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8">

            <div className="max-w-xl text-white">

              <div className="mb-3 flex items-center gap-2 text-[#00A0E3] sm:mb-4">
                <MapPin size={16} />

                <span className="text-[10px] font-semibold uppercase tracking-widest sm:text-xs">
                 Vidyanagar, Peraje, Mani 
                </span>
              </div>

              <h1 className="mb-2 text-3xl font-bold sm:mb-3 sm:text-4xl md:text-6xl">
                Campus
              </h1>

              <p className="max-w-lg text-xs leading-5 text-gray-200 sm:text-sm sm:leading-6 md:text-lg md:leading-7">
                Explore world-class facilities built to inspire,
                educate and nurture holistic growth.
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY TABS */}
      <div className="sticky top-0 z-40 w-full border-b border-blue-100 bg-white/95 shadow-sm backdrop-blur-md">

        <div className="w-full overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max min-w-full items-center gap-2 px-3 py-2.5 sm:justify-center sm:px-5 sm:py-3">

            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  scrollToSection(category.gallery_category_name)
                }
                className="flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-blue-100 bg-[#EAF4FF] px-3 py-2 text-[11px] font-medium text-[#204B86] transition-all hover:border-[#204B86] hover:bg-[#204B86] hover:text-white sm:gap-2 sm:px-4 sm:text-sm"
              >
                <Images size={14} className="shrink-0 sm:h-4 sm:w-4" />
                {category.gallery_category_name}
              </button>
            ))}

          </div>
        </div>
      </div>

      {/* CAMPUS FACILITIES */}
      <div className="mx-auto w-full max-w-[1500px] px-3 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-10">

        {isLoading ? (
          <div className="py-16 text-center text-sm text-[#204B86]">
            Loading campus facilities...
          </div>
        ) : categories.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-500">
            No campus categories available.
          </div>
        ) : (
          categories.map((category) => {
            const items = getImagesByCategory(
              category.gallery_category_name
            );

            return (
              <section
                key={category.id}
                id={category.gallery_category_name.replace(/\s+/g, "-")}
                className="mb-9 scroll-mt-20 sm:mb-12 sm:scroll-mt-24"
              >

                {/* CATEGORY HEADING */}
                <div className="mb-4 sm:mb-6">

                  <h2 className="text-lg font-extrabold text-[#14284B] sm:text-2xl md:text-3xl">
                    {category.gallery_category_name}
                  </h2>

                  <div className="mt-2 h-1 w-14 rounded-full bg-[#00A0E3] sm:mt-3 sm:w-16" />

                </div>

                {/* EMPTY STATE */}
                {items.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-blue-200 bg-[#F5FAFF] px-3 py-8 text-center text-xs text-slate-500 sm:py-10 sm:text-sm">
                    No images available.
                  </div>
                ) : (

                  /* FACILITY CARD GRID */
                <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">

                    {items.map((item, index) => (

                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="group flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#DCEBFA] bg-gradient-to-b from-white to-[#F8FBFF] p-2 text-left shadow-[0_4px_12px_rgba(32,75,134,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#00A0E3]/50 hover:shadow-[0_10px_22px_rgba(32,75,134,0.16)] sm:rounded-[20px] sm:p-2.5"
                      >

                        {/* IMAGE */}
                       <div className="relative h-[115px] w-full overflow-hidden rounded-lg sm:h-[165px] sm:rounded-[13px] lg:h-[175px]">
                          <img
                            src={`${API_BASE_URL}/files/${encodeURIComponent(item.image_url)}`}
                            alt={item.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder-image.jpg";
                            }}
                          />

                          {/* IMAGE OVERLAY */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#14284B]/20 to-transparent opacity-60" />

                        </div>

                        {/* CARD CONTENT */}
                        <div className="flex w-full min-w-0 flex-1 flex-col px-2 pb-2 pt-2.5 sm:px-3 sm:pt-3">

                          {/* TITLE */}
                          <h3 className="line-clamp-1 text-base font-extrabold leading-6 text-[#14284B] sm:text-xl">
                            {item.title}
                          </h3>

                          {/* DESCRIPTION */}
                          <p className="mt-1 line-clamp-2 min-h-[38px] text-xs leading-[19px] text-[#34445F] sm:mt-1.5 sm:min-h-[42px] sm:text-sm sm:leading-[21px]">
                            {item.description ||
                              "Explore our modern school facilities designed to support learning and student development."}
                          </p>

                          {/* COLOURED BOTTOM LINE */}
                          <div
                            className={`mt-2.5 h-[4px] w-[55px] rounded-full transition-all duration-300 group-hover:w-[85px] sm:mt-3 sm:h-[5px] sm:w-[70px] sm:group-hover:w-[105px] ${
                              accentColors[index % accentColors.length]
                            }`}
                          />

                        </div>

                      </button>

                    ))}

                  </div>
                )}

              </section>
            );
          })
        )}

      </div>

      {/* IMAGE MODAL */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 px-3 py-4 backdrop-blur-sm sm:px-5"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE BUTTON */}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close image"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#204B86] text-white transition hover:bg-[#00A0E3]"
            >
              <X size={18} />
            </button>

            {/* IMAGE */}
            <img
              src={`${API_BASE_URL}/files/${encodeURIComponent(selectedItem.image_url)}`}
              alt={selectedItem.title}
              className="h-[220px] w-full rounded-t-2xl object-cover sm:h-[300px] sm:rounded-t-3xl"
              onError={(e) => {
                e.currentTarget.src = "/placeholder-image.jpg";
              }}
            />

            {/* DETAILS */}
            <div className="p-3.5 sm:p-5">

              <h2 className="break-words text-base font-bold text-[#14284B] sm:text-xl">
                {selectedItem.title}
              </h2>

              <p className="mt-1.5 text-xs font-semibold text-[#00A0E3] sm:text-sm">
                {selectedItem.gallery_category_name}
              </p>

              <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-sm sm:leading-6">
                {selectedItem.description}
              </p>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CampusView;
