import { useState } from 'react'
import { Search } from 'lucide-react'
import type { Lesson } from '@/types/learning'

export function Glossary({ lessons }: { lessons: Lesson[] }) {
  const [query, setQuery] = useState('')
  const terms = lessons.flatMap((lesson) => lesson.keyTerms.map((term) => ({
    ...term,
    lessonId: lesson.id,
    lessonNumber: lesson.number,
    moduleNumber: lesson.moduleNumber,
  })))
  const normalized = query.trim().toLowerCase()
  const filtered = terms.filter((item) => `${item.term} ${item.definition}`.toLowerCase().includes(normalized))

  return (
    <div>
      <header className="border-b border-border pb-7">
        <p className="font-semibold text-primary">Course glossary</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">Key terms</h1>
        <p className="mt-4 text-muted-foreground">{terms.length} terms from all {lessons.length} lessons.</p>
        <label className="relative mt-5 block max-w-xl">
          <span className="sr-only">Search glossary terms and definitions</span>
          <Search className="pointer-events-none absolute left-4 top-4 text-muted-foreground" size={20} aria-hidden="true" />
          <input
            type="search"
            className="min-h-12 w-full rounded-full border border-input bg-white py-3 pl-12 pr-4"
            placeholder="Search terms or definitions"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </header>
      <p className="py-4 text-sm text-muted-foreground" aria-live="polite">Showing {filtered.length} of {terms.length} terms</p>
      {filtered.length === 0 ? (
        <p className="status-warning rounded-xl p-5">No terms match “{query}”. Try a broader search.</p>
      ) : (
        <dl className="grid gap-4">
          {filtered.map((item) => (
            <div key={`${item.lessonId}-${item.term}`} className="rounded-xl border border-border bg-white p-5">
              <dt className="font-display text-lg font-bold">{item.term}</dt>
              <dd className="mt-2">{item.definition}</dd>
              <dd className="mt-2 text-sm font-semibold text-primary">{item.moduleNumber ? `Module ${item.moduleNumber} · ` : ''}Lesson {item.lessonNumber}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  )
}
