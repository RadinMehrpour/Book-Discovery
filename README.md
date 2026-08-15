# Book Discovery

A modern book discovery web application built with React and TypeScript.

Book Discovery allows users to search for books, authors, and genres using the Open Library API. Users can explore book details, discover related books, save their recent searches, and switch between light and dark mode.

## Features

- Search for books by title
- Search for books by author
- Search by genre
- View search results with book covers and basic information
- View detailed information about a book
- Get book recommendations based on the current book
- Search history stored locally
- Remove individual search history items
- Clear search history
- Light and dark mode
- Responsive design
- Loading and error states
- Accessible search controls

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Open Library API
- Local Storage

## Project Structure

```text
src/
├── components/
│   ├── BookCard.tsx
│   ├── BookGrid.tsx
│   ├── RecommendedBooks.tsx
│   ├── SearchBar.tsx
│   ├── SearchHistory.tsx
│   └── ThemeToggle.tsx
│
├── hooks/
│   ├── useBookRecommendations.ts
│   ├── useBookSearch.ts
│   └── useSearchHistory.ts
│
├── pages/
│   └── BookDetails.tsx
│
├── services/
│   └── openLibraryApi.ts
│
├── types/
│   ├── book.ts
│   └── search.ts
│
├── App.tsx
├── main.tsx
└── index.css
Getting Started
Prerequisites

Make sure you have Node.js and npm installed.

Installation

Clone the repository:

git clone https://github.com/YOUR_USERNAME/book-discovery.git

Navigate to the project:

cd book-discovery

Install dependencies:

npm install

Start the development server:

npm run dev

The application will be available at the local development URL provided by Vite.

Build for Production

To create a production build:

npm run build

To preview the production build locally:

npm run preview
API

This project uses the Open Library API to retrieve book and author information.

Open Library:

https://openlibrary.org/

The application uses the Search API and Works API to retrieve search results, book details, subjects, covers, and related information.

Data & Privacy

Search history is stored locally in the browser using localStorage.

No user account or personal data is required to use the application.

Current Status

The project is currently under development.

Implemented:

Book search
Author search
Genre search
Book details
Book recommendations
Search history
Dark/light mode
Responsive UI

Planned improvements may include pagination, improved recommendation scoring, URL-based search state, favorites, and further UI/UX improvements.

License
```
