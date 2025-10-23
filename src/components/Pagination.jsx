import React from "react";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const getPageNumbers = () => {
    const pages = [];

    const add = (val) => {
      if (!pages.includes(val)) pages.push(val);
    };

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) add(i);
    } else {
      add(1);

      if (currentPage > 3) add("start-ellipsis");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) add(i);

      if (end < totalPages - 1) add("end-ellipsis");

      add(totalPages);
    }

    return pages;
  };

  const pages = getPageNumbers();

  return (
    <div className="flex gap-2 items-center mt-6 justify-center">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 border rounded disabled:opacity-40"
      >
        Prev
      </button>

      {pages.map((page, idx) =>
        page === "start-ellipsis" || page === "end-ellipsis" ? (
          <span key={`ellipsis-${idx}`} className="px-2">…</span>
        ) : (
          <button
            key={`page-${page}`}
            onClick={() => onPageChange(page)}
            className={`px-3 py-1 border rounded ${
              page === currentPage ? "bg-black text-white" : ""
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 border rounded disabled:opacity-40"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
