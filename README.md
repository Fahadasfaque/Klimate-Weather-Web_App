# 🌤️ Klimate - Modern Weather Dashboard

![Weather Dashboard Banner](public/banner-placeholder.png)

> _A sleek, glassmorphic weather dashboard delivering real-time forecasts with a premium user experience._

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![React Query](https://img.shields.io/badge/TanStack_Query-5.0-FF4154?style=for-the-badge&logo=react-query)](https://tanstack.com/query/latest)
[![Shadcn UI](https://img.shields.io/badge/Shadcn_UI-Components-000000?style=for-the-badge&logo=shadcnui)](https://ui.shadcn.com/)

---

## 🌟 Overview

**Klimate** is a state-of-the-art weather application built to demonstrate modern frontend capabilities. It combines accurate meteorological data with a beautiful, responsive interface featuring **glassmorphism**, **dynamic gradients**, and smooth interactions. Whether you're tracking local weather or planning a trip, Klimate provides the data you need in style.

## ✨ Key Features

- **🎨 Modern Glassmorphic Design**: A visually stunning UI with frosted glass cards, dynamic background meshes, and vibrant gradients.
- **🌍 Real-Time Weather Data**: Powered by the **OpenWeatherMap API** for accurate current conditions and forecasts.
- **📍 Smart Location Search**:
  - Instant city search with suggestions.
  - **Geolocation** support to automatically detect your local weather.
  - **Search History** to quickly revisit previous locations.
- **⭐ Favorites System**: Pin your most important cities for quick access.
- **📈 Interactive Charts**: Visualize temperature trends with beautiful, glowing line charts using **Recharts**.
- **🌗 Dark/Light Mode**: Fully responsive theme switching with persisted user preference.
- **📱 Responsive Layout**: Seamlessly adapts from desktop dashboards to mobile views.

---

## 🛠️ Tech Stack & Libraries

Built with the latest and greatest in the React ecosystem:

| Category       | Technology         | Usage                                                          |
| :------------- | :----------------- | :------------------------------------------------------------- |
| **Core**       | **React 19**       | Modern component-based architecture with Hooks.                |
| **Build Tool** | **Vite 7**         | Blazing fast development server and optimized builds.          |
| **Styling**    | **Tailwind CSS 3** | Utility-first CSS with custom configuration for glass effects. |
| **State/Data** | **TanStack Query** | Powerful async state management, caching, and data fetching.   |
| **Routing**    | **React Router 7** | dynamic client-side routing.                                   |
| **UI Library** | **Shadcn UI**      | Accessible, re-usable components (Radix UI based).             |
| **Icons**      | **Lucide React**   | Consistent, lightweight SVG icons.                             |
| **Charts**     | **Recharts**       | Responsive and customizable data visualization.                |
| **Utilities**  | **date-fns**       | Robust date parsing and formatting.                            |

---

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- An **OpenWeatherMap API Key**

### Installation

1.  **Clone the repository:**

    ```bash
    git clone https://github.com/your-username/klimate-weather-app.git
    cd klimate-weather-app
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your API key:

    ```env
    VITE_OPENWEATHER_API_KEY=your_api_key_here
    ```

4.  **Start the Development Server:**
    ```bash
    npm run dev
    ```

Visit `http://localhost:5173` to view the application.

---

## 🏗️ Architecture & Project Structure

The project follows a clean, feature-based directory structure:

- `src/api`: API configuration and fetch functions.
- `src/components`: Reusable UI components (both Shadcn UI and custom).
- `src/context`: Global context providers (Theme).
- `src/hooks`: Custom React hooks (useWeather, useGeolocation, useLocalStorage).
- `src/pages`: Main page views (WeatherDashboard, CityPage).
- `src/lib`: Utility functions (cn, validators).

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist` folder, ready for deployment to specialized hosts like Vercel or Netlify.

---

## 🎨 Credits

Designed and developed with ❤️ by **Fahad Asfaque**.

_Powered by OpenWeatherMap API._
