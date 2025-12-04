"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Search, X } from "lucide-react";
import { Genre, StreamingPlatform } from "@/types/media";

const genreOptions = Object.values(Genre);
const platformOptions = Object.values(StreamingPlatform);

const currentYear = new Date().getFullYear();
const yearOptions = Array.from({ length: currentYear - 1899 }, (_, i) => currentYear - i);

interface SearchFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedGenres: string[];
  onGenresChange: (genres: string[]) => void;
  selectedPlatforms: string[];
  onPlatformsChange: (platforms: string[]) => void;
  priceType?: "buy" | "rent";
  onPriceTypeChange: (type?: "buy" | "rent") => void;
  minRating?: number;
  onMinRatingChange: (rating?: number) => void;
  minYear?: number;
  onMinYearChange: (year?: number) => void;
  onClearFilters: () => void;
}

export function SearchFilters({
  searchTerm,
  onSearchChange,
  selectedGenres,
  onGenresChange,
  selectedPlatforms,
  onPlatformsChange,
  priceType,
  onPriceTypeChange,
  minRating,
  onMinRatingChange,
  minYear,
  onMinYearChange,
  onClearFilters,
}: SearchFiltersProps) {
  const handleGenreToggle = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      onGenresChange(selectedGenres.filter((g) => g !== genre));
    } else {
      onGenresChange([...selectedGenres, genre]);
    }
  };

  const handlePlatformToggle = (platform: string) => {
    if (selectedPlatforms.includes(platform)) {
      onPlatformsChange(selectedPlatforms.filter((p) => p !== platform));
    } else {
      onPlatformsChange([...selectedPlatforms, platform]);
    }
  };

  const hasActiveFilters =
    selectedGenres.length > 0 ||
    selectedPlatforms.length > 0 ||
    priceType !== undefined ||
    minRating !== undefined ||
    minYear !== undefined;

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Filters</CardTitle>
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-8 px-2"
            >
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Search */}
        <div className="space-y-2">
          <Label>Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search movies..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <Separator />

        {/* Genres */}
        <div className="space-y-2">
          <Label>Genres</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {genreOptions.map((genre) => (
              <div key={genre} className="flex items-center space-x-2">
                <Checkbox
                  id={genre}
                  checked={selectedGenres.includes(genre)}
                  onCheckedChange={() => handleGenreToggle(genre)}
                />
                <Label
                  htmlFor={genre}
                  className="text-sm font-normal cursor-pointer capitalize"
                >
                  {genre.replace("_", " ")}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Streaming Platforms */}
        <div className="space-y-2">
          <Label>Streaming Platforms</Label>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {platformOptions.map((platform) => (
              <div key={platform} className="flex items-center space-x-2">
                <Checkbox
                  id={platform}
                  checked={selectedPlatforms.includes(platform)}
                  onCheckedChange={() => handlePlatformToggle(platform)}
                />
                <Label
                  htmlFor={platform}
                  className="text-sm font-normal cursor-pointer capitalize"
                >
                  {platform.replace("_", " ")}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Price Type */}
        <div className="space-y-2">
          <Label>Price Type</Label>
          <Select
            value={priceType || ""}
            onValueChange={(value) =>
              onPriceTypeChange(value === "all" ? undefined : (value as "buy" | "rent"))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="buy">Buy</SelectItem>
              <SelectItem value="rent">Rent</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Rating */}
        <div className="space-y-2">
          <Label>Minimum Rating</Label>
          <Select
            value={minRating?.toString() || ""}
            onValueChange={(value) =>
              onMinRatingChange(value === "all" ? undefined : Number(value))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((rating) => (
                <SelectItem key={rating} value={rating.toString()}>
                  {rating}+
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Release Year */}
        <div className="space-y-2">
          <Label>Release Year (From)</Label>
          <Select
            value={minYear?.toString() || ""}
            onValueChange={(value) =>
              onMinYearChange(value === "all" ? undefined : Number(value))
            }
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent className="max-h-[200px]">
              <SelectItem value="all">All</SelectItem>
              {yearOptions.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}

