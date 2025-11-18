import { useEffect, useState } from "react";
import PhotosItem from "./photoitem";
import Paginationbtn from "../pagination";

const ITEMS_PER_PAGE = 12;

export default function Photos() {
  const [photos, setphotos] = useState([]);
  const [filteredPhotos, setfilteredPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setpages] = useState(0);
  const [currentpage, setcurrentpage] = useState(1);
  const [error, setError] = useState(null);

  async function getData() {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/photos"
      );
      const data = await response.json();
      setphotos(data);
      setError(null);

      // Calculate pages
      const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
      setpages(totalPages);
      setcurrentpage(1);

      // Set initial filtered photos
      const paginatedData = data.slice(0, ITEMS_PER_PAGE);
      setfilteredPhotos(paginatedData);
    } catch (err) {
      setError("Failed to load photos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  const buttonClickEvent = (pageNumber) => {
    const startIndex = (pageNumber - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = photos.slice(startIndex, endIndex);

    setfilteredPhotos(paginatedData);
    setcurrentpage(pageNumber);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showphotos = () => {
    return filteredPhotos.map((item) => (
      <PhotosItem key={item.id} data={item} />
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
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                📸 Photo Gallery
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Photo Collection
            </h1>
            <p className="text-lg text-gray-400">
              Explore our beautiful collection of photos
            </p>

            {/* Photo count */}
            <div className="mt-4 text-gray-400">
              <p className="text-sm">
                Showing{" "}
                <span className="text-blue-300 font-semibold">
                  {(currentpage - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="text-blue-300 font-semibold">
                  {Math.min(currentpage * ITEMS_PER_PAGE, photos.length)}
                </span>{" "}
                of{" "}
                <span className="text-blue-300 font-semibold">
                  {photos.length}
                </span>{" "}
                photos
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400 mt-6 text-lg">Loading photos...</p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="backdrop-blur-md bg-red-500/20 border border-red-400/30 rounded-xl p-6 text-center">
              <p className="text-red-300 font-medium">{error}</p>
              <button
                onClick={getData}
                className="mt-4 px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Photos Grid */}
          {!loading && !error && filteredPhotos.length > 0 && (
            <div className="mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {showphotos()}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredPhotos.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📷</div>
              <p className="text-gray-400 text-lg">No photos found</p>
              <p className="text-gray-500 text-sm mt-2">
                Try refreshing the page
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
