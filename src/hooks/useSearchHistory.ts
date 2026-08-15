import { useEffect, useState } from 'react'
import type { SearchType } from '../types/search'

interface SearchHistoryItem {
  query: string
  type: SearchType
}

const STORAGE_KEY = 'book-search-history'
const MAX_HISTORY = 10

export function useSearchHistory() {
  const [history, setHistory] =
    useState<SearchHistoryItem[]>(() => {
      const saved = localStorage.getItem(
        STORAGE_KEY,
      )

      if (!saved) {
        return []
      }

      try {
        return JSON.parse(saved)
      } catch {
        return []
      }
    })

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(history),
    )
  }, [history])

  function addSearch(
    query: string,
    type: SearchType,
  ) {
    const normalizedQuery = query.trim()

    if (!normalizedQuery) {
      return
    }

    setHistory((currentHistory) => {
      const filtered = currentHistory.filter(
        (item) =>
          !(
            item.query.toLowerCase() ===
              normalizedQuery.toLowerCase() &&
            item.type === type
          ),
      )

      return [
        {
          query: normalizedQuery,
          type,
        },
        ...filtered,
      ].slice(0, MAX_HISTORY)
    })
  }

  function removeSearch(
    query: string,
    type: SearchType,
  ) {
    setHistory((currentHistory) =>
      currentHistory.filter(
        (item) =>
          !(
            item.query === query &&
            item.type === type
          ),
      ),
    )
  }

  function clearHistory() {
    setHistory([])
  }

  return {
    history,
    addSearch,
    removeSearch,
    clearHistory,
  }
}