"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

export function HeroSearch() {
    const router = useRouter()
    const [query, setQuery] = useState("")

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`)
        }
    }

    return (
        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center space-x-2">
            <Input
                type="search"
                placeholder="Search for games..."
                className="bg-background/80 backdrop-blur-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit">
                <Search className="mr-2 h-4 w-4" />
                Search
            </Button>
        </form>
    )
}
