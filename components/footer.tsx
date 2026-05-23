import Link from "next/link";
import { Film, Github, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Film className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">
                Xinverse <span className="text-primary">Pro</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your ultimate destination for streaming movies, TV shows, and
              anime. Discover thousands of titles.
            </p>
          </div>

          {/* Browse */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Browse</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/movies" className="transition-colors hover:text-primary">
                  Movies
                </Link>
              </li>
              <li>
                <Link href="/tv-shows" className="transition-colors hover:text-primary">
                  TV Shows
                </Link>
              </li>
              <li>
                <Link href="/anime" className="transition-colors hover:text-primary">
                  Anime
                </Link>
              </li>
              <li>
                <Link href="/genres" className="transition-colors hover:text-primary">
                  Genres
                </Link>
              </li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Help</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/faq" className="transition-colors hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-primary">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Follow Us</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/kelin132/Xinverse-pro"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="rounded-full bg-secondary p-2 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Xinverse Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
