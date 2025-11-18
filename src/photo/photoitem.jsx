import { useState } from "react";

export default function PhotosItem(props) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const { albumId, id, title, url, thumbnailUrl } = props.data;

  return (
    <div
      className="group relative backdrop-blur-md bg-white/10 border border-white/20 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/40 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-slate-700 to-slate-800">
        {/* Skeleton Loading */}
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 animate-pulse"></div>
        )}

        {/* Image */}
        <img
          src={thumbnailUrl}
          alt={title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          } group-hover:scale-110 ${
            isHovered ? "brightness-75" : "brightness-100"
          }`}
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Album Badge */}
        <div className="absolute top-3 left-3 px-3 py-1.5 bg-blue-500/80 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-blue-300/30">
          Album {albumId}
        </div>

        {/* Photo ID Badge */}
        <div className="absolute top-3 right-3 px-3 py-1.5 bg-purple-500/80 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-purple-300/30">
          #{id}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Title */}
        <h3 className="text-white font-semibold text-sm line-clamp-2 mb-3 group-hover:text-blue-300 transition-colors duration-300">
          {title}
        </h3>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-medium rounded-lg transition-all duration-300 text-center hover:shadow-lg active:scale-95"
          >
            View Full
          </a>
          <button
            className="px-3 py-2 bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white text-sm font-medium rounded-lg transition-all duration-300 border border-white/20 hover:border-white/40"
            title="Copy image URL"
            onClick={() => {
              navigator.clipboard.writeText(url);
              alert("URL copied to clipboard!");
            }}
          >
            📋
          </button>
        </div>
      </div>

      {/* Hover Info Card */}
      {isHovered && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900 to-transparent p-4 animate-in fade-in duration-300">
          <div className="text-xs text-gray-300 space-y-1">
            <p className="flex justify-between">
              <span>Album:</span>
              <span className="text-blue-300 font-medium">{albumId}</span>
            </p>
            <p className="flex justify-between">
              <span>Photo ID:</span>
              <span className="text-purple-300 font-medium">{id}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
