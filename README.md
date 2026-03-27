# React + Vite
# GameTracker

GameTracker is a React + Vite app that lets users save and manage favorite video games with Supabase.

## Features
- View all saved games
- Add a game
- Delete a game
- React Router navigation
- Supabase REST API using fetch

## Technologies
- React
- Vite
- React Router DOM
- Supabase
- Fetch API

## Run Locally

1. Clone the repo
2. Run `npm install`
3. Create a `.env` file in the root folder
4. Add:
   - `VITE_SUPABASE_URL=your_project_url`
   - `VITE_SUPABASE_ANON_KEY=your_anon_key`
5. Run `npm run dev`

## Supabase Table

Create a table called `games` with:
- title
- genre
- rating
