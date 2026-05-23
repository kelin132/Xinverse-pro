"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, Star, Download, X, Plus } from "lucide-react";

interface Movie {
  title: string;
  image?: string;
  imdbScore?: string;
  releaseYear?: string;
  synopsis?: string;
  description?: string;
  url?: string;
  sources?: Array<{ name: string; url: string; qualities?: string[] }>;
}

interface MovieCardProps {
  movie: Movie;
}

export function MovieCard({ movie }: MovieCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <>
      {/* Card */}
      <div
        className="movie-card group relative flex-shrink-0 cursor-pointer overflow-hidden rounded-lg bg-card"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="relative aspect-[2/3] w-36 sm:w-44">
          <Image
            src={imageError ? "/placeholder.jpg" : movie.image || "/placeholder.jpg"}
            alt={movie.title}
            fill
            className="object-cover"
            onError={() => setImageError(true)}
            unoptimized
          />

          {/* Overlay on Hover */}
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100">
            <div className="p-3">
              <button className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-110">
                <Play className="h-5 w-5" fill="currentColor" />
              </button>
              <h3 className="line-clamp-2 text-sm font-semibold text-white">
                {movie.title}
              </h3>
              <div className="mt-1 flex items-center gap-2 text-xs text-gray-300">
                {movie.imdbScore && (
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                    {movie.imdbScore}
                  </span>
                )}
                {movie.releaseYear && <span>{movie.releaseYear}</span>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-auto rounded-xl bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black/70"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Hero Image */}
            <div className="relative aspect-video w-full">
              <Image
                src={imageError ? "/placeholder.jpg" : movie.image || "/placeholder.jpg"}
                alt={movie.title}
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/90 text-primary-foreground transition-transform hover:scale-110">
                  <Play className="h-8 w-8" fill="currentColor" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">
                {movie.title}
              </h2>

              <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {movie.imdbScore && (
                  <span className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                    {movie.imdbScore} Rating
                  </span>
                )}
                {movie.releaseYear && <span>{movie.releaseYear}</span>}
              </div>

              <p className="mb-6 text-muted-foreground">
                {movie.synopsis || movie.description || "No description available."}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
                  <Play className="h-5 w-5" fill="currentColor" />
                  Play
                </button>
                <button className="flex items-center gap-2 rounded-lg bg-secondary px-5 py-2.5 font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80">
                  <Download className="h-5 w-5" />
                  Download
                </button>
                <button className="flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 font-semibold text-foreground transition-colors hover:bg-secondary">
                  <Plus className="h-5 w-5" />
                  Watchlist
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
