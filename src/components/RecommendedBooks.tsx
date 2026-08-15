import type { Book } from '../types/book'
import BookCard from './BookCard'

interface RecommendedBooksProps {
  books: Book[]
  isLoading: boolean
}

function RecommendedBooks({
  books,
  isLoading,
}: RecommendedBooksProps) {
  if (isLoading) {
    return (
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-zinc-900">
          Recommended for you
        </h2>

        <p className="mt-4 text-sm text-zinc-500">
          Finding similar books...
        </p>
      </section>
    )
  }

  if (books.length === 0) {
    return null
  }

  return (
    <section className="mt-16">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-zinc-900">
          Recommended for you
        </h2>

        <p className="mt-1 text-sm text-zinc-500">
          Books you might enjoy based on this book
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {books.slice(0, 5).map((book) => (
          <BookCard
            key={book.key}
            book={book}
          />
        ))}
      </div>
    </section>
  )
}

export default RecommendedBooks