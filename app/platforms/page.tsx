import { api } from "@/lib/api";
import Link from "next/link";
import { Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

export const revalidate = 86400; // Cache for 24 hours

export default async function PlatformsPage() {
    let data;
    try {
        data = await api.getPlatforms();
    } catch (e) {
        console.error("Failed to fetch platforms:", e);
        // Return empty or fallback
        data = { data: { platforms: {} } };
    }

    const platforms = Object.entries(data.data.platforms).filter(([_, p]) => p.name);

    // Group by Brand for better organization
    const grouped: Record<string, typeof platforms> = {};

    platforms.forEach(p => {
        const brand = p[1].brand || "Other";
        if (!grouped[brand]) grouped[brand] = [];
        grouped[brand].push(p);
    });

    // Sort brands alphabetically, but put Nintendo, Sony, Sega first
    const priorityBrands = ["Nintendo", "Sony", "Sega", "Microsoft", "Atari"];
    const brands = Object.keys(grouped).sort((a, b) => {
        const idxA = priorityBrands.indexOf(a);
        const idxB = priorityBrands.indexOf(b);
        if (idxA !== -1 && idxB !== -1) return idxA - idxB;
        if (idxA !== -1) return -1;
        if (idxB !== -1) return 1;
        return a.localeCompare(b);
    });

    return (
        <div className="container mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold tracking-tight mb-8">All Platforms</h1>

            <div className="space-y-12">
                {brands.map(brand => (
                    <div key={brand}>
                        <h2 className="text-2xl font-semibold mb-6 flex items-center">
                            <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg">
                                {brand}
                            </span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                            {grouped[brand].map(([id, platform]) => (
                                <Link
                                    key={id}
                                    href={`/search?platforms=${id}`}
                                    className="group flex flex-col items-center gap-3 rounded-lg border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/50 text-center"
                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted transition-colors group-hover:bg-primary/10">
                                        <Layers className="h-6 w-6 text-muted-foreground group-hover:text-primary" />
                                    </div>
                                    <span className="font-medium text-sm group-hover:text-primary transition-colors">
                                        {platform.name}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
