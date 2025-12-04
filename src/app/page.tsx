"use client";

import Navigation from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";
import ExtraSection from "@/components/modules/home/ExtraSection";
import RecommendedSection from "@/components/modules/home/RecommendedSection";
import TopRatedSection from "@/components/modules/home/TopRatedSection";
import TrendingSection from "@/components/modules/home/TrendingSection";
import { HomeBannerCarousel } from "@/components/shared/carousel/HomeBannerCarousel";
import {
  useHomeBannerQuery,
  useTrendingMediaQuery,
  useHighestRatedMediaQuery,
  useRecommendedMediaQuery,
} from "@/hooks/queries/usePublicMediaQuery";
import { BannerSkeleton, MovieCardGridSkeleton } from "@/components/shared/skeletons";

const HomePage = () => {
  const { data: bannerMedia, isLoading: isLoadingBanner } = useHomeBannerQuery();
  const { data: trendingMedia, isLoading: isLoadingTrending } = useTrendingMediaQuery();
  const { data: popularMedia, isLoading: isLoadingPopular } = useHighestRatedMediaQuery();
  const { data: recommendedMedia, isLoading: isLoadingRecommended } = useRecommendedMediaQuery();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16">
        <div className="my-10">
          {isLoadingBanner ? (
            <BannerSkeleton />
          ) : (
            <HomeBannerCarousel bannerMedias={bannerMedia || []} />
          )}
        </div>
        <div className="space-y-10 mt-10">
          {isLoadingTrending ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="h-8 w-48 bg-muted animate-pulse rounded" />
                <div className="h-9 w-20 bg-muted animate-pulse rounded" />
              </div>
              <MovieCardGridSkeleton count={5} />
            </div>
          ) : (
            <TrendingSection medias={trendingMedia || []} />
          )}
          {isLoadingPopular ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="h-8 w-32 bg-muted animate-pulse rounded" />
                <div className="h-9 w-20 bg-muted animate-pulse rounded" />
              </div>
              <MovieCardGridSkeleton count={5} />
            </div>
          ) : (
            <TopRatedSection medias={popularMedia || []} />
          )}
          {isLoadingRecommended ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="h-8 w-40 bg-muted animate-pulse rounded" />
                <div className="h-9 w-20 bg-muted animate-pulse rounded" />
              </div>
              <MovieCardGridSkeleton count={5} />
            </div>
          ) : (
            <RecommendedSection medias={recommendedMedia || []} />
          )}
        </div>
        <div className="mt-10">
          <ExtraSection />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
