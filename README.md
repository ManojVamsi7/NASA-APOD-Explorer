# 🌌 **NASA APOD Explorer**

An elegant web application for exploring NASA's Astronomy Picture of the Day (APOD) archive. Discover stunning images and fascinating facts about our universe—from **June 16, 1995** to **today**.

---

## ✨ **Features**

* **📅 Interactive Date Navigation** – Select any date since 1995 via calendar or year/month dropdowns
* **🖼️ Daily APOD Display** – See today’s astronomy picture with title & explanation
* **🎨 Image Gallery** – Browse recent APODs from the last 10 days
* **🔍 Detailed View Modal** – Full info, metadata, and download links
* **⚡ Smart Caching** – 1-hour API response caching
* **📱 Fully Responsive UI** – Mobile, tablet, desktop friendly
* **🌙 Dark Theme First** – Optimized for space imagery
* **⌚ Real-Time Updates** – Auto refresh & instant UI updates

---

## 🚀 **Getting Started**

### **Prerequisites**

* Node.js **18+**
* NASA API Key (free): [https://api.nasa.gov/](https://api.nasa.gov/)

---

### **Installation**

```bash
git clone <repository-url>
cd nasa-apod-explorer
```

```bash
npm install
# or
pnpm install
```

---

### **Add NASA API Key**

1. Visit **api.nasa.gov**
2. Generate an API key (DEMO_KEY works but has limits)
3. Add environment variable:

```
NASA_API_KEY=your_nasa_api_key
```

---

### **Run Development Server**

```bash
npm run dev
# or
pnpm dev
```

Then open:

```
http://localhost:3000
```

---

## 📖 **How It Works**

### **Architecture Overview**

```
Frontend (Next.js 16)
   • Dashboard Card (Today's APOD)
   • Date Picker
   • Image Gallery
   • Details Modal
          │
          ▼
Backend API Routes (Next.js)
   • /api/apod
   • /api/apod-gallery
          │
          ▼
NASA APOD API
```

---

## 🔁 **Data Flow**

1. User selects a date
2. `/api/apod?date=YYYY-MM-DD` is called
3. Cache checked (1-hour TTL)
4. If expired/missing → call NASA API
5. Response cached
6. UI updates instantly
7. Modal shows full details when clicked

---

## 🧩 **Key Components**

### 🪐 `dashboard-card.tsx`

* Displays the selected day’s APOD
* Skeleton loader
* “View Description” modal button

### 📅 `date-picker.tsx`

* Beautiful calendar
* Next/Prev day controls
* Supports dates from **1995-06-16** onward
* Month + Year dropdowns

### 🖼️ `image-gallery.tsx`

* Responsive grid (1–5 columns)
* Thumbnails with hover effects
* Click to open modal

### 🔍 `image-details.tsx`

* Full-screen modal
* Handles HD/SD fallbacks
* Copyright info
* Download buttons

---

## 🔧 **API Routes**

### **GET `/api/apod?date=YYYY-MM-DD`**

* Fetch single APOD
* Caches for 1 hour
* Validates date
* Falls back to demo key if missing

### **GET `/api/apod-gallery?days=10`**

* Fetch recent APODs (max 30)
* Returns array of APOD objects
* Automatic cache cleanup

---

## 🛠️ **Technology Stack**

* **Framework**: Next.js 16 (App Router)
* **Language**: TypeScript
* **Style**: Tailwind CSS v4
* **UI Library**: shadcn/ui
* **Icons**: Lucide React
* **API**: NASA APOD endpoint

---

## 📁 **Project Structure**

```
nasa-apod-explorer/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── api/
│       ├── apod/route.ts
│       └── apod-gallery/route.ts
├── components/
│   ├── dashboard-card.tsx
│   ├── date-picker.tsx
│   ├── image-gallery.tsx
│   ├── image-details.tsx
│   ├── theme-provider.tsx
│   └── ui/
├── public/
├── package.json
└── README.md
```

---

## 🎨 **Design System**

### **Color Palette**

* **Primary** – Cyan `#00D9FF`
* **Background** – Space black `#0F0F0F`
* **Neutral** – Slate grays
* **Accent** – Emerald & space blues

### **Typography**

* **Inter** – Headings
* **Geist** – Body text

### **Breakpoints**

* Mobile < 640px
* Tablet 640–1024px
* Desktop > 1024px

---

## 🔧 **Environment Variables**

```
NASA_API_KEY=your_api_key_here
```

Located in the Vercel “Vars” panel.

---

## 🚀 **Deployment**

### ✔ Deploy to Vercel (Recommended)

1. Push project to GitHub
2. Connect repo to Vercel
3. Add `NASA_API_KEY`
4. Click **Deploy**

### Other Deployments

Just ensure `NASA_API_KEY` is configured.

---

## 📊 **API Rate Limits**

* 50 req/hr with **DEMO_KEY**
* Unlimited for registered users
* 1-hour in-memory caching significantly reduces calls

---

## 🐛 **Troubleshooting**

### ❗ Image Not Loading

* Check NASA API key
* Ensure environment var is set
* Try today’s APOD

### ❗ Calendar Not Opening

* JavaScript disabled?
* Clear browser cache

### ❗ Hydration Warnings

* Safely handled internally

---

## 📝 **Sample API Response**

```json
{
  "date": "2025-11-23",
  "title": "Dione and Rhea Ring Transit",
  "explanation": "Seen to the left of Saturn's banded planetary disk...",
  "url": "https://apod.nasa.gov/apod/image/2511/dione_rhea_cassini_960.jpg",
  "hdurl": "https://apod.nasa.gov/apod/image/2511/dione_rhea_cassini_1080.jpg",
  "copyright": "NASA, ESA, JPL, SSI",
  "media_type": "image"
}
```

---

## 🤝 **Contributing**

Pull requests welcome!
You can help with:

* Bug fixes
* UI improvements
* New features

---

## 📄 **License**

This project utilizes NASA APOD API (public).
Follow NASA’s image usage guidelines.

---

## 🙏 **Credits**

* NASA APOD
* Next.js
* Tailwind CSS
* shadcn/ui
* Lucide React

---

## 🌠 **Happy Exploring!**

Discover the wonders of the universe—**one picture at a time**. 🚀✨
