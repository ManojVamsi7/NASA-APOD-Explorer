"use client"

import type React from "react"

import { Calendar, ChevronLeft, ChevronRight } from "lucide-react"

interface DatePickerProps {
  selectedDate: string
  onDateChange: (date: string) => void
  onPrevious: () => void
  onNext: () => void
}

export default function DatePicker({ selectedDate, onDateChange, onPrevious, onNext }: DatePickerProps) {
  const handleDateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onDateChange(e.target.value)
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-4">
      <div className="flex items-center gap-2 text-primary">
        <Calendar size={20} />
        <h3 className="font-semibold">Select Date</h3>
      </div>

      {/* Date Input */}
      <input
        type="date"
        value={selectedDate}
        onChange={handleDateInput}
        className="w-full px-3 py-2 bg-background border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
        max={new Date().toISOString().split("T")[0]}
        min="1995-06-16"
      />

      {/* Navigation */}
      <div className="flex gap-2">
        <button
          onClick={onPrevious}
          className="flex-1 flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-lg transition-colors"
        >
          <ChevronLeft size={18} />
          <span className="text-sm">Previous</span>
        </button>
        <button
          onClick={onNext}
          className="flex-1 flex items-center justify-center gap-2 bg-muted hover:bg-muted/80 text-foreground px-3 py-2 rounded-lg transition-colors"
        >
          <span className="text-sm">Next</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  )
}
