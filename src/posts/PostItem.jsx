import { useState } from "react";

export default function PostItem(props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const { id, title, body, userId } = props.data;

  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <div
      className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/40 hover:bg-white/15 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header Section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          {/* Post ID Badge */}
          <div className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-400/30 mb-3 group-hover:bg-blue-500/30 transition-all duration-300">
            Post #{id}
          </div>

          {/* Title */}
          <h3 className="text-lg md:text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300 line-clamp-2">
            {title}
          </h3>

          {/* User Info */}
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>👤 User {userId}</span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-400">
              {isExpanded ? "Click to collapse" : "Click to expand"}
            </span>
          </div>
        </div>

        {/* Expand Icon */}
        <div
          className={`flex-shrink-0 text-2xl transition-transform duration-300 ${
            isExpanded ? "rotate-180" : "rotate-0"
          }`}
        >
          ⌄
        </div>
      </div>

      {/* Body Preview */}
      <div className="mb-4">
        <p
          className={`text-gray-300 leading-relaxed transition-all duration-300 ${
            isExpanded
              ? "line-clamp-none"
              : "line-clamp-2 group-hover:text-gray-200"
          }`}
        >
          {isExpanded ? body : truncateText(body, 120)}
        </p>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-6 pt-6 border-t border-white/10 animate-in fade-in duration-300">
          <div className="space-y-4">
            {/* Full Body */}
            <div>
              <h4 className="text-sm font-semibold text-gray-400 mb-2">
                Full Content
              </h4>
              <p className="text-gray-300 leading-relaxed text-sm">{body}</p>
            </div>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              <div className="backdrop-blur-sm bg-white/5 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">Post ID</p>
                <p className="text-lg font-bold text-blue-300">{id}</p>
              </div>
              <div className="backdrop-blur-sm bg-white/5 rounded-lg p-3">
                <p className="text-xs text-gray-500 mb-1">User ID</p>
                <p className="text-lg font-bold text-purple-300">{userId}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Actions */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
        <button className="flex-1 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-medium rounded-lg transition-all duration-300 border border-blue-400/30 hover:border-blue-400/50 text-sm">
          👁 View
        </button>
        <button className="flex-1 px-4 py-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-medium rounded-lg transition-all duration-300 border border-purple-400/30 hover:border-purple-400/50 text-sm">
          ❤ Like
        </button>
        <button className="flex-1 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-medium rounded-lg transition-all duration-300 border border-green-400/30 hover:border-green-400/50 text-sm">
          💬 Reply
        </button>
      </div>

      {/* Hover Indicator */}
      {isHovered && !isExpanded && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-t-xl animate-pulse"></div>
      )}
    </div>
  );
}
