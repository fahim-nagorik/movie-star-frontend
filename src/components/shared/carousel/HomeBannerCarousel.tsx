"use client";
import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { IMedia } from "@/types/media";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";

interface IHomeBannerCarouselProps {
  bannerMedias: (Pick<
    IMedia,
    | "id"
    | "title"
    | "posterUrl"
    | "description"
    | "rating"
    | "releaseYear"
    | "cast"
  > & {
    genre: string[];
  })[];
}

export function HomeBannerCarousel({ bannerMedias }: IHomeBannerCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  if (!bannerMedias || bannerMedias.length === 0) {
    return null;
  }

  return (
    <Carousel
      plugins={[plugin.current]}
      className="w-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent>
        {bannerMedias?.map((media, index) => (
          <CarouselItem key={index}>
            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="flex flex-col lg:flex-row gap-6 p-0">
                {/* Poster */}
                <div className="relative w-full lg:w-1/2 aspect-video lg:aspect-[4/5] rounded-lg overflow-hidden">
                  <Image
                    src={media.posterUrl!}
                    alt={media.title ?? "banner"}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="gap-1">
                      <Star className="size-3 fill-yellow-500 text-yellow-500" />
                      {media.rating}/10
                    </Badge>
                  </div>
                </div>

                {/* Info */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-4">
                  <div>
                    <h2 className="text-2xl lg:text-4xl font-bold mb-2 text-foreground">
                      {media.title}
                    </h2>
                    <p className="text-muted-foreground">{media.releaseYear}</p>
                  </div>

                  {/* Genre */}
                  {media.genre && media.genre.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {media.genre.map((g, i) => (
                        <Badge key={i} variant="outline">
                          {g}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-muted-foreground line-clamp-4">
                    {media.description}
                  </p>

                  {/* Cast */}
                  {media.cast && media.cast.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2 text-foreground">Cast</p>
                      <div className="flex flex-wrap gap-2">
                        {media.cast.slice(0, 5).map((member, i) => (
                          <Badge key={i} variant="secondary">
                            {member}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  );
}

