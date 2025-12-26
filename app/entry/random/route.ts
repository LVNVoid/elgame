import { api } from "@/lib/api";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { data } = await api.getRandomGame();
    if (data.entry && data.entry.slug) {
        return NextResponse.redirect(new URL(`/game/${data.entry.slug}`, process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
    }
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  } catch (error) {
    console.error("Failed to fetch random game:", error);
    return NextResponse.redirect(new URL('/', process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'));
  }
}
