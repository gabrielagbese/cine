# 🎬 3D Cinema Experience

An immersive 3D cinema experience built with React Three Fiber, featuring a beautifully designed Art Deco cinema with interactive movie browsing, seat selection, and trailer viewing.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-r181-black?style=flat-square&logo=three.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite)

## ✨ Features

- 🏛️ **Art Deco Cinema Design** - Beautifully crafted 3D cinema with authentic architectural details
- 🎥 **Movie Browsing** - Integration with TMDB API for real movie data and posters
- 🎟️ **Interactive Seat Selection** - Click-to-select seats in a 3D screening room
- 📺 **Trailer Viewing** - Watch YouTube trailers on the cinema screen
- 🎭 **Scroll-Based Navigation** - Smooth Theatre.js powered camera animations
- 🍿 **Detailed Interior** - Concession stand, ticket booth, and lobby areas
- ☁️ **Dynamic Environment** - Animated clouds and atmospheric lighting

## 🛠️ Tech Stack

| Category | Technologies |
|----------|-------------|
| **Frontend** | React 19, TypeScript |
| **3D Engine** | Three.js, React Three Fiber, Drei |
| **Animation** | Theatre.js, GSAP |
| **Styling** | Tailwind CSS v4 |
| **State** | Zustand |
| **Build** | Vite 7 |
| **API** | TMDB (The Movie Database) |

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm
- TMDB API key (free at [themoviedb.org](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/3d-cinema-experience.git
   cd 3d-cinema-experience
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Add your TMDB API key:
   ```
   VITE_TMDB_API_KEY=your_api_key_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/
│   ├── 3D/                    # All 3D scene components
│   │   ├── Experience.tsx     # Main 3D scene
│   │   ├── ChairsInstanced.tsx
│   │   ├── CinemaScreen.tsx
│   │   ├── CinemaMarquee.tsx
│   │   └── ...
│   ├── grass-component/       # Procedural grass system
│   └── ui/                    # UI components (sections, modals)
├── store/                     # Zustand state stores
├── services/                  # API services (TMDB)
├── hooks/                     # Custom React hooks
└── state.json                 # Theatre.js animation state
```

## 🎮 Controls

| Action | Control |
|--------|---------|
| Navigate | Scroll up/down |
| Toggle Orbit Mode | Click toggle button |
| Select Seat | Click on chair |
| Play Trailer | Click play button |
| Press 'E' | Toggle scroll binding (dev) |

## 🎨 Customization

### Changing Movies
Movies are fetched from TMDB. Modify the API query in `src/services/tmdb.ts` to show different movie categories.

### Adjusting Camera Animation
Camera keyframes are stored in `src/state.json`. Use Theatre.js Studio (development mode) to adjust animations:
- Press **E** to toggle scroll binding
- Use the Theatre.js panel to adjust keyframes

### Modifying Colors
The cinema uses a Wes Anderson-inspired pastel color palette defined in `Experience.tsx`:
```tsx
const COLORS = {
    facadeMain: "#e1d6c6",      // Warm cream
    facadeAccent: "#a8d5ba",    // Mint green
    facadeThird: "#f4a6b8",     // Coral pink
    // ...
};
```

## 📦 Building for Production

```bash
npm run build
```

The build output will be in the `dist/` folder, ready for deployment to any static hosting service.

## 🙏 Credits

- **Movie Data**: [The Movie Database (TMDB)](https://www.themoviedb.org/)
- **3D Models**: Various artists (see individual model credits)
- **Fonts**: [Limelight](https://fonts.google.com/specimen/Limelight) by Sorkin Type

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ and Three.js
</p>
