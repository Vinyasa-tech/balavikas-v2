
import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#D7EAFB] bg-[#F5FAFF] px-5 py-5">

      {/* Previous */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9DFF2] bg-white text-lg font-semibold text-[#204B86] shadow-sm transition hover:border-[#00A0E3] hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
      >
        «
      </button>

      {/* Page Numbers */}
      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            type="button"
            key={page}
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`flex h-9 w-9 items-center justify-center rounded-xl border text-base font-semibold shadow-sm transition ${
              currentPage === page
                ? "border-[#204B86] bg-[#204B86] text-white shadow-md"
                : "border-[#C9DFF2] bg-white text-[#204B86] hover:border-[#00A0E3] hover:bg-[#EAF4FF]"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next */}
      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9DFF2] bg-white text-lg font-semibold text-[#204B86] shadow-sm transition hover:border-[#00A0E3] hover:bg-[#EAF4FF] disabled:cursor-not-allowed disabled:opacity-40"
      >
        »
      </button>
    </div>
  );
};

export default Pagination;
