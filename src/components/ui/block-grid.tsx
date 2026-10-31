type BlockGridProps = {
  /** One boolean per lesson, in course order: true = completed. */
  cells: boolean[]
  label: string
  /** Cells per row. */
  columns?: number
  /** When set, cells fill column by column with this many rows (e.g. 5 lessons per module column). */
  rows?: number
  /** Index of the next lesson to mark yellow (in progress), if any. */
  currentIndex?: number
  className?: string
}

/** Segmented block progress grid: one square per lesson; green = completed, yellow = next up, white = not started. */
export function BlockGrid({ cells, label, columns = 11, rows, currentIndex, className = '' }: BlockGridProps) {
  const done = cells.filter(Boolean).length
  const pct = cells.length === 0 ? 0 : Math.round((done / cells.length) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={cells.length}
      aria-valuenow={done}
      aria-valuetext={`${done} of ${cells.length} lessons completed (${pct}%)`}
      className={`block-grid ${className}`}
      style={rows
        ? { gridTemplateRows: `repeat(${rows}, auto)`, gridAutoFlow: 'column', gridAutoColumns: 'minmax(0, 1fr)' }
        : { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {cells.map((complete, index) => (
        <span
          key={index}
          className="block-cell"
          data-done={complete ? 'true' : undefined}
          data-current={!complete && index === currentIndex ? 'true' : undefined}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
