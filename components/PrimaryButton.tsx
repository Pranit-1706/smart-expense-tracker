interface PrimaryButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  isLoading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "danger" | "secondary";
}

export const PrimaryButton = ({
  text,
  onClick,
  type = "button",
  isLoading = false,
  disabled = false,
  variant = "primary",
}: PrimaryButtonProps) => {
  const getStyles = () => {
    if (variant === "danger") {
      return "bg-[#DC2626] hover:bg-[#B91C1C] shadow-none";
    }
    if (variant === "secondary") {
      return "bg-transparent border border-white/10 hover:bg-white/5 text-[#E5E7EB] shadow-none";
    }
    // Primary - muted teal, no shine
    return "bg-[#16A085] hover:bg-[#138D75] shadow-none";
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-3 px-4 ${getStyles()} cursor-pointer active:scale-[0.98] 
                       text-white font-semibold rounded-xl transition-all duration-200 
                       disabled:bg-[#374151] disabled:text-[#6B7280]
                       disabled:shadow-none disabled:cursor-not-allowed
                       flex items-center justify-center gap-2`}
    >
      {isLoading ? (
        <>
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          <span>Processing...</span>
        </>
      ) : (
        text
      )}
    </button>
  );
};
