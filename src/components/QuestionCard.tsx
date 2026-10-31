import { useState } from 'react'
import { BookOpen, Check, Copy, RotateCcw, X } from 'lucide-react'
import { buildAskPacket, copyPlainText } from '@/lib/clipboard'
import { reviewTargetsForOption } from '@/lib/review'
import type { Lesson, Question } from '@/types/learning'

type QuestionCardProps = {
  question: Question
  lesson: Lesson
  number: number
  selected?: number
  checked: boolean
  disabled?: boolean
  showCheckButton?: boolean
  onSelect: (index: number) => void
  onCheck?: () => void
  onRetry?: () => void
  onReviewLesson: (lessonId: string) => void
  reviewLessons: Lesson[]
}

export function QuestionCard({
  question,
  lesson,
  number,
  selected,
  checked,
  disabled = false,
  showCheckButton = true,
  onSelect,
  onCheck,
  onRetry,
  onReviewLesson,
  reviewLessons,
}: QuestionCardProps) {
  const [copyStatus, setCopyStatus] = useState('')
  const [manualPacket, setManualPacket] = useState('')
  const answered = selected !== undefined
  const correct = checked && selected === question.correctIndex
  const reviewTargets = checked && answered && !correct ? reviewTargetsForOption(question, selected) : []

  function lessonLabel(lessonId: string): string {
    const target = reviewLessons.find((item) => item.id === lessonId)
    return target
      ? `${target.moduleNumber ? `Module ${target.moduleNumber} · ` : ''}Lesson ${target.number}: ${target.title}`
      : lessonId
  }

  async function ask(service: 'Grok' | 'Kimi') {
    if (!answered) return
    const packet = buildAskPacket(lesson, question, question.options[selected])
    const copied = await copyPlainText(packet)
    if (copied) {
      setManualPacket('')
      setCopyStatus(`Copied for ${service}. Paste it into ${service}; nothing was sent automatically.`)
    } else {
      setManualPacket(packet)
      setCopyStatus('Automatic copy failed. Select and copy the packet below.')
    }
  }

  return (
    <fieldset className="rounded-2xl bg-white p-5 sm:p-6" data-question-id={question.id}>
      <legend className="float-left mb-1 w-full font-display text-lg font-semibold text-foreground">
        <span className="mr-2 text-primary">{number}.</span>{' '}{question.prompt}
      </legend>

      <div className="clear-both grid gap-3 pt-4">
        {question.options.map((option, index) => {
          const isSelected = selected === index
          const isCorrectOption = checked && index === question.correctIndex
          const isWrongSelection = checked && isSelected && index !== question.correctIndex
          return (
            <label
              key={option}
              className={`app-transition flex min-h-14 items-start gap-3 rounded-xl border p-4 text-left ${
                isCorrectOption
                  ? 'border-transparent status-success'
                  : isWrongSelection
                    ? 'border-transparent status-error'
                    : isSelected
                      ? 'border-[#121E2E] border-2 pill-lime font-medium'
                      : 'border-[#AAB4BA] bg-[#F0F1F1] hover:border-[#121E2E]'
              } ${disabled ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <input
                className="mt-1.5 h-5 w-5 shrink-0 accent-[#121E2E]"
                type="radio"
                name={question.id}
                value={index}
                checked={isSelected}
                disabled={disabled}
                onChange={() => onSelect(index)}
              />
              <span>
                <span className="mr-2 font-semibold">{String.fromCharCode(65 + index)}.</span>{' '}
                {option}
              </span>
            </label>
          )
        })}
      </div>

      {showCheckButton && !checked && (
        <button
          type="button"
          className="app-transition tap-target mt-5 rounded-full bg-primary px-6 py-2.5 font-semibold text-primary-foreground hover:bg-[#22344a] disabled:opacity-45"
          disabled={!answered}
          onClick={onCheck}
        >
          Check answer
        </button>
      )}

      {checked && answered && (
        <div className={`mt-5 rounded-xl p-4 ${correct ? 'status-success' : 'status-error'}`} role="status">
          <p className="flex items-center gap-2 font-bold">
            {correct ? <Check aria-hidden="true" /> : <X aria-hidden="true" />}
            {correct ? 'Correct' : 'Not quite'}
          </p>
          <p className="mt-2">{question.explanations[selected]}</p>
          {!correct && (
            <>
              <p className="mt-3 font-semibold">Correct answer: {question.options[question.correctIndex]}</p>
              <p className="mt-1">{question.explanations[question.correctIndex]}</p>
              {reviewTargets.length > 0 && (
                <div className="mt-3">
                  <p className="font-semibold">
                    {reviewTargets.length === 1
                      ? 'Review the exact lesson for this answer:'
                      : `Review the exact lessons for this answer (${reviewTargets.length}):`}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {reviewTargets.map((lessonId) => (
                      <button
                        key={lessonId}
                        type="button"
                        className="app-transition tap-target inline-flex items-center gap-2 rounded-full border border-current bg-white px-4 py-2 font-semibold"
                        onClick={() => onReviewLesson(lessonId)}
                      >
                        <BookOpen size={18} aria-hidden="true" />
                        {reviewTargets.length === 1
                          ? `Review the exact lesson — ${lessonLabel(lessonId)}`
                          : `Review ${lessonLabel(lessonId)}`}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {showCheckButton && checked && onRetry && (
        <button
          type="button"
          className="app-transition tap-target mt-4 inline-flex items-center gap-2 rounded-full border border-primary bg-white px-5 py-2 font-semibold text-primary hover:bg-secondary"
          onClick={() => {
            setCopyStatus('')
            setManualPacket('')
            onRetry()
          }}
        >
          <RotateCcw size={17} aria-hidden="true" /> Try again
        </button>
      )}

      <div className="mt-5 border-t border-border pt-4">
        <p className="text-sm text-muted-foreground">
          Ask buttons copy the lesson, this question, and your answer. Nothing is sent and no API key is used.
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            type="button"
            className="app-transition tap-target inline-flex items-center gap-2 rounded-full border border-primary bg-white px-4 py-2 font-semibold text-primary hover:bg-secondary disabled:opacity-45"
            disabled={!answered}
            onClick={() => ask('Grok')}
            aria-label="Ask Grok — copy lesson, question, and your answer"
          >
            <Copy size={17} aria-hidden="true" /> Ask Grok
          </button>
          <button
            type="button"
            className="app-transition tap-target inline-flex items-center gap-2 rounded-full border border-primary bg-white px-4 py-2 font-semibold text-primary hover:bg-secondary disabled:opacity-45"
            disabled={!answered}
            onClick={() => ask('Kimi')}
            aria-label="Ask Kimi — copy lesson, question, and your answer"
          >
            <Copy size={17} aria-hidden="true" /> Ask Kimi
          </button>
        </div>
        <p className="mt-2 min-h-6 text-sm" aria-live="polite">{copyStatus}</p>
        {manualPacket && (
          <label className="mt-2 block text-sm font-semibold">
            Manual copy packet
            <textarea
              className="mt-2 min-h-48 w-full rounded-xl border border-input bg-white p-3 font-mono text-sm"
              value={manualPacket}
              readOnly
              onFocus={(event) => event.currentTarget.select()}
            />
          </label>
        )}
      </div>
    </fieldset>
  )
}
