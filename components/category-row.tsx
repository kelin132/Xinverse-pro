"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./movie-card";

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

interface CategoryRowProps {
  title: string;
  movies: Movie[];
}

export function CategoryRow({ title, movies }: CategoryRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  if (!movies || movies.length === 0) {
    return null;
  }

  return (
    <section className="relative px-4 py-6 sm:px-6 lg:px-8">
      <h2 className="mb-4 text-xl font-bold text-foreground sm:text-2xl">
        {title}
      </h2>

      <div className="group relative">
        {/* Left Arrow */}
        <button
          onClick={() => scroll("left")}
          className="absolute -left-4 top-1/2 z-10 hidden h-full -translate-y-1/2 items-center justify-center bg-gradient-to-r from-background to-transparent px-2 opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
          aria-label="Scroll left"
        >
          <div className="rounded-full bg-secondary/80 p-2 backdrop-blur-sm transition-colors hover:bg-secondary">
            <ChevronLeft className="h-6 w-6 text-foreground" />
          </div>
        </button>

        {/* Movies Row */}
        <div
          ref={scrollRef}
          className="category-scroll flex gap-4 overflow-x-auto pb-4"
        >
          {movies.map((movie, index) => (
            <MovieCard key={`${movie.title}-${index}`} movie={movie} />
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => scroll("right")}
          className="absolute -right-4 top-1/2 z-10 hidden h-full -translate-y-1/2 items-center justify-center bg-gradient-to-l from-background to-transparent px-2 opacity-0 transition-opacity group-hover:opacity-100 sm:flex"
          aria-label="Scroll right"
        >
          <div className="rounded-full bg-secondary/80 p-2 backdrop-blur-sm transition-colors hover:bg-secondary">
            <ChevronRight className="h-6 w-6 text-foreground" />
          </div>
        </button>
      </div>
    </section>
  );
}
