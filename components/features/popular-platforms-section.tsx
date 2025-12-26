import { api } from "@/lib/api";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Layers } from "lucide-react";

export async function PopularPlatformsSection() {
    let platformsData;

    const fallbackPlatforms = {
        "snes": { name: "Super Nintendo", brand: "Nintendo" },
        "nes": { name: "Nintendo Entertainment System", brand: "Nintendo" },
        "gba": { name: "Game Boy Advance", brand: "Nintendo" },
        "n64": { name: "Nintendo 64", brand: "Nintendo" },
        "ps1": { name: "PlayStation", brand: "Sony" },
        "nds": { name: "Nintendo DS", brand: "Nintendo" }
    };

    try {
        const res = await api.getPlatforms();
        platformsData = res.data.platforms;
    } catch (e) {
        console.error("Failed to fetch platforms:", e);
        platformsData = fallbackPlatforms;
    }

    // Pick some popular platforms manually or just show first few
    const popularPlatformKeys = ['snes', 'nes', 'gba', 'n64', 'ps1', 'nds'];
    const popularPlatforms = popularPlatformKeys
        .map(key => ({ key, ...((platformsData as any)[key]) }))
        .filter(p => p && p.name); // Ensure it exists

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Popular Platforms</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Navigate our library by your favorite console.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 py-12 sm:grid-cols-3 md:grid-cols-4 lg:gap-12">
                    {popularPlatforms.map(platform => (
                        <Link
                            key={platform.key}
                            href={`/search?platforms=${platform.key}`}
                            className="group flex flex-col items-center gap-4 rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 transition-colors group-hover:bg-primary/20">
                                <Layers className="h-8 w-8 text-primary" />
                            </div>
                            <div className="text-center font-medium group-hover:text-primary transition-colors">
                                {platform.name}
                            </div>
                        </Link>
                    ))}
                    <div className="col-span-full text-center mt-8">
                        <Button variant="ghost" asChild>
                            <Link href="/platforms">View All Platforms</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
