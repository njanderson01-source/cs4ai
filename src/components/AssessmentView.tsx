import { useState } from 'react'
import { CheckCircle2, Clock3, RotateCcw, XCircle } from 'lucide-react'
import { QuestionCard } from '@/components/QuestionCard'
import { scoreQuestions } from '@/lib/scoring'
import type { ScoreResult } from '@/lib/scoring'
import type { Assessment, AssessmentAttempt, Lesson } from '@/types/learning'

type AssessmentViewProps = {
  assessment: Assessment
  lessons: Lesson[]
  attempts: AssessmentAttempt[]
  eyebrow?: string
  onSubmit: (assessment: Assessment, result: ScoreResult, answers: Record<string, number>) => void
  onReviewLesson: (lessonId: string) => void
}

export function AssessmentView({ assessment, lessons, attempts, eyebrow = 'Final Project & Assessment', onSubmit, onReviewLesson }: AssessmentViewProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [result, setResult] = useState<ScoreResult | null>(null)
  const answeredCount = assessment.questions.filter((question) => answers[question.id] !== undefined).length
  const allAnswered = answeredCount === assessment.questions.length

  function submit() {
    const nextResult = scoreQuestions(assessment.questions, answers, assessment.passMark)
    setResult(nextResult)
    onSubmit(assessment, nextResult, answers)
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  function retake() {
    setAnswers({})
    setResult(null)
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }

  return (
    <article>
      <header className="border-b border-border pb-7">
        <p className="font-semibold text-primary">{eyebrow}</p>
        <h1 className="mt-2 text-3xl sm:text-4xl">{assessment.title}</h1>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><Clock3 size={17} aria-hidden="true" /> {assessment.minutes} minutes</span>
          <span>{assessment.questions.length} scored tasks</span>
          <span>Pass mark: {assessment.passMark}%</span>
        </div>
        {assessment.description.map((paragraph) => <p className="reading-measure mt-4" key={paragraph}>{paragraph}</p>)}
      </header>

      {assessment.scenario && (
        <section className="status-warning my-7 rounded-2xl p-5 sm:p-6" aria-labelledby="scenario-title">
          <p className="font-bold">{assessment.scenario.label}</p>
          <h2 id="scenario-title" className="mt-1 text-2xl">{assessment.scenario.title}</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {assessment.scenario.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-sm font-semibold">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {result && (
        <section className={`my-7 rounded-2xl p-5 sm:p-6 ${result.passed ? 'status-success' : 'status-error'}`} role="status" aria-live="polite">
          <p className="flex items-center gap-2 text-xl font-bold">
            {result.passed ? <CheckCircle2 aria-hidden="true" /> : <XCircle aria-hidden="true" />}
            {result.percent}% — {result.passed ? 'Passed' : 'Not passed yet'}
          </p>
          <p className="mt-2">You answered {result.correct} of {result.total} correctly. This attempt is saved in your progress.</p>
          {!result.passed && <p className="mt-2">Review the linked lessons below, then retake the assessment. The pass mark is {assessment.passMark}%.</p>}
          <button
            type="button"
            className="app-transition tap-target mt-4 inline-flex items-center gap-2 rounded-full border border-current bg-white px-5 py-2 font-semibold"
            onClick={retake}
          >
            <RotateCcw size={18} aria-hidden="true" /> Retake assessment
          </button>
        </section>
      )}

      <div className="grid gap-6">
        {assessment.questions.map((question, index) => (
          <QuestionCard
            key={question.id}
            question={question}
            lesson={lessons.find((lesson) => lesson.id === question.reviewLessonId) ?? lessons[0]}
            reviewLessons={lessons}
            number={index + 1}
            selected={answers[question.id]}
            checked={Boolean(result)}
            disabled={Boolean(result)}
            showCheckButton={false}
            onSelect={(answer) => setAnswers((current) => ({ ...current, [question.id]: answer }))}
            onReviewLesson={onReviewLesson}
          />
        ))}
      </div>

      {!result && (
        <div className="sticky bottom-4 z-10 mt-7 rounded-2xl border border-border bg-white p-4 shadow-lg">
          <p className="text-sm text-muted-foreground" aria-live="polite">{answeredCount} of {assessment.questions.length} answered</p>
          <button
            type="button"
            className="app-transition tap-target mt-2 w-full rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-[#0053bd] disabled:opacity-45"
            disabled={!allAnswered}
            onClick={submit}
          >
            Submit for automated scoring
          </button>
        </div>
      )}

      {attempts.length > 0 && (
        <section className="mt-8 border-t border-border pt-6" aria-labelledby="attempt-history">
          <h2 id="attempt-history" className="text-xl">Saved attempt history</h2>
          <ul className="mt-3 grid gap-2">
            {[...attempts].reverse().slice(0, 5).map((attempt, index) => (
              <li key={`${attempt.completedAt}-${index}`} className="flex flex-wrap justify-between gap-2 rounded-xl bg-muted p-3">
                <span>{new Date(attempt.completedAt).toLocaleString()}</span>
                <strong>{attempt.score}% — {attempt.passed ? 'Passed' : 'Not passed'}</strong>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
