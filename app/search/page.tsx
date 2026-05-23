import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SearchResults } from "@/components/search-results";

const API_BASE = "https://apis.davidcyril.name.ng";

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

async function searchMovies(query: string) {
  try {
    const [fzResponse, nkiriResponse, movieResponse] = await Promise.all([
      fetch(`${API_BASE}/endpoints/movies/?url=fzmovies-search&query=${encodeURIComponent(query)}`, {
        cache: "no-store",
      }),
      fetch(`${API_BASE}/endpoints/movies/?url=nkiri-search&query=${encodeURIComponent(query)}`, {
        cache: "no-store",
      }),
      fetch(`${API_BASE}/endpoints/movies/?url=movie-search&query=${encodeURIComponent(query)}`, {
        cache: "no-store",
      }),
    ]);

    const [fzData, nkiriData, movieData] = await Promise.all([
      fzResponse.json(),
      nkiriResponse.json(),
      movieResponse.json(),
    ]);

    return [
      ...(fzData.result || []),
      ...(nkiriData.result || []),
      ...(movieData.result || []),
    ];
  } catch (error) {
    console.error("Error searching movies:", error);
    return [];
  }
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q: query } = await searchParams;
  const movies = query ? await searchMovies(query) : [];

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-24">
        <SearchResults query={query || ""} movies={movies} />
      </div>
      <Footer />
    </main>
  );
}
