import { useState } from "react";

export default function AlbumItem(props) {
  const [isHovered, setIsHovered] = useState(false);
  const { userId, id, title } = props.data;

  return (
    <div
      className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/40 hover:bg-white/15 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header Section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          {/* Album ID Badge */}
          <div className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-400/30 mb-3 group-hover:bg-blue-500/30 transition-all duration-300">
            Album #{id}
          </div>

          {/* User ID Badge */}
          <div className="inline-flex items-center ml-2 px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-semibold rounded-full border border-purple-400/30 group-hover:bg-purple-500/30 transition-all duration-300">
            User #{userId}
          </div>
        </div>

        {/* Icon */}
        <div className="flex-shrink-0 text-3xl group-hover:scale-110 transition-transform duration-300">
          🎨
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-white mb-4 line-clamp-2 group-hover:text-blue-300 transition-colors duration-300">
        {title}
      </h3>

      {/* Info Section */}
      <div className="space-y-2 mb-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>📸</span>
          <span>Album from user collection</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>✨</span>
          <span>{isHovered ? "Click to view" : "High quality photos"}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-white/10">
        <div className="backdrop-blur-sm bg-white/5 rounded-lg p-2">
          <p className="text-xs text-gray-500">Album ID</p>
          <p className="text-lg font-bold text-blue-300">{id}</p>
        </div>
        <div className="backdrop-blur-sm bg-white/5 rounded-lg p-2">
          <p className="text-xs text-gray-500">User ID</p>
          <p className="text-lg font-bold text-purple-300">{userId}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        <button className="flex-1 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-medium rounded-lg transition-all duration-300 border border-blue-400/30 hover:border-blue-400/50 text-sm">
          👁 View
        </button>
        <button className="flex-1 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-medium rounded-lg transition-all duration-300 border border-purple-400/30 hover:border-purple-400/50 text-sm">
          🔗 Share
        </button>
      </div>

      {/* Hover Indicator */}
      {isHovered && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-t-xl animate-pulse"></div>
      )}
    </div>
  );
}
