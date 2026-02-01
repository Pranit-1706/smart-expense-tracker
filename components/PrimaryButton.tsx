interface PrimaryButtonProps {
  text: string;
  onClick?: () => void;
  type?: "button" | "submit";
  isLoading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "danger";
}

export const PrimaryButton = ({
  text,
  onClick,
  type = "button",
  isLoading = false,
  disabled = false,
  variant = "primary",
}: PrimaryButtonProps) => {
  const bgColors =
    variant === "danger"
      ? "bg-red-500 hover:bg-red-600 shadow-red-100"
      : "bg-orange-500 hover:bg-orange-600 shadow-orange-200";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-full py-3 px-4 ${bgColors} cursor-pointer active:scale-[0.98] 
                       text-white font-bold rounded-xl transition-all duration-200 
                       shadow-lg shadow-orange-200 disabled:bg-gray-300 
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
