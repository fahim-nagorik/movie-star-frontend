"use client";
import PrimaryButton from "@/components/shared/buttons/PrimaryButton";
import { PopularCard } from "@/components/shared/core/card/PopularCard";
import { IMedia } from "@/types/media";
import Link from "next/link";

interface IRecommendedSectionProps {
  medias: IMedia[];
}

const RecommendedSection = ({ medias }: IRecommendedSectionProps) => {
  if (!medias || medias.length === 0) {
    return null;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl text-primary lg:text-2xl xl:text-3xl font-bold">
          Recommended
        </h2>
        <Link href="/search">
          <PrimaryButton
            variant="outline"
            btnText="See All"
            className="w-fit"
            isLoading={false}
            loadingText=""
            type="button"
          />
        </Link>
      </div>

      <div className="grid gap-4 grid-cols-[repeat(auto-fill,minmax(200px,1fr))] w-full">
        {medias.map((media: IMedia) => (
          <PopularCard key={media.id} media={media} />
        ))}
      </div>
    </div>
  );
};

export default RecommendedSection;

