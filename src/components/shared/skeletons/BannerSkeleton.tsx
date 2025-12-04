import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export function BannerSkeleton() {
  return (
    <Card className="border-0 shadow-none bg-transparent">
      <CardContent className="flex flex-col lg:flex-row gap-6 p-0">
        {/* Poster */}
        <div className="relative w-full lg:w-1/2 aspect-video lg:aspect-[16/9] rounded-lg overflow-hidden">
          <Skeleton className="w-full h-full" />
        </div>

        {/* Info */}
        <div className="w-full lg:w-1/2 flex flex-col justify-end space-y-4">
          <div>
            <Skeleton className="h-8 w-3/4 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>

          {/* Genre */}
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-6 w-20" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-6 w-16" />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>

          {/* Cast */}
          <div>
            <Skeleton className="h-4 w-16 mb-2" />
            <div className="flex flex-wrap gap-2">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-28" />
              <Skeleton className="h-6 w-20" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

