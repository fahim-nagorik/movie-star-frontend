"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "../logo/Logo";
import { AvatarDropDown } from "./AvatarDropDown";
import { ThemeToggle } from "../theme/ThemeToggle";
import { useHydrateUser } from "@/hooks/useHydrateUser";
import { Search } from "lucide-react";

export default function Navigation() {
  const { user } = useHydrateUser();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
      setSearchTerm("");
    } else {
      router.push("/search");
    }
  };

  return (
    <nav className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Logo />
          
          {/* Search Bar - Hidden on mobile, shown on md+ */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md mx-4"
          >
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search movies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 w-full"
              />
            </div>
          </form>

          <div className="flex items-center space-x-4">
            {/* Mobile Search Icon */}
            <Link
              href="/search"
              className="md:hidden text-muted-foreground hover:text-foreground transition-colors"
            >
              <Search className="h-5 w-5" />
            </Link>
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
