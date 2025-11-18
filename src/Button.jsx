function Button({ label, buttonClick, buttonType, buttonSize }) {
  const buttonColor = () => {
    let css =
      "font-semibold cursor-pointer rounded-lg transition-all duration-300 ease-out border-0 shadow-lg hover:shadow-2xl active:scale-95 backdrop-blur-sm relative overflow-hidden group";

    if (buttonType == "primary") {
      css +=
        " bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white active:bg-red-700";
    } else if (buttonType == "secondary") {
      css +=
        " bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white active:bg-green-700";
    } else {
      css +=
        " bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white active:bg-blue-700";
    }

    if (buttonSize == "small") {
      css += " px-3 py-1.5 text-sm";
    } else if (buttonSize == "medium") {
      css += " px-5 py-2.5 text-base";
    } else {
      css += " px-8 py-3 text-lg";
    }
    return css;
  };

  return (
    <button className={buttonColor()} onClick={buttonClick}>
      {/* Shimmer effect */}
      <span className="absolute inset-0 h-full w-full scale-0 rounded-lg bg-white/20 transition-all duration-500 group-hover:scale-100"></span>

      {/* Glow effect */}
      <span className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></span>

      {/* Text content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {label}
      </span>
    </button>
  );
}

export default Button;
