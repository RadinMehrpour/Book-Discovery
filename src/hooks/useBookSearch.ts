import { useState } from 'react'
import { searchBooks } from '../services/openLibraryApi'
import type { Book } from '../types/book'
import type { SearchType } from '../types/search'

export function useBookSearch() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function search(
    query: string,
    type: SearchType
  ) {
    if (!query.trim()) {
      setBooks([])
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await searchBooks(query, type)
      setBooks(data.docs)
    } catch {
      setError('Failed to search books')
      setBooks([])
    } finally {
      setIsLoading(false)
    }
  }

  return {
    books,
    isLoading,
    error,
    search,
  }
}