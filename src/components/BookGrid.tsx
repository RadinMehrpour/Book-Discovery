import type { Book } from '../types/book'
import BookCard from './BookCard'

interface BookGridProps {
  books: Book[]
}

function BookGrid({ books }: BookGridProps) {
  if (books.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-zinc-500">
          No books found.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {books.map((book) => (
        <BookCard
          key={book.key}
          book={book}
        />
      ))}
    </div>
  )
}

export default BookGrid