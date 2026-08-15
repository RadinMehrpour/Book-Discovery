import { Search } from 'lucide-react'
import type { SearchType } from '../types/search'

interface SearchBarProps {
  value: string
  searchType: SearchType
  onChange: (value: string) => void
  onTypeChange: (type: SearchType) => void
  onSearch: () => void
}

const searchTypes: {
  value: SearchType
  label: string
}[] = [
  { value: 'all', label: 'All' },
  { value: 'book', label: 'Books' },
  { value: 'author', label: 'Authors' },
  { value: 'genre', label: 'Genres' },
]

function SearchBar({
  value,
  searchType,
  onChange,
  onTypeChange,
  onSearch,
}: SearchBarProps) {
  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault()
    onSearch()
  }

  return (
    <div className="w-full max-w-3xl">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />

          <input
            type="search"
            value={value}
            onChange={(event) =>
              onChange(event.target.value)
            }
            placeholder="Search books, authors, genres..."
            className="w-full rounded-2xl border border-zinc-200 bg-white py-4 pl-12 pr-28 text-zinc-900 outline-none transition focus:border-zinc-400 focus:ring-4 focus:ring-zinc-100"
          />

          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
          >
            Search
          </button>
        </div>
      </form>

      <div
        className="mt-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Search type"
      >
        {searchTypes.map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() =>
              onTypeChange(type.value)
            }
            aria-pressed={searchType === type.value}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              searchType === type.value
                ? 'bg-zinc-900 text-white'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SearchBar