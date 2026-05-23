"use client";

import { Search } from "lucide-react";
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

interface SearchResultsProps {
  query: string;
  movies: Movie[];
}

export function SearchResults({ query, movies }: SearchResultsProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          {query ? `Search results for "${query}"` : "Search Movies"}
        </h1>
        {query && (
          <p className="mt-2 text-muted-foreground">
            Found {movies.length} result{movies.length !== 1 ? "s" : ""}
          </p>
        )}
      </div>

      {!query && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 rounded-full bg-secondary p-6">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            Start searching
          </h2>
          <p className="text-muted-foreground">
            Enter a movie title in the search bar above to find movies.
          </p>
        </div>
      )}

      {query && movies.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 rounded-full bg-secondary p-6">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h2 className="mb-2 text-xl font-semibold text-foreground">
            No results found
          </h2>
          <p className="text-muted-foreground">
            Try searching with different keywords.
          </p>
        </div>
      )}

      {movies.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {movies.map((movie, index) => (
            <MovieCard key={`${movie.title}-${index}`} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}
