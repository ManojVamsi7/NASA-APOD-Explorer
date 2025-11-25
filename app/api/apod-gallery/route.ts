import { type NextRequest, NextResponse } from "next/server"

const galleryCache: { [key: string]: { data: any; expiry: number } } = {}
const CACHE_TTL = 60 * 60 * 1000 // 1 hour in milliseconds
const MAX_CACHE_SIZE = 50 // Maximum cached gallery requests

const NASA_API_KEY = process.env.NASA_API_KEY || "DEMO_KEY"

function getCacheKey(days: number): string {
  return `gallery_${days}`
}

function setCacheValue(key: string, data: any): void {
  if (Object.keys(galleryCache).length >= MAX_CACHE_SIZE) {
    // Remove oldest cache entry
    const oldestKey = Object.keys(galleryCache).reduce((oldest, current) => {
      return galleryCache[current].expiry < galleryCache[oldest].expiry ? current : oldest
    })
    delete galleryCache[oldestKey]
  }

  galleryCache[key] = {
    data,
    expiry: Date.now() + CACHE_TTL,
  }
}

function getCacheValue(key: string): any | null {
  const cached = galleryCache[key]
  if (!cached) return null
  if (Date.now() > cached.expiry) {
    delete galleryCache[key]
    return null
  }
  return cached.data
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const days = Math.min(Number.parseInt(searchParams.get("days") || "10"), 30)

  const cacheKey = getCacheKey(days)
  const cachedData = getCacheValue(cacheKey)
  if (cachedData) {
    return NextResponse.json(cachedData)
  }

  try {
    const today = new Date()
    const images = []

    // Fetch multiple days in parallel
    const promises = []
    for (let i = 0; i < days; i++) {
      const date = new Date(today)
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]

      promises.push(
        fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${dateStr}`)
          .then((res) => (res.ok ? res.json() : null))
          .catch(() => null),
      )
    }

    const results = await Promise.all(promises)
    const validResults = results.filter((r) => r !== null)

    setCacheValue(cacheKey, validResults)

    return NextResponse.json(validResults)
  } catch (error) {
    console.error("Error fetching gallery:", error)
    return NextResponse.json({ error: "Failed to fetch gallery data" }, { status: 500 })
  }
}
