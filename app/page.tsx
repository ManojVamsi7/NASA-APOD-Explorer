"use client"

import { useState, useEffect } from "react"
import { Info } from "lucide-react"
import DashboardCard from "@/components/dashboard-card"
import DatePicker from "@/components/date-picker"
import ImageGallery from "@/components/image-gallery"
import ImageDetails from "@/components/image-details"

interface APODData {
  title: string
  date: string
  explanation: string
  url: string
  hdurl?: string
  copyright?: string
  media_type: string
}

export default function Home() {
  const [apodData, setApodData] = useState<APODData | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split("T")[0])
  const [loading, setLoading] = useState(true)
  const [showDetails, setShowDetails] = useState(false)
  const [galleryData, setGalleryData] = useState<APODData[]>([])

  // Fetch APOD data
  useEffect(() => {
    const fetchAPOD = async () => {
      setLoading(true)
      try {
        const response = await fetch(`/api/apod?date=${selectedDate}`)
        const data = await response.json()
        setApodData(data)
      } catch (error) {
        console.error("Error fetching APOD:", error)
      }
      setLoading(false)
    }

    fetchAPOD()
  }, [selectedDate])

  // Fetch gallery data (last 10 days)
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch("/api/apod-gallery?days=10")
        const data = await response.json()
        setGalleryData(data)
      } catch (error) {
        console.error("Error fetching gallery:", error)
      }
    }

    fetchGallery()
  }, [])

  const handlePreviousDay = () => {
    const date = new Date(selectedDate)
    date.setDate(date.getDate() - 1)
    setSelectedDate(date.toISOString().split("T")[0])
  }

  const handleNextDay = () => {
    const today = new Date()
    const date = new Date(selectedDate)
    date.setDate(date.getDate() + 1)
    if (date <= today) {
      setSelectedDate(date.toISOString().split("T")[0])
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary/80 flex items-center justify-center">
                <span className="text-primary-foreground font-bold">★</span>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-balance">NASA APOD Explorer</h1>
                <p className="text-muted-foreground text-sm">Astronomy Picture of the Day</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Today's APOD Section */}
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Display */}
            <div className="lg:col-span-2">
              <DashboardCard data={apodData} loading={loading} onDetailsClick={() => setShowDetails(true)} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Date Picker */}
              <DatePicker
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                onPrevious={handlePreviousDay}
                onNext={handleNextDay}
              />

              {/* Info Panel */}
              {apodData && !loading && (
                <div className="bg-card border border-border rounded-lg p-4 space-y-4">
                  <div className="flex items-center gap-2 text-primary">
                    <Info size={20} />
                    <h3 className="font-semibold">Quick Info</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wide">Date</p>
                      <p className="font-medium">
                        {new Date(apodData.date).toLocaleDateString("en-US", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    {apodData.copyright && (
                      <div>
                        <p className="text-muted-foreground text-xs uppercase tracking-wide">Credit</p>
                        <p className="font-medium">{apodData.copyright}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-muted-foreground text-xs uppercase tracking-wide">Type</p>
                      <p className="font-medium capitalize">{apodData.media_type}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Gallery Section */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Recent Pictures</h2>
            <ImageGallery
              images={galleryData}
              onSelectImage={(image) => {
                setApodData(image)
                setSelectedDate(image.date)
              }}
            />
          </div>
        </div>
      </main>

      {/* Details Modal */}
      {showDetails && apodData && <ImageDetails image={apodData} onClose={() => setShowDetails(false)} />}
    </div>
  )
}
