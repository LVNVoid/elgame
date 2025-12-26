import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download, HardDrive, Gamepad2, Globe } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Metadata } from "next";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
    const params = await props.params;
    try {
        const { data } = await api.getGameBySlug(params.slug);
        return {
            title: `${data.entry.title} - Elgame`,
            description: `Download ${data.entry.title} for ${data.entry.platform} on Elgame.`,
            openGraph: {
                images: [
                    {
                        url: data.entry.boxart_url || '/og-default.png',
                        width: 800,
                        height: 600,
                        alt: data.entry.title,
                    },
                ],
            },
        };
    } catch {
        return { title: 'Game Not Found' };
    }
}

export default async function GamePage(props: PageProps) {
    const params = await props.params;
    let game;
    try {
        const res = await api.getGameBySlug(params.slug);
        game = res.data.entry;
    } catch (error) {
        console.error("Error fetching game:", error);
        return (
            <div className="container py-24 text-center">
                <h1 className="text-3xl font-bold">Game not found</h1>
                <p className="text-muted-foreground my-4">The game could not be retrieved from the database.</p>
                <Button asChild className="mt-4">
                    <Link href="/search">Back to Search</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-8 px-4">
            <Button variant="ghost" className="mb-6 pl-0 hover:pl-2 transition-all" asChild>
                <Link href="/search">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Browse
                </Link>
            </Button>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Sidebar / Image */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="overflow-hidden rounded-xl border bg-muted shadow-lg aspect-[3/4] relative group">
                        {game.boxart_url ? (
                            <Image
                                src={game.boxart_url}
                                alt={game.title}
                                fill
                                priority
                                className="object-cover transition-transform duration-500 hover:scale-105"
                                sizes="(max-width: 1024px) 100vw, 33vw"
                            />
                        ) : (
                            <div className="flex h-full w-full items-center justify-center">
                                <Gamepad2 className="h-20 w-20 opacity-20" />
                            </div>
                        )}
                        <div className="absolute top-4 right-4">
                            <Badge className="text-lg py-1 px-3 shadow-md uppercase">{game.platform}</Badge>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Card>
                            <CardHeader className="p-4">
                                <div className="flex items-center text-muted-foreground mb-1">
                                    <Globe className="h-4 w-4 mr-2" />
                                    <span className="text-xs font-bold uppercase tracking-wider">Regions</span>
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {game.regions.map(r => (
                                        <Badge key={r} variant="secondary" className="uppercase text-xs">{r}</Badge>
                                    ))}
                                </div>
                            </CardHeader>
                        </Card>
                        <Card>
                            <CardHeader className="p-4">
                                <div className="flex items-center text-muted-foreground mb-1">
                                    <HardDrive className="h-4 w-4 mr-2" />
                                    <span className="text-xs font-bold uppercase tracking-wider">ID</span>
                                </div>
                                <div className="font-mono text-sm truncate" title={game.rom_id || "N/A"}>
                                    {game.rom_id || "N/A"}
                                </div>
                            </CardHeader>
                        </Card>
                    </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div>
                        <h1 className="text-4xl font-black tracking-tight mb-2 md:text-5xl">{game.title}</h1>
                        <div className="flex items-center space-x-2 text-muted-foreground">
                            <span>{game.platform.toUpperCase()}</span>
                            <span>•</span>
                            <span>{game.regions.join(", ").toUpperCase()}</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight flex items-center">
                            <Download className="mr-2 h-6 w-6 text-primary" />
                            Download Links
                        </h2>

                        <Card>
                            <CardContent className="p-0">
                                <div className="divide-y">
                                    {game.links.map((link, i) => (
                                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 gap-4 hover:bg-muted/50 transition-colors">
                                            <div className="space-y-1 overflow-hidden">
                                                <div className="font-medium truncate" title={link.filename}>
                                                    {link.filename}
                                                </div>
                                                <div className="text-xs text-muted-foreground flex items-center space-x-2">
                                                    <span>{link.host}</span>
                                                    <span>•</span>
                                                    <span>{link.size_str}</span>
                                                </div>
                                            </div>
                                            <Button asChild>
                                                <a href={link.url} target="_blank" rel="noopener noreferrer">
                                                    Download
                                                </a>
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        <p className="text-sm text-muted-foreground">
                            * Links are provided by external hosts. Elgame does not host any files directly.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
