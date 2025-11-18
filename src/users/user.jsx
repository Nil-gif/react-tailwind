import { useEffect, useState } from "react";
import UsersItem from "./useritem";
import Paginationbtn from "../pagination";

const ITEMS_PER_PAGE = 9;

export default function Users() {
  const [users, setusers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [pages, setPages] = useState(0);
  const [currentpage, setCurrentpage] = useState(1);
  const [paginatedUsers, setPaginatedUsers] = useState([]);

  async function getData() {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/users");
      const data = await response.json();
      console.log(data);
      setusers(data);
      setFilteredUsers(data);
      setError(null);

      // Calculate pages
      const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE);
      setPages(totalPages);
      setCurrentpage(1);

      // Set initial paginated users
      const paginatedData = data.slice(0, ITEMS_PER_PAGE);
      setPaginatedUsers(paginatedData);
    } catch (err) {
      setError("Failed to load users");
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

    const filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.username.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered);

    // Calculate pages for filtered results
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
    setPages(totalPages);
    setCurrentpage(1);

    // Set initial paginated data
    const paginatedData = filtered.slice(0, ITEMS_PER_PAGE);
    setPaginatedUsers(paginatedData);
  };

  const buttonClickEvent = (pageNumber) => {
    const startIndex = (pageNumber - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedData = filteredUsers.slice(startIndex, endIndex);

    setPaginatedUsers(paginatedData);
    setCurrentpage(pageNumber);

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showusers = () => {
    return paginatedUsers.map((item) => (
      <UsersItem key={item.id} data={item} deletebtn={deletebtn} />
    ));
  };

  async function deletebtn(id) {
    try {
      await fetch("http://localhost:3000/users/" + id, { method: "DELETE" });
      console.log("Deletebtn", id);
      await getData();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  }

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
                👥 User Directory
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Community
              </span>
            </h1>
            <p className="text-lg text-gray-400">
              Connect with {users.length} amazing users in our network
            </p>

            {/* User count info */}
            <div className="mt-4 text-gray-400">
              <p className="text-sm">
                Showing{" "}
                <span className="text-blue-300 font-semibold">
                  {(currentpage - 1) * ITEMS_PER_PAGE + 1}
                </span>{" "}
                to{" "}
                <span className="text-blue-300 font-semibold">
                  {Math.min(currentpage * ITEMS_PER_PAGE, filteredUsers.length)}
                </span>{" "}
                of{" "}
                <span className="text-blue-300 font-semibold">
                  {filteredUsers.length}
                </span>{" "}
                users
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search by name, email, or username..."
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
              <p className="text-gray-400 text-sm">Total Users</p>
              <p className="text-3xl font-bold text-blue-300">{users.length}</p>
            </div>
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-4 hover:bg-white/15 transition-all duration-300">
              <p className="text-gray-400 text-sm">Showing Results</p>
              <p className="text-3xl font-bold text-purple-300">
                {filteredUsers.length}
              </p>
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="inline-block">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
              </div>
              <p className="text-gray-400 mt-6 text-lg">Loading users...</p>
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

          {/* Users Grid */}
          {!loading && !error && paginatedUsers.length > 0 && (
            <div className="mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {showusers()}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && paginatedUsers.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">👤</div>
              <p className="text-gray-400 text-lg">
                {searchTerm ? "No users found" : "No users available"}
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
