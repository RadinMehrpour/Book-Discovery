import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import SearchBar from './components/SearchBar'
import SearchHistory from './components/SearchHistory'
import BookGrid from './components/BookGrid'
import ThemeToggle from './components/ThemeToggle'
import BookDetails from './pages/BookDetails'
import { useBookSearch } from './hooks/useBookSearch'
import { useSearchHistory } from './hooks/useSearchHistory'
import type { SearchType } from './types/search'

function App() {
  const [query, setQuery] = useState('')
  const [searchType, setSearchType] =
    useState<SearchType>('all')

  const {
    books,
    isLoading,
    error,
    search,
  } = useBookSearch()

  const {
    history,
    addSearch,
    removeSearch,
    clearHistory,
  } = useSearchHistory()

  function handleSearch() {
    if (!query.trim()) {
      return
    }

    addSearch(query, searchType)
    search(query, searchType)
  }

  function handleHistorySelect(
    item: {
      query: string
      type: SearchType
    },
  ) {
    setQuery(item.query)
    setSearchType(item.type)
    search(item.query, item.type)
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <header className="mx-auto flex max-w-6xl justify-end px-6 pt-6">
              <ThemeToggle />
            </header>

            <section className="px-6 pb-16 pt-16">
              <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
                <span className="mb-4 rounded-full bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-white dark:text-zinc-900">
                  BOOK DISCOVERY
                </span>

                <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
                  Discover your next great book
                </h1>

                <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-500 dark:text-zinc-400 sm:text-lg">
                  Search for books, authors, and genres
                  and discover something worth reading.
                </p>

                <div className="mt-10 w-full">
                  <SearchBar
                    value={query}
                    searchType={searchType}
                    onChange={setQuery}
                    onTypeChange={setSearchType}
                    onSearch={handleSearch}
                  />
                </div>

                <SearchHistory
                  history={history}
                  onSelect={handleHistorySelect}
                  onRemove={removeSearch}
                  onClear={clearHistory}
                />
              </div>
            </section>

            <section className="px-6 pb-20">
              <div className="mx-auto max-w-6xl">
                {isLoading && (
                  <div className="py-20 text-center">
                    <p className="text-zinc-500 dark:text-zinc-400">
                      Searching books...
                    </p>
                  </div>
                )}

                {error && (
                  <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
                    {error}
                  </div>
                )}

                {!isLoading &&
                  !error &&
                  books.length > 0 && (
                    <>
                      <div className="mb-6">
                        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                          Search Results
                        </h2>

                        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                          Results for "{query}"
                        </p>
                      </div>

                      <BookGrid books={books} />
                    </>
                  )}

                {!isLoading &&
                  !error &&
                  query &&
                  books.length === 0 && (
                    <BookGrid books={books} />
                  )}
              </div>
            </section>
          </main>
        }
      />

      <Route
        path="/book/:id"
        element={<BookDetails />}
      />
    </Routes>
  )
}

export default App