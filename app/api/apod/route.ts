import { type NextRequest, NextResponse } from "next/server"

// Simple in-memory cache with expiry
const cache: { [key: string]: { data: any; expiry: number } } = {}
const CACHE_TTL = 60 * 60 * 1000 // 1 hour in milliseconds

const NASA_API_KEY = process.env.NASA_API_KEY || "DEMO_KEY"

function getCacheKey(date: string): string {
  return `apod_${date}`
}

function setCacheValue(key: string, data: any): void {
  cache[key] = {
    data,
    expiry: Date.now() + CACHE_TTL,
  }
}

function getCacheValue(key: string): any | null {
  const cached = cache[key]
  if (!cached) return null
  if (Date.now() > cached.expiry) {
    delete cache[key]
    return null
  }
  return cached.data
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const date = searchParams.get("date") || new Date().toISOString().split("T")[0]

  // Check cache first
  const cacheKey = getCacheKey(date)
  const cachedData = getCacheValue(cacheKey)
  if (cachedData) {
    return NextResponse.json(cachedData)
  }

  try {
    // Fetch from NASA API
    const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${date}`)

    if (!response.ok) {
      throw new Error(`NASA API error: ${response.status}`)
    }

    const data = await response.json()

    // Cache the result
    setCacheValue(cacheKey, data)

    return NextResponse.json(data)
  } catch (error) {
    console.error("Error fetching APOD:", error)
    return NextResponse.json({ error: "Failed to fetch APOD data" }, { status: 500 })
  }
}
