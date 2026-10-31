type ProgressGaugeProps = { value: number; label: string }

/** Semicircle gauge: lime filled arc for progress, navy arc for remainder (reference "Security status" style). */
export function ProgressGauge({ value, label }: ProgressGaugeProps) {
  const pct = Math.max(0, Math.min(100, value))
  const r = 80
  const len = Math.PI * r
  const arc = 'M 20 100 A 80 80 0 0 1 180 100'
  return (
    <div className="relative mx-auto mt-2 w-full max-w-[240px]" aria-hidden="true">
      <svg viewBox="0 0 200 112" className="w-full">
        <path d={arc} fill="none" stroke="#121E2E" strokeWidth="26" />
        <path d={arc} fill="none" stroke="#E7E900" strokeWidth="26" strokeDasharray={`${(pct / 100) * len} ${len}`} />
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="font-display text-4xl font-normal leading-none text-[#121E2E]">{pct}%</p>
        <p className="mt-1 text-xs font-medium text-[#3E4F58]">{label}</p>
      </div>
    </div>
  )
}
