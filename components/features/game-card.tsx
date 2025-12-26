import Link from "next/link";
import Image from "next/image";
import { Game } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Gamepad2, Info } from "lucide-react";

interface GameCardProps {
    game: Game;
}

export function GameCard({ game }: GameCardProps) {
    return (
        <Card className="flex py-0 flex-col h-full overflow-hidden transition-all hover:ring-2 hover:ring-primary/50 group">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                {game.boxart_url ? (
                    <Image
                        src={game.boxart_url}
                        alt={game.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
                        <Gamepad2 className="h-12 w-12 opacity-20 animate-pulse" />
                    </div>
                )}
                <div className="absolute top-2 right-2">
                    <Badge variant="secondary" className="uppercase font-bold tracking-wider opacity-90 backdrop-blur-sm">
                        {game.platform}
                    </Badge>
                </div>
            </div>

            <CardHeader className="p-4 pb-2">
                <h3 className="line-clamp-1 font-semibold text-lg leading-tight" title={game.title}>
                    {game.title}
                </h3>
            </CardHeader>

            <CardContent className="p-4 pt-0 flex-1">
                <div className="flex flex-wrap gap-1 mt-1">
                    {game.regions.map((region) => (
                        <span key={region} className="text-xs text-muted-foreground uppercase bg-muted px-1.5 py-0.5 rounded">
                            {region}
                        </span>
                    ))}
                </div>
            </CardContent>

            <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full" size="sm">
                    <Link href={`/game/${game.slug}`}>
                        <Info className="mr-2 h-4 w-4" />
                        Details
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
