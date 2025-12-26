import Link from "next/link"
import { ThemeToggle } from "../theme-toggle"
import { Gamepad2 } from "lucide-react"

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center mx-auto px-4">
                <Link href="/" className="flex items-center space-x-2 mr-6">
                    <Gamepad2 className="h-6 w-6" />
                    <span className="hidden font-bold sm:inline-block">Elgame</span>
                </Link>
                <nav className="flex items-center space-x-6 text-sm font-medium">
                    <Link
                        href="/platforms"
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                    >
                        Platforms
                    </Link>
                    <Link
                        href="/search"
                        className="transition-colors hover:text-foreground/80 text-foreground/60"
                    >
                        Search
                    </Link>
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-2">
                    <ThemeToggle />
                </div>
            </div>
        </header>
    )
}
