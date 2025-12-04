"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  useGetMovieByIdQuery,
  useCreateMovieMutation,
  useUpdateMovieMutation,
} from "@/hooks/queries/useAdminMovieQuery";
import { ArrowLeft, Loader2 } from "lucide-react";
import { toast } from "sonner";

const genreOptions = [
  "action",
  "comedy",
  "drama",
  "horror",
  "thriller",
  "romance",
  "documentary",
  "sci_fi",
  "fantasy",
  "mystery",
];

const platformOptions = [
  "netflix",
  "disney_plus",
  "amazon_prime",
  "hulu",
  "youtube",
  "self_hosted",
];

const movieSchema = z.object({
  title: z.string().min(1, "Title is required").max(110),
  description: z.string().min(1, "Description is required").max(500),
  posterUrl: z.union([z.string().url("Invalid URL"), z.literal("")]).optional(),
  releaseYear: z
    .number()
    .int()
    .min(1900)
    .max(new Date().getFullYear()),
  genre: z.array(z.string()).min(1, "At least one genre is required"),
  director: z.array(z.string()).min(1, "At least one director is required"),
  cast: z.array(z.string()).min(1, "At least one cast member is required"),
  streamingPlatform: z
    .array(z.string())
    .min(1, "At least one platform is required"),
  accessLink: z
    .array(z.string().url("Invalid URL"))
    .min(1, "At least one access link is required"),
  rating: z.number().min(0).max(10).default(0).optional(),
  price: z.number().min(0),
  priceType: z.enum(["buy", "rent"]),
  discount: z.number().min(0).optional(),
  discountType: z.enum(["percentage", "fixed"]).optional(),
  discountExpiry: z.string().optional(),
  isActive: z.boolean().default(true),
});

type MovieFormData = z.infer<typeof movieSchema>;

interface MovieFormProps {
  movieId?: string;
}

export function MovieForm({ movieId }: MovieFormProps) {
  const router = useRouter();
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [directors, setDirectors] = useState<string[]>([""]);
  const [cast, setCast] = useState<string[]>([""]);
  const [accessLinks, setAccessLinks] = useState<string[]>([""]);
  const [posterFile, setPosterFile] = useState<File | null>(null);

  const isNew = !movieId || movieId === "new";
  const { data: movieData, isLoading: loading } = useGetMovieByIdQuery(
    isNew ? "" : movieId,
    !isNew // Only enable query when editing (not creating new)
  );
  const createMutation = useCreateMovieMutation();
  const updateMutation = useUpdateMovieMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<MovieFormData>({
    resolver: zodResolver(movieSchema),
    defaultValues: {
      isActive: true,
      rating: 0,
      genre: [],
      director: [],
      cast: [],
      streamingPlatform: [],
      accessLink: [],
    },
  });

  useEffect(() => {
    if (movieData && !isNew) {
      const movie = movieData;
      
      // Reset form with all values at once to ensure Select components receive values
      reset({
        title: movie.title,
        description: movie.description,
        posterUrl: movie.posterUrl,
        releaseYear: movie.releaseYear,
        rating: movie.rating || 0,
        price: movie.price,
        priceType: movie.priceType as "buy" | "rent",
        discount: movie.discount ?? undefined,
        discountType: (movie.discountType as "percentage" | "fixed") ?? undefined,
        isActive: movie.isActive,
        discountExpiry: movie.discountExpiry
          ? new Date(movie.discountExpiry).toISOString().split("T")[0]
          : undefined,
        genre: movie.genre || [],
        director: movie.director || [],
        cast: movie.cast || [],
        streamingPlatform: movie.streamingPlatform || [],
        accessLink: movie.accessLink || [],
      });

      setSelectedGenres(movie.genre || []);
      setSelectedPlatforms(movie.streamingPlatform || []);
      setDirectors(movie.director || [""]);
      setCast(movie.cast || [""]);
      setAccessLinks(movie.accessLink || [""]);
    }
  }, [movieData, isNew, reset]);

  const onSubmit = async (data: MovieFormData) => {
    // Validate that either posterUrl or file is provided
    const hasPosterUrl = data.posterUrl && data.posterUrl !== "";
    if (!posterFile && !hasPosterUrl) {
      toast.error("Please provide either a poster URL or upload a file");
      return;
    }

    // Prepare arrays
    const filteredDirectors = directors.filter((d) => d.trim() !== "");
    const filteredCast = cast.filter((c) => c.trim() !== "");
    const filteredAccessLinks = accessLinks.filter((l) => l.trim() !== "");

    // Validate arrays are not empty
    if (selectedGenres.length === 0) {
      toast.error("Please select at least one genre");
      return;
    }
    if (filteredDirectors.length === 0) {
      toast.error("Please add at least one director");
      return;
    }
    if (filteredCast.length === 0) {
      toast.error("Please add at least one cast member");
      return;
    }
    if (selectedPlatforms.length === 0) {
      toast.error("Please select at least one streaming platform");
      return;
    }
    if (filteredAccessLinks.length === 0) {
      toast.error("Please add at least one access link");
      return;
    }

    // Build form data with arrays
    const formData = {
      ...data,
      genre: selectedGenres,
      director: filteredDirectors,
      cast: filteredCast,
      streamingPlatform: selectedPlatforms,
      accessLink: filteredAccessLinks,
      // Remove posterUrl if a file is provided (backend will set it from file)
      posterUrl: posterFile
        ? undefined
        : hasPosterUrl
        ? data.posterUrl
        : undefined,
    };

    if (isNew) {
      createMutation.mutate(
        { data: formData, file: posterFile || undefined },
        {
          onSuccess: () => {
            router.push("/dashboard/admin/movies");
          },
        }
      );
    } else {
      updateMutation.mutate(
        {
          id: movieId!,
          data: formData,
          file: posterFile || undefined,
        },
        {
          onSuccess: () => {
            router.push("/dashboard/admin/movies");
          },
        }
      );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-3xl font-bold text-foreground">
          {isNew ? "Create Movie" : "Edit Movie"}
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit, (errors) => {
          console.log("Form validation errors:", errors);
          toast.error("Please fix the form errors before submitting");
        })}
        className="space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              {...register("title")}
              placeholder="Movie title"
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          {/* Release Year */}
          <div className="space-y-2">
            <Label htmlFor="releaseYear">Release Year *</Label>
            <Input
              id="releaseYear"
              type="number"
              {...register("releaseYear", { valueAsNumber: true })}
              placeholder="2024"
            />
            {errors.releaseYear && (
              <p className="text-sm text-destructive">
                {errors.releaseYear.message}
              </p>
            )}
          </div>

          {/* Poster URL */}
          <div className="space-y-2">
            <Label htmlFor="posterUrl">Poster URL</Label>
            <Input
              id="posterUrl"
              {...register("posterUrl")}
              placeholder="https://example.com/poster.jpg"
            />
            {errors.posterUrl && (
              <p className="text-sm text-destructive">
                {errors.posterUrl.message}
              </p>
            )}
          </div>

          {/* Or Upload File */}
          <div className="space-y-2">
            <Label htmlFor="posterFile">Or Upload Poster</Label>
            <Input
              id="posterFile"
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setPosterFile(file);
              }}
            />
          </div>

          {/* Rating */}
          <div className="space-y-2">
            <Label htmlFor="rating">Rating (0-10)</Label>
            <Input
              id="rating"
              type="number"
              step="0.1"
              {...register("rating", { valueAsNumber: true })}
              placeholder="0"
            />
            {errors.rating && (
              <p className="text-sm text-destructive">
                {errors.rating.message}
              </p>
            )}
          </div>

          {/* Price */}
          <div className="space-y-2">
            <Label htmlFor="price">Price *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              {...register("price", { valueAsNumber: true })}
              placeholder="9.99"
            />
            {errors.price && (
              <p className="text-sm text-destructive">
                {errors.price.message}
              </p>
            )}
          </div>

          {/* Price Type */}
          <div className="space-y-2">
            <Label htmlFor="priceType">Price Type *</Label>
            <Select
              value={watch("priceType") || ""}
              onValueChange={(value) => setValue("priceType", value as "buy" | "rent")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select price type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="buy">Buy</SelectItem>
                <SelectItem value="rent">Rent</SelectItem>
              </SelectContent>
            </Select>
            {errors.priceType && (
              <p className="text-sm text-destructive">
                {errors.priceType.message}
              </p>
            )}
          </div>

          {/* Discount */}
          <div className="space-y-2">
            <Label htmlFor="discount">Discount</Label>
            <Input
              id="discount"
              type="number"
              step="0.01"
              {...register("discount", { valueAsNumber: true })}
              placeholder="0"
            />
            {errors.discount && (
              <p className="text-sm text-destructive">
                {errors.discount.message}
              </p>
            )}
          </div>

          {/* Discount Type */}
          {watch("discount") && watch("discount")! > 0 && (
            <div className="space-y-2">
              <Label htmlFor="discountType">Discount Type</Label>
              <Select
                value={watch("discountType") || ""}
                onValueChange={(value) =>
                  setValue("discountType", value as "percentage" | "fixed")
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select discount type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentage">Percentage</SelectItem>
                  <SelectItem value="fixed">Fixed Amount</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Discount Expiry */}
          {watch("discount") && watch("discount")! > 0 && (
            <div className="space-y-2">
              <Label htmlFor="discountExpiry">Discount Expiry</Label>
              <Input
                id="discountExpiry"
                type="date"
                {...register("discountExpiry")}
              />
            </div>
          )}
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            {...register("description")}
            placeholder="Movie description"
            rows={4}
          />
          {errors.description && (
            <p className="text-sm text-destructive">
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Genres */}
        <div className="space-y-2">
          <Label>Genres *</Label>
          <div className="flex flex-wrap gap-2">
            {genreOptions.map((genre) => (
              <div key={genre} className="flex items-center space-x-2">
                <Checkbox
                  id={genre}
                  checked={selectedGenres.includes(genre)}
                  onCheckedChange={(checked) => {
                    const newGenres = checked
                      ? [...selectedGenres, genre]
                      : selectedGenres.filter((g) => g !== genre);
                    setSelectedGenres(newGenres);
                    setValue("genre", newGenres, { shouldValidate: true });
                  }}
                />
                <Label
                  htmlFor={genre}
                  className="text-sm font-normal cursor-pointer"
                >
                  {genre}
                </Label>
              </div>
            ))}
          </div>
          {selectedGenres.length === 0 && (
            <p className="text-sm text-destructive">
              At least one genre is required
            </p>
          )}
        </div>

        {/* Directors */}
        <div className="space-y-2">
          <Label>Directors *</Label>
          {directors.map((director, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={director}
                onChange={(e) => {
                  const newDirectors = [...directors];
                  newDirectors[index] = e.target.value;
                  setDirectors(newDirectors);
                  const filtered = newDirectors.filter((d) => d.trim() !== "");
                  setValue("director", filtered, { shouldValidate: true });
                }}
                placeholder="Director name"
              />
              {index === directors.length - 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setDirectors([...directors, ""])}
                  disabled={director.trim() === ""}
                >
                  Add
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Cast */}
        <div className="space-y-2">
          <Label>Cast *</Label>
          {cast.map((member, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={member}
                onChange={(e) => {
                  const newCast = [...cast];
                  newCast[index] = e.target.value;
                  setCast(newCast);
                  const filtered = newCast.filter((c) => c.trim() !== "");
                  setValue("cast", filtered, { shouldValidate: true });
                }}
                placeholder="Cast member name"
              />
              {index === cast.length - 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCast([...cast, ""])}
                  disabled={member.trim() === ""}
                >
                  Add
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Streaming Platforms */}
        <div className="space-y-2">
          <Label>Streaming Platforms *</Label>
          <div className="flex flex-wrap gap-2">
            {platformOptions.map((platform) => (
              <div key={platform} className="flex items-center space-x-2">
                <Checkbox
                  id={platform}
                  checked={selectedPlatforms.includes(platform)}
                  onCheckedChange={(checked) => {
                    const newPlatforms = checked
                      ? [...selectedPlatforms, platform]
                      : selectedPlatforms.filter((p) => p !== platform);
                    setSelectedPlatforms(newPlatforms);
                    setValue("streamingPlatform", newPlatforms, {
                      shouldValidate: true,
                    });
                  }}
                />
                <Label
                  htmlFor={platform}
                  className="text-sm font-normal cursor-pointer"
                >
                  {platform.replace("_", " ")}
                </Label>
              </div>
            ))}
          </div>
          {selectedPlatforms.length === 0 && (
            <p className="text-sm text-destructive">
              At least one platform is required
            </p>
          )}
        </div>

        {/* Access Links */}
        <div className="space-y-2">
          <Label>Access Links *</Label>
          {accessLinks.map((link, index) => (
            <div key={index} className="flex gap-2">
              <Input
                value={link}
                onChange={(e) => {
                  const newLinks = [...accessLinks];
                  newLinks[index] = e.target.value;
                  setAccessLinks(newLinks);
                  const filtered = newLinks.filter((l) => l.trim() !== "");
                  setValue("accessLink", filtered, { shouldValidate: true });
                }}
                placeholder="https://example.com/watch"
              />
              {index === accessLinks.length - 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setAccessLinks([...accessLinks, ""])}
                  disabled={link.trim() === ""}
                >
                  Add
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Is Active */}
        <div className="flex items-center space-x-2">
          <Checkbox
            id="isActive"
            checked={watch("isActive")}
            onCheckedChange={(checked) => setValue("isActive", checked as boolean)}
          />
          <Label htmlFor="isActive" className="cursor-pointer">
            Active
          </Label>
        </div>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={createMutation.isPending || updateMutation.isPending}
          >
            {createMutation.isPending || updateMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Movie"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

