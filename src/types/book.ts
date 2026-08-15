export interface Book {
  key: string
  title: string
  author_name?: string[]
  author_key?: string[]
  cover_i?: number
  first_publish_year?: number
  subject?: string[]
}

export interface BookSearchResponse {
  numFound: number
  start: number
  docs: Book[]
}

export interface BookDetails {
  key: string
  title: string
  description?: string | {
    value: string
  }
  subjects?: string[]
  covers?: number[]
  first_publish_date?: string
}