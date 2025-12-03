import Link from "next/link";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  const textSizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link href="/" className={`flex items-center space-x-2 group ${className}`}>
      <div
        className={`${sizeClasses[size]} relative flex items-center justify-center`}
      >
        <span className="text-2xl">🎬</span>
      </div>
      <span
        className={`${textSizeClasses[size]} font-bold text-white group-hover:text-blue-300 transition-colors`}
      >
        Movie Star
      </span>
    </Link>
  );
}

