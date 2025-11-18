export default function UsersItem(props) {
  const { id, name, email, phone, website, company, address } = props.data;

  return (
    <div className="group backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:border-white/40 hover:bg-white/15">
      {/* Header Section */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          {/* User ID Badge */}
          <div className="inline-flex items-center px-3 py-1 bg-blue-500/20 text-blue-300 text-xs font-semibold rounded-full border border-blue-400/30 mb-3 group-hover:bg-blue-500/30 transition-all duration-300">
            User #{id}
          </div>

          {/* Name */}
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors duration-300">
            {name}
          </h3>
        </div>

        {/* Avatar */}
        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
          <span className="text-white font-bold text-lg">
            {name.charAt(0).toUpperCase()}
          </span>
        </div>
      </div>

      {/* Contact Information */}
      <div className="space-y-3 mb-4 pb-4 border-b border-white/10">
        {/* Email */}
        <div className="flex items-center gap-3">
          <span className="text-lg">✉️</span>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gray-500">Email</p>
            <p className="text-sm text-gray-300 truncate hover:text-gray-200 transition-colors">
              {email}
            </p>
          </div>
        </div>

        {/* Phone */}
        {phone && (
          <div className="flex items-center gap-3">
            <span className="text-lg">📱</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Phone</p>
              <p className="text-sm text-gray-300 truncate">{phone}</p>
            </div>
          </div>
        )}

        {/* Website */}
        {website && (
          <div className="flex items-center gap-3">
            <span className="text-lg">🌐</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500">Website</p>
              <p className="text-sm text-gray-300 truncate">{website}</p>
            </div>
          </div>
        )}
      </div>

      {/* Address Information */}
      {address && (
        <div className="mb-4 pb-4 border-b border-white/10">
          <div className="flex items-start gap-3">
            <span className="text-lg mt-1">📍</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 mb-1">Address</p>
              <p className="text-sm text-gray-300">
                {address.street}
                {address.suite && `, ${address.suite}`}
              </p>
              <p className="text-sm text-gray-400">
                {address.city}, {address.zipcode}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Company Information */}
      {company && (
        <div className="mb-4 pb-4 border-b border-white/10">
          <div className="flex items-start gap-3">
            <span className="text-lg">🏢</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-500 mb-1">Company</p>
              <p className="text-sm font-medium text-gray-300">
                {company.name}
              </p>
              {company.catchPhrase && (
                <p className="text-xs text-gray-400 italic mt-1">
                  "{company.catchPhrase}"
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex items-center gap-3 pt-2">
        <button className="flex-1 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-medium rounded-lg transition-all duration-300 border border-blue-400/30 hover:border-blue-400/50 text-sm">
          👁 View Profile
        </button>
        <button
          onClick={() => props.deletebtn(props.data.id)}
          className="flex-1 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 font-medium rounded-lg transition-all duration-300 border border-red-400/30 hover:border-red-400/50 text-sm active:scale-95"
        >
          🗑️ Delete
        </button>
      </div>

      {/* Hover Indicator */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-t-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}
