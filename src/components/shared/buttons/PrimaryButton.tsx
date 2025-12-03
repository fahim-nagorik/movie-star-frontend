import { Button } from "@/components/ui/button";
import { Loader } from "lucide-react";

interface IPrimaryButtonProps {
  isLoading: boolean;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  onClick?: () => void;
  loadingText: string;
  btnText: string;
  className?: string;
  Icon?: React.ElementType;
  type?: "submit" | "button";
  isDisable?: boolean;
  arrowPosition?: "left" | "right";
}

const PrimaryButton = ({
  isLoading,
  onClick,
  loadingText,
  btnText,
  className = "",
  Icon,
  type = "submit",
  isDisable = false,
  variant = "default",
  arrowPosition = "left",
}: IPrimaryButtonProps) => {
  return (
    <Button
      type={type}
      onClick={onClick}
      variant={variant}
      className={`w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white transition-all duration-500 group ${className}`}
      disabled={isLoading || isDisable}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <Loader className="h-3 w-3 sm:h-4 sm:w-4 animate-spin" />
          <span className="text-xs sm:text-sm">{loadingText}</span>
        </div>
      ) : (
        <div className="flex items-center gap-2 ">
          {Icon && arrowPosition === "left" && (
            <Icon className="h-3 w-3 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform font-bold" />
          )}
          <span className="text-xs sm:text-sm">{btnText}</span>
          {Icon && arrowPosition === "right" && (
            <Icon className="h-3 w-3 sm:h-4 sm:w-4 sm:!h-5 sm:!w-5 group-hover:translate-x-1 transition-transform font-bold" />
          )}
        </div>
      )}
    </Button>
  );
};

export default PrimaryButton;

