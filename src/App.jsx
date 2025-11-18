import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import PostTable from "./posts/PostTable";
import Albums from "./album/Albums";
import Comments from "./comments/comment";
import Photos from "./photo/photo";
import Todo from "./todos/Todo";
import Users from "./users/user";

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("/post");

  const navLinks = [
    { path: "/post", label: "Post", icon: "📝" },
    { path: "/album", label: "Album", icon: "🎨" },
    { path: "/comment", label: "Comment", icon: "💬" },
    { path: "/photo", label: "Photo", icon: "📸" },
    { path: "/todo", label: "Todo", icon: "✓" },
    { path: "/user", label: "User", icon: "👤" },
  ];

  return (
    <BrowserRouter>
      {/* Global Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 -z-50"></div>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden -z-40 pointer-events-none">
        {/* Top Right Blob */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

        {/* Bottom Left Blob */}
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>

        {/* Top Left Blob */}
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>

        {/* Center Blob */}
        <div className="absolute inset-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-3000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 -z-30 pointer-events-none opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(148, 0, 211, 0.1) 25%, rgba(148, 0, 211, 0.1) 26%, transparent 27%, transparent 74%, rgba(148, 0, 211, 0.1) 75%, rgba(148, 0, 211, 0.1) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(68, 68, 68, 0.1) 25%, rgba(68, 68, 68, 0.1) 26%, transparent 27%, transparent 74%, rgba(68, 68, 68, 0.1) 75%, rgba(68, 68, 68, 0.1) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      {/* Radial Gradient Overlay */}
      <div
        className="fixed inset-0 -z-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(15, 23, 42, 0.8) 100%)",
        }}
      ></div>

      {/* Header Navigation */}
      <header className="sticky top-0 z-50 group">
        {/* Backdrop Blur Background */}
        <div className="absolute inset-0 backdrop-blur-2xl bg-gradient-to-r from-slate-900/98 via-slate-800/98 to-slate-900/98 border-b border-white/5 group-hover:border-white/10 transition-all duration-500"></div>

        {/* Animated gradient border */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Glow effect on scroll */}
        <div className="absolute inset-0 shadow-xl shadow-blue-500/5 group-hover:shadow-blue-500/10 transition-all duration-500"></div>

        <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link to="/post" className="flex-shrink-0 group/logo">
              <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-all duration-300">
                {/* Animated Logo Background */}
                <div className="relative w-12 h-12 rounded-lg overflow-hidden">
                  {/* Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg"></div>

                  {/* Animated shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse rounded-lg"></div>

                  {/* Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold text-xl group-hover/logo:scale-110 transition-transform duration-300">
                      D
                    </span>
                  </div>

                  {/* Hover glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0 group-hover/logo:opacity-75 transition-opacity duration-300 -z-10"></div>
                </div>

                {/* Logo Text */}
                <div className="flex flex-col">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover/logo:from-blue-300 group-hover/logo:via-purple-300 group-hover/logo:to-pink-300 transition-all duration-300">
                    Dashboard
                  </h1>
                  <p className="text-xs text-gray-500 group-hover/logo:text-gray-400 transition-colors duration-300">
                    React Tailwind
                  </p>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-2 bg-white/5 backdrop-blur-md rounded-full p-1.5 border border-white/10 hover:border-white/20 transition-all duration-300">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setActiveLink(link.path)}
                  className={`group/nav relative px-4 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
                    activeLink === link.path
                      ? "bg-gradient-to-r from-blue-500/80 to-purple-600/80 text-white shadow-lg shadow-blue-500/20"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {/* Active indicator background */}
                  {activeLink === link.path && (
                    <>
                      <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300 -z-10 blur"></span>
                    </>
                  )}

                  {/* Shimmer effect on hover */}
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent scale-x-0 group-hover/nav:scale-x-100 transition-transform duration-500 origin-left rounded-full"></span>

                  <span className="text-lg group-hover/nav:scale-125 transition-transform duration-300">
                    {link.icon}
                  </span>
                  <span className="relative z-10">{link.label}</span>

                  {/* Bottom underline for non-active */}
                  {activeLink !== link.path && (
                    <span className="absolute bottom-1 left-4 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 group-hover/nav:w-full transition-all duration-300 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Search Bar - Hidden on mobile */}
              {/* <div className="hidden sm:flex items-center gap-2 bg-white/5 backdrop-blur-md rounded-full px-4 py-2 border border-white/10 hover:border-white/20 transition-all duration-300 group/search">
                <span className="text-gray-400 group-hover/search:text-blue-300 transition-colors">
                  🔍
                </span>
                <input
                  type="text"
                  placeholder="Search..."
                  className="bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm w-32 focus:w-48 transition-all duration-300"
                />
              </div> */}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300 group/menu"
              >
                <svg
                  className={`h-6 w-6 group-hover/menu:scale-110 transition-all duration-300 ${
                    mobileMenuOpen ? "rotate-90" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      mobileMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 border-t border-white/10 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="grid grid-cols-2 gap-2 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => {
                      setActiveLink(link.path);
                      setMobileMenuOpen(false);
                    }}
                    className={`group/mobile relative px-3 py-3 rounded-lg font-medium transition-all duration-300 text-center flex flex-col items-center gap-2 ${
                      activeLink === link.path
                        ? "bg-gradient-to-br from-blue-500/30 to-purple-600/30 text-white border border-blue-400/50"
                        : "bg-white/5 text-gray-300 hover:text-white border border-white/10 hover:border-white/20"
                    }`}
                  >
                    <span className="text-2xl">{link.icon}</span>
                    <span className="text-xs">{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Routes */}
      <Routes>
        <Route path="/post" element={<PostTable />} />
        <Route path="/album" element={<Albums />} />
        <Route path="/comment" element={<Comments />} />
        <Route path="/photo" element={<Photos />} />
        <Route path="/todo" element={<Todo />} />
        <Route path="/user" element={<Users />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
