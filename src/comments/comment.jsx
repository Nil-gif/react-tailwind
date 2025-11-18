import { useEffect, useState } from "react";
import CommentsItem from "./commentitem";
import Paginationbtn from "../pagination";

const ITEMS_PER_PAGE = 10;

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [filteredComments, setFilteredComments] = useState([]);
  const [paginatedComments, setPaginatedComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pages, setPages] = useState(0);
  const [currentpage, setCurrentpage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  async function getData() {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/comments"
      );
      const data = await response.json();
      setComments(data);
      setFilteredComments(data);
      setError(null);

      // Calculate pages
      const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
      setPages(totalPages);
      setCurrentpage(1);

      // Set initial paginated comments
      const paginatedData = data.slice(0, ITEMS_PER_PAGE);
      setPaginatedComments(paginatedData);
    } catch (err) {
      setError("Failed to load comments");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    const filtered = comments.filter(
      (comment) =>
        comment.name.toLowerCase().includes(term) ||
        comment.email.toLowerCase().includes(term) ||
        comment.body.toLowerCase().includes(term) ||
        comment.postId.toString().includes(term)
    );

    setFilteredComments(filtered);

    // Calculate pages for filtered results
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    setPages(totalPages);
    setCurrentpage(1);

    // Set initial paginated data
    const paginatedData = filtered.slice(0, ITEMS_PER_PAGE);
    setPaginatedComments(paginatedData);
  };

  const buttonClickEvent = (pageNumber) => {
    const startIndex = (pageNumber - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = filteredComments.slice(startIndex, endIndex);

    setPaginatedComments(paginatedData);
    setCurrentpage(pageNumber);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showComments = () => {
    return paginatedComments.map((item) => (
      <CommentsItem key={item.id} data={item} />
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Header Section */}
          <div className="mb-12">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                💬 Comments & Discussion
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Community Comments
              </span>
            </h1>
            <p className="text-lg text-gray-400">
              Explore {comments.length} comments from our community
            </p>

            {/* Comment count info */}
            <div className="mt-4 text-gray-400">
              <p className="text-sm">
                Showing{" "}
                <span className="text-blue-300 font-semibold">
                  {(currentpage - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="text-blue-300 font-semibold">
                  {Math.min(
                    currentpage * ITEMS_PER_PAGE,
                    filteredComments.length
                  )}
                </span>{" "}
                of{" "}
                <span className="text-blue-300 font-semibold">
                  {filteredComments.length}
                </span>{" "}
                comments
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search by author name, email, post ID, or content..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full px-6 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 group-hover:border-white/30"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-blue-300 transition-colors duration-300">
                🔍
              </span>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 transition-all duration-300">
              <p className="text-gray-400 text-sm">Total Comments</p>
              <p className="text-3xl font-bold text-blue-300">
                {comments.length}
              </p>
            </div>
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 transition-all duration-300">
              <p className="text-gray-400 text-sm">Search Results</p>
              <p className="text-3xl font-bold text-purple-300">
                {filteredComments.length}
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400 mt-6 text-lg">Loading comments...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="backdrop-blur-md bg-red-500/20 border border-red-400/30 rounded-xl p-6 text-center mb-8">
              <p className="text-red-300 font-medium">{error}</p>
              <button
                onClick={getData}
                className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Comments List */}
          {!loading && !error && paginatedComments.length > 0 && (
            <div className="mb-8 space-y-4">{showComments()}</div>
          )}

          {/* Empty State */}
          {!loading && !error && paginatedComments.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">💬</div>
              <p className="text-gray-400 text-lg">
                {searchTerm ? "No comments found" : "No comments available"}
              </p>
              <p className="text-gray-500 text-sm mt-2">
                {searchTerm
                  ? "Try adjusting your search terms"
                  : "Try refreshing the page"}
              </p>
            </div>
          )}

          {/* Pagination */}
          {pages > 1 && !loading && !error && (
            <div className="border-t border-gray-700 pt-8">
              <Paginationbtn
                count={pages}
                currentpage={currentpage}
                buttonClickEvent={buttonClickEvent}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
