"use client";

import { Play, Info } from "lucide-react";
import Image from "next/image";

interface Movie {
  title: string;
  image?: string;
  synopsis?: string;
  description?: string;
  imdbScore?: string;
  releaseYear?: string;
}

interface HeroProps {
  movie: Movie | null;
}

export function Hero({ movie }: HeroProps) {
  if (!movie) {
    return (
      <section className="relative h-[85vh] w-full bg-card">
        <div className="hero-gradient absolute inset-0 z-10" />
        <div className="absolute bottom-32 left-0 z-20 max-w-2xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 text-balance text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
            Welcome to Xinverse Pro
          </h1>
          <p className="mb-8 text-pretty text-lg text-muted-foreground">
            Your ultimate destination for streaming movies, TV shows, and anime.
            Discover thousands of titles and start watching now.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              <Play className="h-5 w-5" fill="currentColor" />
              Browse Movies
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={movie.image || "/placeholder.jpg"}
          alt={movie.title}
          fill
          className="object-cover object-top"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute bottom-32 left-0 z-20 max-w-2xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-4 text-balance text-4xl font-bold text-foreground sm:text-5xl lg:text-6xl">
          {movie.title}
        </h1>

        <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
          {movie.imdbScore && (
            <span className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              {movie.imdbScore}
            </span>
          )}
          {movie.releaseYear && <span>{movie.releaseYear}</span>}
        </div>

        <p className="mb-8 line-clamp-3 text-pretty text-lg text-muted-foreground">
          {movie.synopsis || movie.description || "No description available."}
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
            <Play className="h-5 w-5" fill="currentColor" />
            Play Now
          </button>
          <button className="flex items-center gap-2 rounded-lg bg-secondary px-6 py-3 font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80">
            <Info className="h-5 w-5" />
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}
