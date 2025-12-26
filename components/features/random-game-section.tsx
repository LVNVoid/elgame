import { api } from "@/lib/api";
import Link from "next/link";
import { GameCard } from "@/components/features/game-card";
import { Button } from "@/components/ui/button";

export async function RandomGameSection() {
    let randomGame;

    // Fallback data
    const fallbackGame = {
        slug: "super-mario-world-snes-us",
        rom_id: "SNES-SMW",
        title: "Super Mario World (Offline Demo)",
        platform: "snes",
        boxart_url: "https://thumbnails.libretro.com/Nintendo%20-%20Super%20Nintendo%20Entertainment%20System/Named_Boxarts/Super%20Mario%20World%20(USA).png",
        regions: ["us"],
        links: []
    };

    try {
        const res = await api.getRandomGame();
        randomGame = res.data.entry;
    } catch (e) {
        console.error("Failed to fetch random game:", e);
        randomGame = fallbackGame;
    }

    // Pass fallback status to UI if needed, or just render
    const isOffline = randomGame === fallbackGame;

    return (
        <>
            {/* Show warning if offline */}
            {isOffline && (
                <div className="bg-destructive/10 text-destructive text-center py-2 text-sm font-medium">
                    API Connection failed. Displaying offline demo data.
                </div>
            )}

            <section className="w-full py-12 md:py-24 lg:py-32 container px-4 md:px-6 mx-auto">
                <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
                    <div className="space-y-4">
                        <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Featured Pick</div>
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                            Try Something New
                        </h2>
                        <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Not sure what to play? Here's a random pick from our massive collection.
                            From hidden gems to all-time classics.
                        </p>
                        <div className="flex flex-col gap-2 min-[400px]:flex-row">
                            <Button asChild size="lg">
                                <Link href={`/game/${randomGame.slug}`}>
                                    Check it Out
                                </Link>
                            </Button>
                            <Button variant="outline" size="lg" asChild>
                                <Link href="/entry/random">
                                    Roll Again
                                </Link>
                            </Button>
                        </div>
                    </div>
                    <div className="mx-auto w-full max-w-[400px] lg:max-w-none">
                        <div className="transform rotate-3 transition-transform hover:rotate-0 duration-500">
                            <GameCard game={randomGame} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
