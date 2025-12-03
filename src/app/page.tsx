import Navigation from "@/components/shared/navbar/Navbar";
import Footer from "@/components/shared/footer/Footer";
import ExtraSection from "@/components/modules/home/ExtraSection";
import RecommendedSection from "@/components/modules/home/RecommendedSection";
import TopRatedSection from "@/components/modules/home/TopRatedSection";
import TrendingSection from "@/components/modules/home/TrendingSection";
import { HomeBannerCarousel } from "@/components/shared/carousel/HomeBannerCarousel";
import { getPublicData } from "@/services/core/getPublicData";
import React from "react";

const HomePage = async () => {
  const bannerMedia = await getPublicData("media/home-banner");
  const trendingMedia = await getPublicData("media/trending");
  const popularMedia = await getPublicData("media/hightest-rated");
  const recommendedMedia = await getPublicData("media/admin-selected");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-16">
        <div className="my-10">
          <HomeBannerCarousel bannerMedias={bannerMedia || []} />
        </div>
        <div className="space-y-10 mt-10">
          <TrendingSection medias={trendingMedia || []} />
          <TopRatedSection medias={popularMedia || []} />
          <RecommendedSection medias={recommendedMedia || []} />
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
