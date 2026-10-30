import { useState } from 'react'
import { BookOpen, CalendarDays, Check } from 'lucide-react'
import { dueCards, todayLocal } from '@/lib/review'
import type { Lesson, ProgressState, ReviewCardState } from '@/types/learning'

type ReviewQueueProps = {
  progress: ProgressState
  lessons: Lesson[]
  onOpenLesson: (lessonId: string) => void
  onMarkReviewed: (lessonId: string) => void
  onReviewCard: (card: ReviewCardState, remembered: boolean) => void
}

export function ReviewQueue({ progress, lessons, onOpenLesson, onMarkReviewed, onReviewCard }: ReviewQueueProps) {
  const [answerShownFor, setAnswerShownFor] = useState<string | null>(null)
  const today = todayLocal()
  const cards = dueCards(progress, today)
  const current = cards[0]
  const currentLesson = current ? lessons.find((lesson) => lesson.id === current.lessonId) : undefined
  const showAnswer = current?.id === answerShownFor
  const currentContent = current
    ? currentLesson?.recallCards.find((card) => card.id === current.id)
    : undefined
  const nextDue = Object.values(progress.cards)
    .filter((card) => card.due !== null && card.due > today)
    .sort((a, b) => (a.due ?? '').localeCompare(b.due ?? ''))[0]?.due

  return (
    <div>
      <header className="border-b border-border pb-7">
        <p className="font-semibold text-primary">Daily review</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">Your review queue</h1>
        <p className="reading-measure mt-4 text-muted-foreground">
          Successful card reviews advance through 1, 3, 7, 14, and 30-day intervals. Forgotten cards return to the 1-day step.
        </p>
      </header>

      <section className="py-7" aria-labelledby="lesson-reviews">
        <h2 id="lesson-reviews" className="text-2xl">Lessons to revisit</h2>
        {progress.lessonReviewQueue.length === 0 ? (
          <p className="mt-3 text-muted-foreground">No lessons are waiting for review.</p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {progress.lessonReviewQueue.map((lessonId) => {
              const lesson = lessons.find((item) => item.id === lessonId)
              if (!lesson) return null
              return (
                <li key={lessonId} className="rounded-xl border border-border bg-white p-4">
                  <p className="font-bold">{lesson.moduleNumber ? `Module ${lesson.moduleNumber} · ` : ''}Lesson {lesson.number}: {lesson.title}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="app-transition tap-target inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground"
                      onClick={() => onOpenLesson(lessonId)}
                    >
                      <BookOpen size={17} aria-hidden="true" /> Open exact lesson
                    </button>
                    <button
                      type="button"
                      className="app-transition tap-target inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 font-semibold"
                      onClick={() => onMarkReviewed(lessonId)}
                    >
                      <Check size={17} aria-hidden="true" /> Mark reviewed
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      <section className="border-t border-border py-7" aria-labelledby="card-reviews">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="card-reviews" className="text-2xl">Cards due today</h2>
            <p className="mt-1 text-muted-foreground">{cards.length} {cards.length === 1 ? 'card' : 'cards'} remaining</p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><CalendarDays size={17} aria-hidden="true" /> {today}</span>
        </div>

        {current && currentContent ? (
          <div className="mt-5 rounded-2xl border border-border bg-white p-5 sm:p-7">
            <p className="text-sm font-semibold text-primary">{currentLesson?.moduleNumber ? `Module ${currentLesson.moduleNumber} · ` : ''}Lesson {currentLesson?.number}</p>
            <p className="mt-3 font-display text-xl font-bold">{currentContent.front}</p>
            {showAnswer ? (
              <div className="mt-5 border-t border-border pt-5">
                <p>{currentContent.back}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="app-transition tap-target rounded-full border border-[#a83232] bg-white px-5 py-3 font-semibold text-[#a83232]"
                    onClick={() => onReviewCard(current, false)}
                  >
                    Forgot — restart at 1 day
                  </button>
                  <button
                    type="button"
                    className="app-transition tap-target rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground"
                    onClick={() => onReviewCard(current, true)}
                  >
                    Remembered — schedule next review
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="app-transition tap-target mt-5 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
                onClick={() => setAnswerShownFor(current.id)}
              >
                Show answer
              </button>
            )}
          </div>
        ) : (
          <div className="status-success mt-5 rounded-2xl p-5">
            <p className="font-bold">No cards are due today.</p>
            <p className="mt-1">{nextDue ? `Your next scheduled card is due ${nextDue}.` : 'Complete a lesson to add its recall cards.'}</p>
          </div>
        )}
      </section>
    </div>
  )
}
