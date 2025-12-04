"use client";

import { useParams } from "next/navigation";
import { MovieForm } from "@/components/modules/dashboard/admin/movies/MovieForm";

export default function EditMoviePage() {
  const params = useParams();
  const movieId = params.id as string;

  return <MovieForm movieId={movieId} />;
}
