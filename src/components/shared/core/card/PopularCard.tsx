"use client";
import Image from "next/image";
import { IMedia } from "@/types/media";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useRouter } from "next/navigation";

interface IPopularCardProps {
  media: IMedia;
}

export function PopularCard({ media }: IPopularCardProps) {
  const router = useRouter();

  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group bg-card border-border p-0 gap-0"
      onClick={() => router.push(`/media/${media.id}`)}
    >
      <div className="relative aspect-[2/3] overflow-hidden">
        <Image
          src={media.posterUrl}
          alt={media.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <CardContent className="p-4 space-y-2">
        <div className="flex items-center gap-1">
          <Star className="text-yellow-500 fill-yellow-500 size-4" />
          <span className="text-sm text-muted-foreground">{media.rating}/10</span>
        </div>
        <h3 className="font-semibold line-clamp-2 text-foreground group-hover:text-primary transition-colors">
          {media.title}
        </h3>
        <p className="text-xs text-muted-foreground">{media.releaseYear}</p>
      </CardContent>
    </Card>
  );
}

