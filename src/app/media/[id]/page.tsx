"use client";

import React, { useEffect, useState } from "react";
import { useSingleMovieQuery } from "@/hooks/queries/usePublicMediaQuery";
import Navigation from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";
import Image from "next/image";
import { Star, Calendar, DollarSign, Users, Film, Play, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { StreamingPlatform } from "@/types/media";
import { MovieDetailsSkeleton } from "@/components/shared/skeletons";

interface MovieDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default function MovieDetailsPage({ params }: MovieDetailsPageProps) {
  // In Next.js 15, params is a Promise
  const [id, setId] = useState<string | undefined>(undefined);
  
  useEffect(() => {
    params.then((resolvedParams) => {
      setId(resolvedParams.id);
    });
  }, [params]);

  const { data: movie, isLoading, error } = useSingleMovieQuery(id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-16">
          <MovieDetailsSkeleton />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold text-foreground">Movie Not Found</h1>
            <p className="text-muted-foreground">
              The movie you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/">
              <Button>Go to Home</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const streamingPlatformNames: Record<StreamingPlatform, string> = {
    netflix: "Netflix",
    disney_plus: "Disney+",
    amazon_prime: "Amazon Prime",
    hulu: "Hulu",
    youtube: "YouTube",
    self_hosted: "Self Hosted",
  };

  const calculatePrice = () => {
    if (movie.discount && movie.discountType) {
      if (movie.discountType === "percentage") {
        const discountedPrice = movie.price * (1 - movie.discount / 100);
        return {
          original: movie.price,
          discounted: discountedPrice,
          discount: movie.discount,
        };
      } else if (movie.discountType === "fixed") {
        return {
          original: movie.price,
          discounted: movie.price - movie.discount,
          discount: movie.discount,
        };
      }
    }
    return {
      original: movie.price,
      discounted: movie.price,
      discount: null,
    };
  };

  const priceInfo = calculatePrice();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Poster */}
          <div className="md:col-span-1">
            <div className="relative aspect-[2/3] overflow-hidden rounded-lg">
              <Image
                src={movie.posterUrl}
                alt={movie.title}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-1 lg:col-span-2 space-y-6">
            {/* Title and Rating */}
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                {movie.title}
              </h1>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <Star className="text-yellow-500 fill-yellow-500 size-5" />
                  <span className="text-lg font-semibold text-foreground">
                    {movie.rating}/10
                  </span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="size-4" />
                  <span>{movie.releaseYear}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="size-4" />
                  <span>{movie.viewCount} views</span>
                </div>
              </div>
            </div>

            {/* Genres */}
            {movie.genre && movie.genre.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {movie.genre.map((genre, index) => (
                  <Badge key={index} variant="secondary" className="text-sm">
                    {genre}
                  </Badge>
                ))}
              </div>
            )}

            {/* Description */}
            <div className="space-y-2">
              <h2 className="text-xl font-semibold text-foreground">Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                {movie.description}
              </p>
            </div>

            {/* Directors */}
            {movie.director && movie.director.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">Directors</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.director.map((director, index) => (
                    <Badge key={index} variant="outline">
                      {director}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Cast */}
            {movie.cast && movie.cast.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">Cast</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.cast.map((actor, index) => (
                    <Badge key={index} variant="outline">
                      {actor}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Streaming Platforms */}
            {movie.streamingPlatform && movie.streamingPlatform.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <Film className="size-5" />
                  Available On
                </h2>
                <div className="flex flex-wrap gap-2">
                  {movie.streamingPlatform.map((platform, index) => (
                    <Badge key={index} variant="default">
                      {streamingPlatformNames[platform as StreamingPlatform] || platform}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Price and Purchase */}
            <div className="space-y-4 p-6 border rounded-lg bg-card">
              <div className="flex items-center gap-2">
                <DollarSign className="size-5 text-primary" />
                <h2 className="text-xl font-semibold text-foreground">Pricing</h2>
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">
                    ${priceInfo.discounted.toFixed(2)}
                  </span>
                  {priceInfo.discount && (
                    <>
                      <span className="text-lg text-muted-foreground line-through">
                        ${priceInfo.original.toFixed(2)}
                      </span>
                      <Badge variant="destructive" className="text-sm">
                        {movie.discountType === "percentage"
                          ? `${priceInfo.discount}% OFF`
                          : `$${priceInfo.discount} OFF`}
                      </Badge>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground capitalize">
                  {movie.priceType} option
                </p>
              </div>
            </div>

            {/* Access Links */}
            {movie.accessLink && movie.accessLink.length > 0 && (
              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
                  <Play className="size-5" />
                  Watch Now
                </h2>
                <div className="flex flex-wrap gap-2">
                  {movie.accessLink.map((link, index) => (
                    <Link key={index} href={link} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" className="gap-2">
                        <ExternalLink className="size-4" />
                        Watch Link {index + 1}
                      </Button>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

