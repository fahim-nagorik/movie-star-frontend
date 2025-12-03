import { Button } from "@/components/ui/button";
import Link from "next/link";
import Logo from "../logo/Logo";
import { AvatarDropDown } from "./AvatarDropDown";
import { getCurrentUser } from "@/services/auth/getCurrentUser";
import { ThemeToggle } from "../theme/ThemeToggle";

export default async function Navigation() {
  const user = await getCurrentUser();
  
  return (
    <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
            <Link
              href="#movies"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Movies
            </Link>
            <Link
              href="#pricing"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="#about"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link
              href="#contact"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            {user ? (
              <AvatarDropDown />
            ) : (
              <Link href={"/login"}>
                <Button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white">
                  Sign In
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
