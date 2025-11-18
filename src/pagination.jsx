import { useState } from "react";

export default function Paginationbtn({
  count,
  currentpage,
  buttonClickEvent,
}) {
  const [visiblePages, setVisiblePages] = useState(5);

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = visiblePages;
    const halfVisible = Math.floor(maxVisible / 2);

    let startPage = Math.max(1, currentpage - halfVisible);
    let endPage = Math.min(count, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    // Add first page
    if (startPage > 1) {
      pages.push(1);
      if (startPage > 2) {
        pages.push("...");
      }
    }

    // Add page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    // Add last page
    if (endPage < count) {
      if (endPage < count - 1) {
        pages.push("...");
      }
      pages.push(count);
    }

    return pages;
  };

  const handlePrevious = () => {
    if (currentpage > 1) {
      buttonClickEvent(currentpage - 1);
    }
  };

  const handleNext = () => {
    if (currentpage < count) {
      buttonClickEvent(currentpage + 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6">
      {/* Pagination Info */}
      <div className="text-center">
        <p className="text-sm text-gray-400">
          Page{" "}
          <span className="text-blue-300 font-semibold">{currentpage}</span> of{" "}
          <span className="text-blue-300 font-semibold">{count}</span>
        </p>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-2 flex-wrap">
        {/* Previous Button */}
        <button
          onClick={handlePrevious}
          disabled={currentpage === 1}
          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
            currentpage === 1
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-blue-500/20 text-blue-300 border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400/50 active:scale-95"
          }`}
        >
          <span>←</span>
          Previous
        </button>

        {/* Page Numbers */}
        <div className="flex items-center justify-center gap-1 flex-wrap">
          {getPageNumbers().map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="px-3 py-2 text-gray-400 font-semibold"
                >
                  ...
                </span>
              );
            }

            return (
              <button
                key={`page-${page}`}
                onClick={() => buttonClickEvent(page)}
                className={`px-3 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  currentpage === page
                    ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/30 border border-blue-400/50"
                    : "bg-white/10 text-gray-300 border border-white/20 hover:bg-white/15 hover:border-white/40 active:scale-95"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          disabled={currentpage === count}
          className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
            currentpage === count
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-blue-500/20 text-blue-300 border border-blue-400/30 hover:bg-blue-500/30 hover:border-blue-400/50 active:scale-95"
          }`}
        >
          Next
          <span>→</span>
        </button>
      </div>

      {/* Jump to Page Input */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          max={count}
          defaultValue={currentpage}
          onKeyPress={(e) => {
            if (e.key === "Enter") {
              const pageNum = Math.min(
                Math.max(1, parseInt(e.target.value)),
                count
              );
              buttonClickEvent(pageNum);
            }
          }}
          className="w-16 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-center focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-gray-400"
          placeholder="Page"
        />
        <span className="text-gray-400 text-sm">/ {count}</span>
      </div>

      {/* Quick Navigation */}
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => buttonClickEvent(1)}
          disabled={currentpage === 1}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            currentpage === 1
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-green-500/20 text-green-300 border border-green-400/30 hover:bg-green-500/30 hover:border-green-400/50"
          }`}
        >
          ⏮ First
        </button>
        <button
          onClick={() => buttonClickEvent(Math.max(1, currentpage - 5))}
          disabled={currentpage <= 5}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            currentpage <= 5
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-purple-500/20 text-purple-300 border border-purple-400/30 hover:bg-purple-500/30 hover:border-purple-400/50"
          }`}
        >
          ⬅ -5
        </button>
        <button
          onClick={() => buttonClickEvent(Math.min(count, currentpage + 5))}
          disabled={currentpage + 5 > count}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            currentpage + 5 > count
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-purple-500/20 text-purple-300 border border-purple-400/30 hover:bg-purple-500/30 hover:border-purple-400/50"
          }`}
        >
          +5 ➡
        </button>
        <button
          onClick={() => buttonClickEvent(count)}
          disabled={currentpage === count}
          className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            currentpage === count
              ? "bg-gray-500/20 text-gray-500 cursor-not-allowed border border-gray-500/30"
              : "bg-green-500/20 text-green-300 border border-green-400/30 hover:bg-green-500/30 hover:border-green-400/50"
          }`}
        >
          Last ⏭
        </button>
      </div>
    </div>
  );
}
