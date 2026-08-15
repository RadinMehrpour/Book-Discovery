import { useEffect, useState } from 'react'
import { getRecommendedBooks } from '../services/openLibraryApi'
import type { Book } from '../types/book'

export function useBookRecommendations(
  subjects: string[] | undefined,
  currentBookKey: string | undefined,
) {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    async function loadRecommendations() {
      if (
        !subjects?.length ||
        !currentBookKey
      ) {
        setBooks([])
        return
      }

      setIsLoading(true)

      try {
        const recommendations =
          await getRecommendedBooks(
            subjects,
            currentBookKey,
          )

        setBooks(recommendations)
      } catch {
        setBooks([])
      } finally {
        setIsLoading(false)
      }
    }

    loadRecommendations()
  }, [subjects, currentBookKey])

  return {
    books,
    isLoading,
  }
}