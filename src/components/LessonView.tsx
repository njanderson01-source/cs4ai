import { useState } from 'react'
import type { ReactNode } from 'react'
import { CheckCircle2, Clock3, ExternalLink } from 'lucide-react'
import { QuestionCard } from '@/components/QuestionCard'
import { reviewTargetsForOption } from '@/lib/review'
import { scoreQuestions } from '@/lib/scoring'
import type { Lesson } from '@/types/learning'

function LessonSection({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <section className="mt-4 rounded-2xl bg-white p-5 shadow-[0_10px_30px_-12px_rgb(18_30_46/0.45)] sm:p-7" aria-labelledby={`lesson-section-${number}`}>
      <h2 id={`lesson-section-${number}`} className="mb-4 text-xl sm:text-2xl">
        <span className="mr-2 inline-block h-8 min-w-8 rounded-full pill-lavender px-2 text-center align-middle text-base leading-8">{number}.</span>{' '}{title}
      </h2>
      <div className="lesson-copy reading-measure">{children}</div>
    </section>
  )
}

type LessonViewProps = {
  lesson: Lesson
  reviewLessons: Lesson[]
  completed: boolean
  queuedForReview: boolean
  onComplete: (lesson: Lesson, score: number) => void
  onWrongAnswer: (reviewLessonIds: string[]) => void
  onReviewLesson: (lessonId: string) => void
  onMarkReviewed: (lessonId: string) => void
}

export function LessonView({
  lesson,
  reviewLessons,
  completed,
  queuedForReview,
  onComplete,
  onWrongAnswer,
  onReviewLesson,
  onMarkReviewed,
}: LessonViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const checkedCount = lesson.quickCheck.filter((question) => checked[question.id]).length
  const allChecked = checkedCount === lesson.quickCheck.length

  function check(questionId: string) {
    const question = lesson.quickCheck.find((item) => item.id === questionId)
    if (!question || answers[questionId] === undefined) return
    setChecked((current) => ({ ...current, [questionId]: true }))
    if (lesson.stage === 'Advanced Techniques' && answers[questionId] !== question.correctIndex) {
      onWrongAnswer(reviewTargetsForOption(question, answers[questionId]))
    }
  }

  function retry(questionId: string) {
    setAnswers((current) => {
      const next = { ...current }
      delete next[questionId]
      return next
    })
    setChecked((current) => ({ ...current, [questionId]: false }))
  }

  function complete() {
    const result = scoreQuestions(lesson.quickCheck, answers)
    onComplete(lesson, result.percent)
  }

  return (
    <article>
      <header className="pb-3">
        <p className="font-semibold text-primary">{lesson.moduleNumber ? `Module ${lesson.moduleNumber} · ` : ''}{lesson.stage}</p>
        <h1 className="mt-2 text-[2.1rem] leading-[1.15] sm:text-5xl">Lesson {lesson.number}: {lesson.title}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Clock3 size={17} aria-hidden="true" /> {lesson.minutes} minutes</span>
          <span>Last checked: {lesson.lastChecked}</span>
          {completed && <span className="inline-flex items-center gap-1.5 font-semibold rounded-full pill-lime px-3 py-1"><CheckCircle2 size={17} aria-hidden="true" /> Completed</span>}
        </div>
        <p className="reading-measure mt-4 font-medium"><strong>AI evaluator relevance:</strong> {lesson.relevance}</p>
        {queuedForReview && (
          <div className="status-warning mt-5 rounded-xl p-4">
            <p className="font-semibold">This lesson is in your review queue.</p>
            <button
              type="button"
              className="app-transition tap-target mt-2 rounded-full border border-current bg-white px-4 py-2 font-semibold"
              onClick={() => onMarkReviewed(lesson.id)}
            >
              Mark lesson reviewed
            </button>
          </div>
        )}
      </header>

      <LessonSection number={1} title="Goal">
        <p>{lesson.goal}</p>
      </LessonSection>

      <LessonSection number={2} title="Why it matters for AI work">
        <p>{lesson.why}</p>
      </LessonSection>

      <LessonSection number={3} title="Plain explanation">
        {lesson.explanation.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </LessonSection>

      <LessonSection number={4} title="Real-world analogy">
        <p>{lesson.analogy}</p>
      </LessonSection>

      <LessonSection number={5} title={`Worked example — ${lesson.workedExample.title}`}>
        <ol className="list-decimal space-y-2 pl-6">
          {lesson.workedExample.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </LessonSection>

      <LessonSection number={6} title={`Try it — ${lesson.tryIt.title}`}>
        <p className={`mb-4 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${lesson.tryIt.label === 'In-app simulation' ? 'status-warning' : 'pill-lavender'}`}>
          {lesson.tryIt.label}
        </p>
        <ol className="list-decimal space-y-2 pl-6">
          {lesson.tryIt.steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </LessonSection>

      <LessonSection number={7} title="Common mistakes">
        <ul className="list-disc space-y-2 pl-6">
          {lesson.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}
        </ul>
      </LessonSection>

      <LessonSection number={8} title="Quick check">
        <p className="mb-5 text-sm text-muted-foreground">
          Formative practice: {checkedCount} of {lesson.quickCheck.length} checked. Explanations appear for right and wrong answers.
          {lesson.stage === 'Advanced Techniques' && ' Wrong answers add the exact earlier lesson and its cards to your review queue.'}
        </p>
        <div className="grid gap-5">
          {lesson.quickCheck.map((question, index) => (
            <QuestionCard
              key={question.id}
              question={question}
              lesson={lesson}
              reviewLessons={reviewLessons}
              number={index + 1}
              selected={answers[question.id]}
              checked={Boolean(checked[question.id])}
              disabled={Boolean(checked[question.id])}
              onSelect={(answer) => setAnswers((current) => ({ ...current, [question.id]: answer }))}
              onCheck={() => check(question.id)}
              onRetry={() => retry(question.id)}
              onReviewLesson={onReviewLesson}
            />
          ))}
        </div>
        <button
          type="button"
          className="app-transition tap-target mt-6 rounded-full bg-primary px-6 py-3 font-semibold text-[#F4F6F7] hover:bg-[#22344a] disabled:opacity-45"
          disabled={!allChecked}
          onClick={complete}
        >
          {completed ? 'Save updated quick-check result' : 'Complete lesson & add recall cards'}
        </button>
      </LessonSection>

      <LessonSection number={9} title="Key terms">
        <dl className="grid gap-4">
          {lesson.keyTerms.map((item) => (
            <div key={item.term}>
              <dt className="font-bold">{item.term}</dt>
              <dd className="mt-1">{item.definition}</dd>
            </div>
          ))}
        </dl>
      </LessonSection>

      <LessonSection number={10} title="Recall cards">
        <p className="mb-4">These cards enter your daily review queue when you complete the lesson.</p>
        <div className="grid gap-3">
          {lesson.recallCards.map((card) => (
            <details key={card.id} className="rounded-2xl bg-white p-4">
              <summary className="min-h-11 font-semibold">{card.front}</summary>
              <p className="mt-3 border-t border-border pt-3">{card.back}</p>
            </details>
          ))}
        </div>
      </LessonSection>

      <section className="mt-4 rounded-2xl bg-white p-5 sm:p-7" aria-labelledby="lesson-sources">
        <h2 id="lesson-sources" className="text-xl">Sources and freshness</h2>
        <p className="mt-2 text-sm text-muted-foreground">Last checked: {lesson.lastChecked}. Source links require internet.</p>
        <ul className="mt-4 list-disc space-y-2 pl-6">
          {lesson.sources.map((source) => (
            <li key={source.url}>
              <a className="inline-flex items-start gap-1.5 font-semibold text-primary underline underline-offset-4" href={source.url} target="_blank" rel="noreferrer">
                {source.title}<ExternalLink size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        {lesson.freshness.map((note) => <p className="status-warning mt-4 rounded-xl p-4" key={note}>{note}</p>)}
        {lesson.verifyItems.length > 0 && (
          <div className="status-warning mt-4 rounded-xl p-4">
            <p className="font-bold">Verify before relying on changing details:</p>
            <ul className="mt-2 list-disc pl-5">
              {lesson.verifyItems.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        )}
      </section>
    </article>
  )
}
