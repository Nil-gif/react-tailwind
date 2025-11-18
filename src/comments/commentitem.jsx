import { useState } from "react";

export default function CommentsItem(props) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { postId, id, name, email, body } = props.data;

  const truncateText = (text, length) => {
    return text.length > length ? text.substring(0, length) + "..." : text;
  };

  return (
    <div className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/40 hover:bg-white/15">
      {/* Header Section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-3">
            <div className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-400/30 group-hover:bg-blue-500/30 transition-all duration-300">
              Post #{postId}
            </div>
            <div className="inline-flex items-center px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-semibold rounded-full border border-purple-400/30 group-hover:bg-purple-500/30 transition-all duration-300">
              Comment #{id}
            </div>
          </div>

          {/* Author Name */}
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-300 transition-colors duration-300">
            {name}
          </h3>

          {/* Email */}
          <p className="text-sm text-gray-400 flex items-center gap-2">
            <span>✉️</span>
            <span className="truncate">{email}</span>
          </p>
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <span className="text-white font-bold text-lg">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="mb-4 pb-4 border-b border-white/10"></div>

      {/* Comment Body */}
      <div className="mb-4">
        <p
          className={`text-gray-300 leading-relaxed transition-all duration-300 ${
            isExpanded ? "line-clamp-none" : "line-clamp-3"
          }`}
        >
          {isExpanded ? body : truncateText(body, 150)}
        </p>
      </div>

      {/* Expand/Collapse Button */}
      {body.length > 150 && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-300 hover:text-blue-200 text-sm font-medium transition-colors duration-300 mb-4"
        >
          {isExpanded ? "Show less ▲" : "Show more ▼"}
        </button>
      )}

      {/* Expanded Details */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-white/10 animate-in fade-in duration-300 space-y-3">
          {/* Full Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="backdrop-blur-sm bg-white/5 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Post ID</p>
              <p className="text-lg font-bold text-blue-300">{postId}</p>
            </div>
            <div className="backdrop-blur-sm bg-white/5 rounded-lg p-3">
              <p className="text-xs text-gray-500 mb-1">Comment ID</p>
              <p className="text-lg font-bold text-purple-300">{id}</p>
            </div>
          </div>

          {/* Full Email */}
          <div className="backdrop-blur-sm bg-white/5 rounded-lg p-3">
            <p className="text-xs text-gray-500 mb-1">Author Email</p>
            <p className="text-sm text-gray-300 break-all">{email}</p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/10">
        <button className="flex-1 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-medium rounded-lg transition-all duration-300 border border-blue-400/30 hover:border-blue-400/50 text-sm">
          👁 View
        </button>
        <button className="flex-1 px-4 py-2 bg-green-500/20 hover:bg-green-500/30 text-green-300 font-medium rounded-lg transition-all duration-300 border border-green-400/30 hover:border-green-400/50 text-sm">
          💬 Reply
        </button>
        <button className="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-medium rounded-lg transition-all duration-300 border border-red-400/30 hover:border-red-400/50 text-sm">
          🗑️ Report
        </button>
      </div>

      {/* Hover Indicator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}
