"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navigation from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";
import { SearchFilters } from "@/components/modules/search/SearchFilters";
import { SearchResults } from "@/components/modules/search/SearchResults";
import { usePublicMovieSearchQuery } from "@/hooks/queries/usePublicMovieSearch";
import { Genre, StreamingPlatform, PriceType } from "@/types/media";
import { Loader2 } from "lucide-react";
import { MovieCardGridSkeleton } from "@/components/shared/skeletons";

function SearchPageContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("q") || "";
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(initialSearch);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [priceType, setPriceType] = useState<"buy" | "rent" | undefined>(undefined);
  const [minRating, setMinRating] = useState<number | undefined>(undefined);
  const [minYear, setMinYear] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);

  // Update search term when URL query parameter changes
  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) {
      setSearchTerm(q);
      setDebouncedSearchTerm(q);
    }
  }, [searchParams]);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setPage(1); // Reset to first page when search changes
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [selectedGenres, selectedPlatforms, priceType, minRating, minYear]);

  const { data, isLoading } = usePublicMovieSearchQuery({
    page,
    limit: 20,
    searchTerm: debouncedSearchTerm || undefined,
    genre: selectedGenres.length > 0 ? selectedGenres : undefined,
    streamingPlatform: selectedPlatforms.length > 0 ? selectedPlatforms : undefined,
    priceType,
    minRating,
    minYear,
  });

  const movies = data?.data || [];
  const meta = data?.meta;

  const handleClearFilters = () => {
    setSearchTerm("");
    setDebouncedSearchTerm("");
    setSelectedGenres([]);
    setSelectedPlatforms([]);
    setPriceType(undefined);
    setMinRating(undefined);
    setMinYear(undefined);
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Search Movies</h1>
          <p className="text-muted-foreground">
            Find your favorite movies and series
          </p>
        </div>

        <div className="flex gap-6 flex-col lg:flex-row">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <SearchFilters
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedGenres={selectedGenres}
              onGenresChange={setSelectedGenres}
              selectedPlatforms={selectedPlatforms}
              onPlatformsChange={setSelectedPlatforms}
              priceType={priceType}
              onPriceTypeChange={setPriceType}
              minRating={minRating}
              onMinRatingChange={setMinRating}
              minYear={minYear}
              onMinYearChange={setMinYear}
              onClearFilters={handleClearFilters}
            />
          </aside>

          {/* Results */}
          <div className="flex-1">
            {isLoading ? (
              <div className="space-y-6">
                <div className="h-5 w-48 bg-muted animate-pulse rounded" />
                <MovieCardGridSkeleton count={12} />
              </div>
            ) : (
              <SearchResults
                movies={movies}
                meta={meta}
                page={page}
                onPageChange={setPage}
              />
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background">
          <Navigation />
          <div className="flex justify-center items-center min-h-[60vh]">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
          <Footer />
        </div>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}

