import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { CategoryRow } from "@/components/category-row";
import { Footer } from "@/components/footer";

const API_BASE = "https://apis.davidcyril.name.ng";

async function fetchMovies(endpoint: string) {
  try {
    const response = await fetch(`${API_BASE}/endpoints/movies/?url=${endpoint}`, {
      next: { revalidate: 3600 },
    });
    const data = await response.json();
    return data.result || [];
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return [];
  }
}

export default async function Home() {
  const [fzMovies, nkiriMovies] = await Promise.all([
    fetchMovies("fzmovies-latest"),
    fetchMovies("nkiri-latest"),
  ]);

  const allMovies = [...fzMovies, ...nkiriMovies];
  const featuredMovie = allMovies[0] || null;
  
  // Split movies into categories
  const trending = allMovies.slice(0, 10);
  const popular = allMovies.slice(10, 20);
  const newReleases = allMovies.slice(5, 15);

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero movie={featuredMovie} />
      
      <div className="relative z-10 -mt-32 pb-16">
        <CategoryRow title="Trending Now" movies={trending} />
        <CategoryRow title="Popular Movies" movies={popular} />
        <CategoryRow title="New Releases" movies={newReleases} />
      </div>
      
      <Footer />
    </main>
  );
}
