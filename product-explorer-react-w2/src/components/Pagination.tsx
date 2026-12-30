import type { PaginationProps } from "../types";

function Pagination({ currentPage, totalPage, onPageChange }: PaginationProps) {
  if (totalPage <= 1) {
    return null;
  }

  //Show upto 5 page number

  const MAX_VISIBLE_PAGES = 4;
  const getVisiblePages = () => {
    let startPage = Math.max(
      1,
      currentPage - Math.floor(MAX_VISIBLE_PAGES / 2),
    );
    let endPage = startPage + MAX_VISIBLE_PAGES - 1;

    if (endPage > totalPage) {
      endPage = totalPage;
      startPage = Math.max(1, endPage - MAX_VISIBLE_PAGES + 1);
    }

    return Array.from(
      { length: endPage - startPage + 1 },
      (_, index) => startPage + index,
    );
  };

  const visiblePages = getVisiblePages();

  return (
    <nav
      aria-label="Product pagination"
      className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-6"
    >
      <button
        type="button"
        onClick={() => {
          onPageChange(currentPage - 1);
        }}
        disabled={currentPage === 1}
        className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 disabled:curosr-not-allowed hover:bg-slate-100"
      >
        Previous
      </button>

      {visiblePages.map((page) => (
        <button
          type="button"
          key={page}
          onClick={() => onPageChange(page)}
          aria-label={`Go to page ${page}`}
          aria-current={currentPage === page ? "page" : undefined}
          className={`w-10 h-10 border rounded-lg text-sm font-medium ${currentPage === page ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-800 hover:bg-slate-100"}`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => {
          onPageChange(currentPage + 1);
        }}
        disabled={currentPage === totalPage}
        className="px-4 py-2 border rounded-lg text-sm disabled:opacity-40 disabled:curosr-not-allowed hover:bg-slate-100"
      >
        Next
      </button>
    </nav>
  );
}

export default Pagination;
