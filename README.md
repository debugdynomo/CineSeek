# 🎬 CineSeek (Movie Search Engine)

A sleek, responsive movie search engine built with **React** and **Vite**. CineSeek allows users to discover popular movies, search for specific titles using the TMDB API, and save their favorite films to a personalized list.

## ✨ Features

- **Trending Movies**: Instantly view currently popular movies on the home page.
- **Dynamic Search**: Search for any movie in real-time. 
- **Favorites System**: Save your favorite movies to a dedicated "Favorites" page using React Context.
- **Interactive UI**: Hover over movie cards to read the plot overview before diving in.
- **Responsive Design**: Looks great on both desktop and mobile devices.
- **Single Page Application**: Fast, seamless navigation using React Router.

## 🛠️ Tech Stack

- **Frontend Framework:** React (v19)
- **Build Tool:** Vite
- **Routing:** React Router DOM (v7)
- **Styling:** Custom CSS
- **API:** TMDB (The Movie Database) API

## 🚀 Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

- Node.js installed on your machine
- A TMDB API Key (You can get one for free at [themoviedb.org](https://www.themoviedb.org/))

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cineseek.git
   cd cineseek
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the API Key**
   - Open `src/services/api.js`
   - Replace the `API_KEY` variable with your own TMDB API key if desired.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173` to see the app in action!

## 🌐 Deployment

This project is optimized for deployment on Vercel. A `vercel.json` file is included to handle React Router client-side routing.

1. Push your code to GitHub.
2. Import the repository into your Vercel dashboard.
3. Deploy!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
