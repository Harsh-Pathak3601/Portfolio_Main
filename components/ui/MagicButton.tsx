import React from "react";

const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
}: {
  title: string;
  icon?: React.ReactNode;
  position: string;
  handleClick?: () => void;
  otherClasses?: string;
}) => {
  return (
    <button
      type="button"
      className="relative inline-flex h-12 w-52 overflow-hidden rounded-lg p-[1.5px] focus:outline-none"
      onClick={handleClick}
    >
      <span
        className="absolute inset-[-1000%] animate-[spin_2.5s_linear_infinite]
        bg-[conic-gradient(from_90deg_at_50%_50%,#E6D5BE_0%,#702C43_50%,#E6D5BE_100%)]"
      />
      <span
        className={`relative z-10 inline-flex h-full w-full cursor-pointer items-center justify-center
        rounded-[7px] bg-[#352A28] px-6 text-sm font-medium text-[#F4EEE5] gap-2 transition-colors hover:bg-[#702C43] ${otherClasses ?? ""}`}
      >
        {position === "left" && icon}
        {title}
        {position === "right" && icon}
      </span>
    </button>
  );
};

export default MagicButton;
