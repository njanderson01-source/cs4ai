import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, Clock3 } from 'lucide-react'
import { dueCards, todayLocal } from '@/lib/review'
import type { Module, ProgressState, Stage } from '@/types/learning'

const stages: Stage[] = [
  'Introduction to Fundamentals',
  'Core Methodologies',
  'Advanced Techniques',
  'Final Project & Assessment',
]

type ModuleHomeProps = {
  module: Module
  progress: ProgressState
  onOpenLesson: (lessonId: string) => void
  onOpenAssessment: (assessmentId: string) => void
  onOpenCourse: () => void
}

function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return hours === 0 ? `${remainder} minutes` : remainder === 0 ? `${hours} hour` : `${hours} hour ${remainder} minutes`
}

export function ModuleHome({ module, progress, onOpenLesson, onOpenAssessment, onOpenCourse }: ModuleHomeProps) {
  const { lessons, capstone, exam } = module
  const lessonIds = new Set(lessons.map((lesson) => lesson.id))
  const completedCount = lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length
  const completion = Math.round((completedCount / lessons.length) * 100)
  const reviewCount = dueCards(progress, todayLocal()).filter((card) => lessonIds.has(card.lessonId)).length
    + progress.lessonReviewQueue.filter((lessonId) => lessonIds.has(lessonId)).length
  const nextLesson = lessons.find((lesson) => !progress.completedLessons.includes(lesson.id))
  const latestExam = (progress.assessmentAttempts[exam.id] ?? []).at(-1)
  const latestCapstone = (progress.assessmentAttempts[capstone.id] ?? []).at(-1)
  const totalMinutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0) + capstone.minutes + exam.minutes

  function continueModule() {
    if (nextLesson) {
      onOpenLesson(nextLesson.id)
    } else if (!(progress.assessmentAttempts[capstone.id] ?? []).some((attempt) => attempt.passed)) {
      onOpenAssessment(capstone.id)
    } else {
      onOpenAssessment(exam.id)
    }
  }

  return (
    <div>
      <button type="button" className="app-transition tap-target mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 font-semibold" onClick={onOpenCourse}>
        <ArrowLeft size={17} aria-hidden="true" /> All modules
      </button>
      <section className="border-b border-border pb-8">
        <p className="font-semibold text-primary">AI Foundations · Module {module.number}</p>
        <h1 className="mt-3 max-w-3xl text-4xl sm:text-5xl">{module.title}</h1>
        <p className="reading-measure mt-5 text-lg text-muted-foreground">{module.description}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-secondary-foreground"><Clock3 size={16} aria-hidden="true" /> {formatMinutes(totalMinutes)}</span>
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-secondary-foreground"><BookOpen size={16} aria-hidden="true" /> Beginner level</span>
        </div>
        <button
          type="button"
          className="app-transition tap-target mt-7 rounded-full bg-primary px-7 py-3 font-semibold text-primary-foreground hover:bg-[#0053bd]"
          onClick={continueModule}
        >
          {completedCount === 0 ? 'Start Lesson 1' : nextLesson ? `Continue Lesson ${nextLesson.number}` : 'Continue to assessment'}
        </button>
        <p className="mt-4 text-sm text-muted-foreground">This module works offline after the first app load. External source links require internet.</p>
      </section>

      <section className="grid gap-4 border-b border-border py-7 sm:grid-cols-3" aria-label="Module progress summary">
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm font-semibold text-muted-foreground">Lessons completed</p>
          <p className="mt-1 font-display text-3xl font-bold">{completedCount} / {lessons.length}</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100} aria-label="Lesson completion">
            <div className="h-full rounded-full bg-primary" style={{ width: `${completion}%` }} />
          </div>
        </div>
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm font-semibold text-muted-foreground">Items waiting for review</p>
          <p className="mt-1 font-display text-3xl font-bold">{reviewCount}</p>
          <p className="mt-2 text-sm text-muted-foreground">Cards and exact lessons in this module</p>
        </div>
        <div className="rounded-2xl bg-white p-5">
          <p className="text-sm font-semibold text-muted-foreground">Latest exam score</p>
          <p className="mt-1 font-display text-3xl font-bold">{latestExam ? `${latestExam.score}%` : 'Not taken'}</p>
          <p className="mt-2 text-sm text-muted-foreground">80% required to pass</p>
        </div>
      </section>

      <section className="py-7" aria-labelledby={`module-map-${module.id}`}>
        <h2 id={`module-map-${module.id}`} className="text-2xl">Your fixed module path</h2>
        <div className="mt-5 grid gap-7">
          {stages.map((stage, stageIndex) => (
            <section key={stage} aria-labelledby={`home-stage-${module.id}-${stageIndex}`}>
              <h3 id={`home-stage-${module.id}-${stageIndex}`} className="flex items-center gap-3 text-xl">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">{stageIndex + 1}</span>
                {stage}
              </h3>
              <div className="mt-3 grid gap-2">
                {stage === 'Final Project & Assessment' ? (
                  <>
                    {[{ assessment: capstone, latest: latestCapstone }, { assessment: exam, latest: latestExam }].map((item) => (
                      <button
                        key={item.assessment.id}
                        type="button"
                        className="app-transition flex min-h-16 w-full items-center justify-between gap-4 rounded-xl border border-border bg-white p-4 text-left hover:border-primary"
                        onClick={() => onOpenAssessment(item.assessment.id)}
                      >
                        <span>
                          <span className="block font-bold">{item.assessment.title}</span>
                          <span className="text-sm text-muted-foreground">{item.assessment.minutes} minutes · {item.assessment.passMark}% pass mark</span>
                        </span>
                        {item.latest ? <span className="font-semibold text-primary">{item.latest.score}%</span> : <ClipboardCheck aria-hidden="true" />}
                      </button>
                    ))}
                  </>
                ) : (
                  lessons.filter((lesson) => lesson.stage === stage).map((lesson) => {
                    const complete = progress.completedLessons.includes(lesson.id)
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        className="app-transition flex min-h-16 w-full items-center justify-between gap-4 rounded-xl border border-border bg-white p-4 text-left hover:border-primary"
                        onClick={() => onOpenLesson(lesson.id)}
                      >
                        <span>
                          <span className="block font-bold">Lesson {lesson.number}: {lesson.title}</span>
                          <span className="text-sm text-muted-foreground">{lesson.minutes} minutes</span>
                        </span>
                        {complete && <CheckCircle2 className="shrink-0 text-[#176734]" aria-label="Completed" />}
                      </button>
                    )
                  })
                )}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  )
}
