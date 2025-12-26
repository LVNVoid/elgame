import { HeroSearch } from "@/components/features/hero-search";
import { Suspense } from "react";
import { RandomGameSection } from "@/components/features/random-game-section";
import { PopularPlatformsSection } from "@/components/features/popular-platforms-section";
import { PopulaPlatformsSkeleton, RandomGameSkeleton } from "@/components/features/skeletons";

export const revalidate = 3600; // Revalidate every hour

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-theme(spacing.16))]">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-muted/40 relative overflow-hidden">

        {/* Abstract background decorative elements */}
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl font-black text-primary rotate-12">GAME</div>
          <div className="absolute bottom-10 right-10 text-9xl font-black text-primary -rotate-12">OVER</div>
        </div>

        <div className="container px-4 md:px-6 relative z-10 mx-auto">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Relive Your <span className="text-primary">Childhood</span> Memories
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Discover and download thousands of retro games from the golden age of gaming.
                Preserved for generations to come.
              </p>
            </div>
            <div className="w-full max-w-sm space-y-2">
              <HeroSearch />
            </div>
          </div>
        </div>
      </section>

      {/* Random Pick Section with Streaming */}
      <Suspense fallback={<RandomGameSkeleton />}>
        <RandomGameSection />
      </Suspense>

      {/* Popular Platforms Section with Streaming */}
      <Suspense fallback={<PopulaPlatformsSkeleton />}>
        <PopularPlatformsSection />
      </Suspense>
    </div>
  );
}
