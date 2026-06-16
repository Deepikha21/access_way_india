# ♿ AccessMap India
### Accessible Transport Crowd Map – Community-Driven Accessibility Reporting Platform

A full-stack React web application that empowers disabled commuters and the general public to collaboratively map and rate the accessibility of public transport locations across Indian cities.

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm v9+

### Installation
```bash
# Clone / open in VS Code
cd accessible-transport-crowd-map

# Install dependencies
npm install

# Start development server
npm start
```
App runs at **http://localhost:3000**

---

## 📁 Project Structure

```
accessible-transport-crowd-map/
├── public/
│   └── index.html              # HTML shell, Google Fonts, Leaflet CSS
├── src/
│   ├── App.js                  # Root component, page routing
│   ├── index.js                # React DOM entry, Leaflet CDN loader
│   ├── context/
│   │   └── AppContext.js       # Global state: locations, filters, reports
│   ├── components/
│   │   ├── Header.js           # Top nav with logo, page switcher, stats
│   │   ├── FilterPanel.js      # Left sidebar: search, city/type filters, legend
│   │   ├── MapView.js          # Leaflet map with custom markers + popups
│   │   ├── LocationPanel.js    # Right panel: location detail + reports list
│   │   ├── ReportForm.js       # Accessibility report submission form
│   │   └── AddLocationModal.js # Modal to add new transport locations
│   ├── pages/
│   │   ├── MapPage.js          # Map layout (Filter + Map + Detail)
│   │   └── Dashboard.js        # Analytics dashboard with charts
│   └── styles/
│       └── global.css          # CSS variables, global resets, Leaflet overrides
├── .vscode/
│   ├── settings.json           # Editor preferences
│   └── extensions.json         # Recommended VS Code extensions
├── package.json
└── README.md
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗺️ **Interactive Map** | Leaflet-powered map with color-coded accessibility markers for all locations |
| 🔍 **Search & Filter** | Filter by city (Chennai, Bengaluru, Coimbatore…), transport type (Metro, Bus, Railway), and name search |
| ♿ **Status Reporting** | Community members mark locations as Accessible / Partial / Not Accessible |
| ⭐ **Star Ratings** | Rate accessibility on a 1–5 scale |
| 💬 **Comments** | Descriptive text reports with conditions observed |
| 📷 **Image Upload** | Attach photo evidence to reports |
| 📊 **Dashboard** | KPIs, donut chart, city breakdown bar charts, top/worst lists |
| ➕ **Add Locations** | Any user can add new transport locations to the map |
| 💾 **Local Persistence** | Reports and locations saved to localStorage |

---

## 🏙️ Pre-loaded Locations

- Chennai Central Metro Station
- Koyambedu Bus Terminus  
- Majestic Metro Station (Bengaluru)
- Coimbatore Railway Station
- T Nagar Bus Stop (Chennai)
- Silk Board Bus Stop (Bengaluru)
- Chennai Airport Metro

---

## 🎨 Tech Stack

- **React 18** – Component architecture
- **React Context API** – Global state management
- **Leaflet.js** – Interactive mapping
- **Lucide React** – Icon library
- **Google Fonts** – Fraunces (display) + DM Sans (body)
- **CSS Custom Properties** – Design system tokens
- **localStorage** – Client-side data persistence

---

## 🔧 Extending the App

### Add more cities
Edit `CITIES` array in `AddLocationModal.js` and `INITIAL_LOCATIONS` in `AppContext.js`.

### Connect to a backend
Replace the `addReport` / `addLocation` functions in `AppContext.js` with API calls.

### Add authentication
Wrap the app with an auth provider and pass real user data to reports.

---

## 🌐 Deployment

```bash
npm run build
# Deploy the /build folder to Netlify, Vercel, or any static host
```

---

## ♿ Accessibility Notes

This platform is built with accessibility in mind:
- Semantic HTML elements throughout
- High-contrast color palette (WCAG AA compliant greens/reds)
- Keyboard-navigable interactive elements
- Screen-reader friendly labels and ARIA where applicable

---

*Built to make Indian public transport more navigable for everyone.*
