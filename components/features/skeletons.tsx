import { Skeleton } from "../ui/skeleton";

export function RandomGameSkeleton() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
                <div className="space-y-4">
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-20 w-full" />
                    <div className="flex gap-2">
                        <Skeleton className="h-10 w-32" />
                        <Skeleton className="h-10 w-32" />
                    </div>
                </div>
                <div className="mx-auto w-full max-w-[400px]">
                    <Skeleton className="aspect-[3/4] w-full rounded-xl" />
                </div>
            </div>
        </section>
    );
}

export function PopulaPlatformsSkeleton() {
    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/20">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="flex flex-col items-center space-y-4 text-center">
                    <Skeleton className="h-12 w-64" />
                    <Skeleton className="h-6 w-96" />
                </div>
                <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 py-12 sm:grid-cols-3 md:grid-cols-4 lg:gap-12">
                    {[...Array(6)].map((_, i) => (
                        <Skeleton key={i} className="h-48 w-full rounded-xl" />
                    ))}
                </div>
            </div>
        </section>
    );
}
