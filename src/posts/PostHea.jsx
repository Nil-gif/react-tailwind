export default function PostHea() {
  return (
    <div className="mb-12">
      {/* Badge */}
      <div className="inline-block mb-4">
        <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30 hover:bg-blue-500/30 transition-all duration-300">
          📚 Blog & Articles
        </span>
      </div>

      {/* Main Title */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight">
        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Latest
        </span>{" "}
        <span className="text-white">Posts</span>
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-400 mb-6 max-w-2xl">
        Discover insightful articles and stories from our community. Explore
        diverse topics and expand your knowledge.
      </p>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
        <div className="group">
          <p className="text-sm text-gray-500 mb-2">Total Articles</p>
          <p className="text-3xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors duration-300">
            100+
          </p>
        </div>
        <div className="group">
          <p className="text-sm text-gray-500 mb-2">Active Authors</p>
          <p className="text-3xl font-bold text-purple-300 group-hover:text-purple-200 transition-colors duration-300">
            50+
          </p>
        </div>
        <div className="group">
          <p className="text-sm text-gray-500 mb-2">Engagement Rate</p>
          <p className="text-3xl font-bold text-pink-300 group-hover:text-pink-200 transition-colors duration-300">
            98%
          </p>
        </div>
      </div>

      {/* Decorative Line */}
      <div className="mt-8 h-1 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 rounded-full"></div>
    </div>
  );
}
