"use client"

import { Loader2, ExternalLink } from "lucide-react"

interface APODData {
  title: string
  date: string
  explanation: string
  url: string
  hdurl?: string
  copyright?: string
  media_type: string
}

interface DashboardCardProps {
  data: APODData | null
  loading: boolean
  onDetailsClick: () => void
}

export default function DashboardCard({ data, loading, onDetailsClick }: DashboardCardProps) {
  if (loading || !data) {
    return (
      <div className="bg-card border border-border rounded-lg overflow-hidden aspect-video flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden space-y-4">
      {/* Image */}
      <div className="relative w-full aspect-video overflow-hidden bg-gradient-to-br from-background to-background/50">
        {data.media_type === "image" ? (
          <img
            src={data.url || "/placeholder.svg"}
            alt={data.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <p className="text-muted-foreground">Video content - {data.title}</p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-balance">{data.title}</h2>

        <p className="text-muted-foreground line-clamp-3 leading-relaxed">{data.explanation}</p>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <button
            onClick={onDetailsClick}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg transition-colors font-medium"
          >
            View Details
          </button>
          {data.hdurl && (
            <a
              href={data.hdurl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent/20 hover:bg-accent/30 text-accent px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <ExternalLink size={18} />
              HD
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
