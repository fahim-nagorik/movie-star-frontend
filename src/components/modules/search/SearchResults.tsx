"use client";

import { PopularCard } from "@/components/shared/core/card/PopularCard";
import { IMedia } from "@/types/media";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SearchResultsProps {
  movies: IMedia[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  page: number;
  onPageChange: (page: number) => void;
}

export function SearchResults({
  movies,
  meta,
  page,
  onPageChange,
}: SearchResultsProps) {
  if (movies.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-lg text-muted-foreground">No movies found</p>
        <p className="text-sm text-muted-foreground mt-2">
          Try adjusting your filters or search term
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Results Count */}
      {meta && (
        <div className="text-sm text-muted-foreground">
          Showing {movies.length} of {meta.total} movies
        </div>
      )}

      {/* Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <PopularCard key={movie.id} media={movie} />
        ))}
      </div>

      {/* Pagination */}
      {meta && meta.totalPage > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page - 1)}
            disabled={page === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, meta.totalPage) }, (_, i) => {
              let pageNum: number;
              if (meta.totalPage <= 5) {
                pageNum = i + 1;
              } else if (page <= 3) {
                pageNum = i + 1;
              } else if (page >= meta.totalPage - 2) {
                pageNum = meta.totalPage - 4 + i;
              } else {
                pageNum = page - 2 + i;
              }

              return (
                <Button
                  key={pageNum}
                  variant={page === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => onPageChange(pageNum)}
                  className="w-10"
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(page + 1)}
            disabled={page === meta.totalPage}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}

