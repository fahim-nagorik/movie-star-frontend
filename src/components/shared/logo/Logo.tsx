import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6 sm:w-8 sm:h-8",
    md: "w-8 h-8 sm:w-10 sm:h-10",
    lg: "w-10 h-10 sm:w-12 sm:h-12",
  };

  const textSizeClasses = {
    sm: "text-sm sm:text-lg",
    md: "text-base sm:text-xl",
    lg: "text-lg sm:text-2xl",
  };

  return (
    <Link href="/" className={`flex items-center space-x-2 group ${className}`}>
      <div
        className={`${sizeClasses[size]} relative flex items-center justify-center`}
      >
        <span className="text-2xl">🎬</span>
      </div>
      <span
        className={`${textSizeClasses[size]} font-bold text-foreground group-hover:text-primary transition-colors`}
      >
        Movie Star
      </span>
    </Link>
  );
}

