"use client"

import { Copy, Download, X } from "lucide-react"
import { useEffect, useState } from "react"

interface APODData {
  title: string
  date: string
  explanation: string
  url: string
  hdurl?: string
  copyright?: string
  media_type: string
}

interface ImageDetailsProps {
  image: APODData
  onClose: () => void
}

export default function ImageDetails({ image, onClose }: ImageDetailsProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(image.hdurl || image.url)
  }

  if (!mounted) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border sticky top-0 bg-card">
          <h2 className="text-2xl font-bold text-balance pr-4">{image.title}</h2>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Full Image */}
          {image.media_type === "image" && image.url && (
            <img
              src={image.hdurl || image.url}
              alt={image.title}
              className="w-full rounded-lg border border-border"
              onError={(e) => {
                const target = e.target as HTMLImageElement
                if (target.src === (image.hdurl || image.url)) {
                  target.src = image.url
                }
              }}
            />
          )}

          {/* Explanation */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary">Description</h3>
            <p className="text-foreground/90 leading-relaxed whitespace-pre-wrap">{image.explanation}</p>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Date</p>
              <p className="font-medium">
                {new Date(image.date).toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
            </div>
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Type</p>
              <p className="font-medium capitalize">{image.media_type}</p>
            </div>
          </div>

          {image.copyright && (
            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-muted-foreground text-xs uppercase tracking-wide mb-1">Credit</p>
              <p className="font-medium">{image.copyright}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            {image.hdurl && (
              <>
                <button
                  onClick={handleCopyUrl}
                  className="flex-1 flex items-center justify-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  <Copy size={18} />
                  Copy HD Link
                </button>
                <a
                  href={image.hdurl}
                  download
                  className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  <Download size={18} />
                  Download
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
