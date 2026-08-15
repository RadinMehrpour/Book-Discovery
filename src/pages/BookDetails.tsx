import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getBookDetails } from '../services/openLibraryApi'
import type { BookDetails as BookDetailsType } from '../types/book'
import { useBookRecommendations } from '../hooks/useBookRecommendations'
import RecommendedBooks from '../components/RecommendedBooks'

function BookDetails() {
  const { id } = useParams<{ id: string }>()

  const [book, setBook] =
    useState<BookDetailsType | null>(null)

  const [isLoading, setIsLoading] =
    useState(true)

  const [error, setError] =
    useState<string | null>(null)

  useEffect(() => {
    async function loadBook() {
      if (!id) return

      try {
        setIsLoading(true)
        setError(null)

        const decodedId = decodeURIComponent(id)

        const data = await getBookDetails(decodedId)

        setBook(data)
      } catch {
        setError('Failed to load book details')
        setBook(null)
      } finally {
        setIsLoading(false)
      }
    }

    loadBook()
  }, [id])

  const {
    books: recommendedBooks,
    isLoading: recommendationsLoading,
  } = useBookRecommendations(
    book?.subjects,
    book?.key,
  )

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50">
        <p className="text-zinc-500">
          Loading book...
        </p>
      </main>
    )
  }

  if (error || !book) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-zinc-50">
        <p className="text-red-500">
          {error ?? 'Book not found'}
        </p>
      </main>
    )
  }

  const description =
    typeof book.description === 'string'
      ? book.description
      : book.description?.value

  const coverUrl = book.covers?.[0]
    ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
    : null

  return (
    <main className="min-h-screen bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="text-sm text-zinc-500 hover:text-zinc-900"
        >
          ← Back to search
        </Link>

        <div className="mt-8 grid gap-10 rounded-3xl bg-white p-6 shadow-sm md:grid-cols-[280px_1fr] md:p-10">
          <div className="overflow-hidden rounded-2xl bg-zinc-100">
            {coverUrl ? (
              <img
                src={coverUrl}
                alt={`Cover of ${book.title}`}
                className="w-full"
              />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center text-sm text-zinc-400">
                No cover available
              </div>
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold text-zinc-900">
              {book.title}
            </h1>

            {book.first_publish_date && (
              <p className="mt-3 text-sm text-zinc-500">
                First published: {book.first_publish_date}
              </p>
            )}

            {description && (
              <p className="mt-8 leading-7 text-zinc-600">
                {description}
              </p>
            )}

            {book.subjects?.length ? (
              <div className="mt-8">
                <h2 className="font-semibold text-zinc-900">
                  Subjects
                </h2>

                <div className="mt-3 flex flex-wrap gap-2">
                  {book.subjects
                    .slice(0, 15)
                    .map((subject) => (
                      <span
                        key={subject}
                        className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs text-zinc-600"
                      >
                        {subject}
                      </span>
                    ))}
                </div>
              </div>
            ) : null}
          </div>
        </div>

        <RecommendedBooks
          books={recommendedBooks}
          isLoading={recommendationsLoading}
        />
      </div>
    </main>
  )
}

export default BookDetails