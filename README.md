# 🌌 NASA APOD Explorer

An elegant web application for exploring NASA's Astronomy Picture of the Day (APOD) archive. Discover stunning images and fascinating facts about our universe, from June 16, 1995 to today.

![NASA APOD Explorer](public/placeholder-logo.svg)

## ✨ Features

- **📅 Interactive Date Navigation** - Click calendar to jump to any date since 1995, or use year/month selectors for instant navigation
- **🖼️ Daily APOD Display** - View today's astronomy picture with full details, title, and explanation
- **🎨 Image Gallery** - Browse recent pictures from the last 10 days with beautiful thumbnails
- **🔍 Detailed View Modal** - Click any image to see full explanation, metadata, copyright info, and download links
- **⚡ Smart Caching** - API responses are cached for 1 hour, reducing external calls while keeping data fresh
- **📱 Fully Responsive** - Beautiful design that works seamlessly on mobile, tablet, and desktop
- **🌙 Dark Theme** - Eye-friendly dark interface optimized for viewing astronomical imagery
- **⌚ Real-time Updates** - Automatic data fetching and instant UI updates

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- NASA API Key (free from [api.nasa.gov](https://api.nasa.gov/))

### Installation

1. **Clone or download the project**
   \`\`\`bash
   git clone <repository-url>
   cd nasa-apod-explorer
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   pnpm install
   \`\`\`

3. **Get your NASA API Key**
   - Visit [api.nasa.gov](https://api.nasa.gov/)
   - Sign up and generate a free API key
   - The "DEMO_KEY" works for testing but has rate limits

4. **Set up environment variables**
   - In the Vercel v0 environment, add your API key:
     - Go to the **Vars** section in the sidebar
     - Add `NASA_API_KEY` with your API key from nasa.gov

5. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   pnpm dev
   \`\`\`

6. **Open in your browser**
   - Navigate to `http://localhost:3000`
   - Start exploring!

## 📖 How It Works

### Architecture Overview

\`\`\`
┌─────────────────────────────────────────────────┐
│           Frontend (React/Next.js)              │
├─────────────────────────────────────────────────┤
│ • Dashboard Card (Today's APOD)                 │
│ • Date Picker (Interactive Calendar)            │
│ • Image Gallery (Recent Pictures)               │
│ • Image Details Modal (Full Information)        │
└────────────┬────────────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────────────┐
│        Backend API Routes (Next.js)             │
├─────────────────────────────────────────────────┤
│ • /api/apod - Fetch single APOD                 │
│ • /api/apod-gallery - Fetch multiple APODs      │
│ • In-memory caching with 1-hour TTL             │
└────────────┬────────────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────────────┐
│       NASA APOD API (External Service)          │
├─────────────────────────────────────────────────┤
│ https://api.nasa.gov/planetary/apod             │
└─────────────────────────────────────────────────┘
\`\`\`

### Data Flow

1. **User selects a date** via the interactive date picker
2. **Frontend fetches from `/api/apod?date=YYYY-MM-DD`**
3. **Backend checks cache** - if found and not expired, return cached data
4. **If not cached**, backend calls NASA APOD API with the user's API key
5. **Response is cached** for 1 hour to reduce API calls
6. **Frontend renders** the image with title, explanation, and metadata
7. **User can click "View Description"** to open a detailed modal with additional options

### Key Components

#### Dashboard Card (`components/dashboard-card.tsx`)
- Displays the current/selected APOD image
- Shows title and brief description
- Provides "View Description" button to open full details
- Loading states with skeleton UI

#### Date Picker (`components/date-picker.tsx`)
- Interactive calendar with click-to-select functionality
- Year and month dropdown selectors for quick navigation
- Date range constrained to 1995-06-16 onwards
- Previous/Next day buttons
- Visual indication of selected date

#### Image Gallery (`components/image-gallery.tsx`)
- Displays thumbnail grid of recent images
- Hover effects and transitions
- Click any thumbnail to load and view its details
- Responsive grid layout (1-5 columns depending on screen size)

#### Image Details Modal (`components/image-details.tsx`)
- Full-screen modal with complete APOD information
- Mounted state management to prevent hydration errors
- Image with fallback to standard URL if HD fails
- Download button links to HD and standard images
- Copyright attribution
- Close button with keyboard support

#### API Routes

**GET `/api/apod?date=YYYY-MM-DD`**
- Returns APOD data for a specific date
- Implements in-memory caching (1-hour TTL)
- Handles date validation and error scenarios
- Fallback to demo key if API key not configured

**GET `/api/apod-gallery?days=10`**
- Returns multiple APODs for recent days
- Supports configurable range (default 10, max 30)
- Manages cache size to prevent memory issues
- Returns array of APOD objects with all metadata

## 🛠️ Technology Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **HTTP Client**: Fetch API
- **API Source**: NASA APOD API

## 📁 Project Structure

\`\`\`
nasa-apod-explorer/
├── app/
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Main dashboard page
│   ├── globals.css         # Global styles and design tokens
│   └── api/
│       ├── apod/route.ts   # Single APOD endpoint
│       └── apod-gallery/route.ts  # Gallery endpoint
├── components/
│   ├── dashboard-card.tsx      # Today's APOD display
│   ├── date-picker.tsx         # Calendar and date selection
│   ├── image-gallery.tsx       # Recent images grid
│   ├── image-details.tsx       # Detailed modal view
│   ├── theme-provider.tsx      # Theme configuration
│   └── ui/                     # shadcn/ui components
├── public/                 # Static assets
├── package.json            # Dependencies
└── README.md              # This file
\`\`\`

## 🎨 Design & Customization

### Color Scheme
- **Primary**: Cyan (`#00D9FF`) - Space exploration accent
- **Secondary**: Dark background (`#0F0F0F`) - Astronomy-friendly
- **Accent**: Slate grays for contrast and readability
- **Success/Info**: Emerald and blue for status indicators

### Typography
- **Headings**: Inter (Sans-serif) - Clean and modern
- **Body**: Geist (Sans-serif) - Readable and friendly

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔧 Configuration

### Environment Variables

Add these to the **Vars** section in v0:

\`\`\`
NASA_API_KEY=your_api_key_from_nasa_gov
\`\`\`

### Optional Customization

Edit `app/globals.css` to customize:
- Color tokens (--primary, --secondary, etc.)
- Border radius (--radius)
- Font families

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect repository to Vercel
3. Add `NASA_API_KEY` environment variable in Vercel project settings
4. Deploy with one click!

### Deploy to Other Platforms

Make sure to set the `NASA_API_KEY` environment variable before deployment.

## 📊 API Rate Limits

- **NASA APOD API**: 50 requests/hour for demo key, unlimited for registered keys
- **Caching**: 1-hour TTL reduces API calls significantly
- **Gallery Cache**: Maintains up to 50 items with automatic cleanup

## 🐛 Troubleshooting

### Image Not Loading
- Check that your NASA API key is valid
- Verify `NASA_API_KEY` environment variable is set
- Try a different date that definitely has imagery (e.g., today)

### Calendar Not Opening
- Ensure JavaScript is enabled
- Try clearing browser cache
- Check browser console for errors

### Hydration Errors
- These are handled with proper `mounted` state checks
- No action needed - they won't affect functionality

## 📝 API Response Example

\`\`\`json
{
  "date": "2025-11-23",
  "title": "Dione and Rhea Ring Transit",
  "explanation": "Seen to the left of Saturn's banded planetary disk, small icy moons Dione and Rhea are caught passing in front of the gas giant's extensive ring system...",
  "url": "https://apod.nasa.gov/apod/image/2511/dione_rhea_cassini_960.jpg",
  "hdurl": "https://apod.nasa.gov/apod/image/2511/dione_rhea_cassini_1080.jpg",
  "copyright": "NASA, ESA, JPL, SSI; Processing: Juno Walls",
  "media_type": "image"
}
\`\`\`

## 🤝 Contributing

Have ideas for improvements? Feel free to:
1. Report issues
2. Suggest features
3. Submit pull requests

## 📄 License

This project uses NASA's public APOD API. Please refer to NASA's usage guidelines for image attribution and usage rights.

## 🙏 Credits

- **NASA APOD Archive**: Data source for all astronomy pictures
- **shadcn/ui**: Component library
- **Next.js**: React framework
- **Tailwind CSS**: Styling framework

## 📞 Support

For issues or questions:
- Check the Troubleshooting section above
- Review NASA APOD API documentation at [api.nasa.gov](https://api.nasa.gov/)
- Visit Next.js documentation at [nextjs.org](https://nextjs.org/)

---

**Happy exploring! 🚀✨**

*Discover the wonders of the universe, one picture at a time.*
