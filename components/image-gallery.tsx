"use client"

interface APODData {
  title: string
  date: string
  explanation: string
  url: string
  hdurl?: string
  copyright?: string
  media_type: string
}

interface ImageGalleryProps {
  images: APODData[]
  onSelectImage: (image: APODData) => void
}

export default function ImageGallery({ images, onSelectImage }: ImageGalleryProps) {
  if (!images || images.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-8 text-center text-muted-foreground">
        Loading gallery...
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {images.map((image) => (
        <button
          key={image.date}
          onClick={() => onSelectImage(image)}
          className="group relative aspect-square rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-colors"
        >
          {image.media_type === "image" ? (
            <img
              src={image.url || "/placeholder.svg"}
              alt={image.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center text-xs text-muted-foreground p-1 text-center">
              Video
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end p-2">
            <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity line-clamp-2">
              {new Date(image.date).toLocaleDateString()}
            </p>
          </div>
        </button>
      ))}
    </div>
  )
}
