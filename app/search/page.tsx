import { api } from "@/lib/api";
import { GameCard } from "@/components/features/game-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeroSearch } from "@/components/features/hero-search";

export default async function SearchPage(props: {
    searchParams?: Promise<{
        q?: string;
        page?: string;
        platforms?: string;
    }>;
}) {
    const searchParams = await props.searchParams;
    const query = searchParams?.q || "";
    const page = Number(searchParams?.page) || 1;
    const platform = searchParams?.platforms;

    const platformsFilter = platform ? [platform] : undefined;

    // If no query and no platform, just show something generic or empty state
    // ideally we should show 'latest' or 'popular', but API doesn't support that directly easily without search key
    // We will search for 'a' to get some results if empty, or handle empty state.
    // Actually, let's search for "Mario" if completely empty to show *something* demo-like, or just empty.

    let data;
    try {
        if (query || platform) {
            data = await api.searchGames({
                search_key: query,
                page,
                platforms: platformsFilter,
                max_results: 24
            });
        }
    } catch (e) {
        console.error("Search API failed:", e);
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Search Results</h1>
                    <p className="text-muted-foreground">
                        {data ? `Found ${data.data.total_results} results` : "Search for your favorite games"}
                    </p>
                </div>
                <div className="w-full md:w-auto">
                    <HeroSearch />
                </div>
            </div>

            {!data ? (
                <div className="text-center py-20 text-muted-foreground">
                    Try searching for a game name or selecting a platform.
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                        {data.data.results.map((game) => (
                            <GameCard key={game.slug} game={game} />
                        ))}
                    </div>

                    {data.data.results.length === 0 && (
                        <div className="text-center py-20 text-muted-foreground">
                            No results found for "{query}". Try a different term.
                        </div>
                    )}

                    {/* Pagination Controls */}
                    <div className="flex justify-center gap-4 mt-12">
                        <Button
                            variant="outline"
                            disabled={page <= 1}
                            asChild={page > 1}
                        >
                            {page > 1 ? (
                                <Link href={{ query: { ...searchParams, page: page - 1 } }}>
                                    Previous
                                </Link>
                            ) : (
                                <span>Previous</span>
                            )}
                        </Button>
                        <div className="flex items-center text-sm font-medium">
                            Page {page} of {data.data.total_pages}
                        </div>
                        <Button
                            variant="outline"
                            disabled={page >= data.data.total_pages}
                            asChild={page < data.data.total_pages}
                        >
                            {page < data.data.total_pages ? (
                                <Link href={{ query: { ...searchParams, page: page + 1 } }}>
                                    Next
                                </Link>
                            ) : (
                                <span>Next</span>
                            )}
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}
