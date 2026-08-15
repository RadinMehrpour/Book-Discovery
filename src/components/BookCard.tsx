import { Link } from 'react-router-dom'
import type { Book } from '../types/book'

interface BookCardProps {
  book: Book
}

function BookCard({ book }: BookCardProps) {
  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : null

  return (
    <Link
      to={`/book/${encodeURIComponent(book.key)}`}
      className="group block overflow-hidden rounded-2xl border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <article>
        <div className="aspect-[2/3] overflow-hidden bg-zinc-100">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={`Cover of ${book.title}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center p-6 text-center text-sm text-zinc-400">
              No cover available
            </div>
          )}
        </div>

        <div className="p-4">
          <h2 className="line-clamp-2 font-semibold text-zinc-900">
            {book.title}
          </h2>

          {book.author_name?.length ? (
            <p className="mt-2 line-clamp-1 text-sm text-zinc-500">
              {book.author_name.join(', ')}
            </p>
          ) : (
            <p className="mt-2 text-sm text-zinc-400">
              Unknown author
            </p>
          )}

          {book.first_publish_year && (
            <p className="mt-3 text-xs text-zinc-400">
              First published {book.first_publish_year}
            </p>
          )}
        </div>
      </article>
    </Link>
  )
}

export default BookCard