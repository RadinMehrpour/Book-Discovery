import type {
  Book,
  BookDetails,
  BookSearchResponse,
} from '../types/book'
import type { SearchType } from '../types/search'

const BASE_URL = 'https://openlibrary.org/search.json'

export async function searchBooks(
  query: string,
  type: SearchType = 'all',
): Promise<BookSearchResponse> {
  const params = new URLSearchParams({
    fields:
      'key,title,author_name,author_key,cover_i,first_publish_year,subject',
    limit: '20',
  })

  switch (type) {
    case 'book':
      params.set('title', query)
      break

    case 'author':
      params.set('author', query)
      break

    case 'genre':
      params.set('subject', query)
      break

    default:
      params.set('q', query)
  }

  const response = await fetch(`${BASE_URL}?${params}`)

  if (!response.ok) {
    throw new Error('Failed to fetch books')
  }

  return response.json()
}

export async function getBookDetails(
  workKey: string,
): Promise<BookDetails> {
  const workId = workKey.replace('/works/', '')

  const response = await fetch(
    `https://openlibrary.org/works/${workId}.json`,
  )

  if (!response.ok) {
    throw new Error('Failed to fetch book details')
  }

  return response.json()
}

export async function getRecommendedBooks(
  subjects: string[],
  currentBookKey: string,
): Promise<Book[]> {
  if (subjects.length === 0) {
    return []
  }

  const query = subjects.slice(0, 3).join(' ')

  const params = new URLSearchParams({
    subject: query,
    fields:
      'key,title,author_name,author_key,cover_i,first_publish_year,subject',
    limit: '12',
  })

  const response = await fetch(
    `${BASE_URL}?${params}`,
  )

  if (!response.ok) {
    throw new Error(
      'Failed to fetch recommended books',
    )
  }

  const data: BookSearchResponse =
    await response.json()

  return data.docs.filter(
    (book) => book.key !== currentBookKey,
  )
}