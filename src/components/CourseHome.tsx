import { ProgressGauge } from '@/components/ui/progress-gauge'
import { BookOpen, CheckCircle2, ClipboardCheck, Clock3, WifiOff } from 'lucide-react'
import type { Assessment, Module, ProgressState } from '@/types/learning'

type CourseHomeProps = {
  modules: Module[]
  courseCapstone: Assessment
  finalExam: Assessment
  progress: ProgressState
  onOpenModule: (moduleId: string) => void
  onOpenAssessment: (assessmentId: string) => void
}

function formatMinutes(minutes: number): string {
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return remainder === 0 ? `${hours} hours` : `${hours} hours ${remainder} minutes`
}

export function CourseHome({ modules, courseCapstone, finalExam, progress, onOpenModule, onOpenAssessment }: CourseHomeProps) {
  const allLessons = modules.flatMap((module) => module.lessons)
  const completedCount = allLessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length
  const completion = Math.round((completedCount / allLessons.length) * 100)
  const totalMinutes = modules.reduce((sum, module) => (
    sum + module.lessons.reduce((moduleSum, lesson) => moduleSum + lesson.minutes, 0) + module.capstone.minutes + module.exam.minutes
  ), courseCapstone.minutes + finalExam.minutes)

  function passed(assessmentId: string): boolean {
    return (progress.assessmentAttempts[assessmentId] ?? []).some((attempt) => attempt.passed)
  }

  type CourseAction =
    | { kind: 'module'; module: Module }
    | { kind: 'assessment'; module?: Module; assessment: Assessment }

  const nextAction: CourseAction = (() => {
    for (const module of modules) {
      const nextLesson = module.lessons.find((lesson) => !progress.completedLessons.includes(lesson.id))
      if (nextLesson) return { kind: 'module', module }
      if (!passed(module.capstone.id)) return { kind: 'assessment', module, assessment: module.capstone }
      if (!passed(module.exam.id)) return { kind: 'assessment', module, assessment: module.exam }
    }
    return {
      kind: 'assessment',
      assessment: passed(courseCapstone.id) ? finalExam : courseCapstone,
    }
  })()

  function continueCourse() {
    if (nextAction.kind === 'module') onOpenModule(nextAction.module.id)
    else onOpenAssessment(nextAction.assessment.id)
  }

  const nextModule = nextAction.module
  const startLabel = completedCount === 0
    ? 'Start Module 1'
    : nextAction.kind === 'module'
      ? `Continue Module ${nextAction.module.number}`
      : nextModule
        ? `Continue Module ${nextModule.number} assessment`
        : 'Continue to course assessment'

  return (
    <div>
      <section className="pb-6">
        <p className="font-semibold text-primary">AI Foundations · Complete beginner course</p>
        <h1 className="mt-2 max-w-3xl text-[2.5rem] leading-[1.1] sm:text-6xl">Build the foundations for AI evaluation work.</h1>
        <p className="reading-measure mt-5 text-lg text-muted-foreground">
          Follow one fixed path from computer hardware to cloud and AI services. Short lessons, worked examples, immediate practice, and spaced review prepare you for entry-level evaluation and human–AI interaction work.
        </p>
        <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><Clock3 size={16} aria-hidden="true" /> {formatMinutes(totalMinutes)}</span>
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><BookOpen size={16} aria-hidden="true" /> 11 modules · 55 lessons</span>
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><WifiOff size={16} aria-hidden="true" /> Offline after first load</span>
        </div>
        <button
          type="button"
          className="app-transition tap-target mt-7 rounded-full pill-lime px-7 py-3 font-semibold shadow-md hover:brightness-105"
          onClick={continueCourse}
        >
          {startLabel}
        </button>
        <p className="mt-4 text-sm text-muted-foreground">No account or API key. Progress stays in this browser unless you export a backup.</p>
      </section>

      <section className="grid gap-4 py-4 sm:grid-cols-2" aria-label="Course progress summary">
        <div className="rounded-2xl bg-white p-5 text-center">
          <p className="font-display text-xl font-medium">Overall progress</p>
          <ProgressGauge value={completion} label={completion === 100 ? 'Course complete' : completion === 0 ? 'Not started' : 'In progress'} />
          <div className="sr-only" role="progressbar" aria-valuenow={completion} aria-valuemin={0} aria-valuemax={100} aria-label="Course lesson completion" />
        </div>
        <div className="grid gap-4">
          <div className="flex items-stretch gap-2" aria-label="Course stats">
            <div className="flex-1 rounded-full pill-lime px-4 py-3 shadow-md">
              <p className="text-xs font-medium">Lessons completed</p>
              <p className="font-display text-xl font-semibold">{completedCount} / {allLessons.length}</p>
            </div>
            <div className="flex-1 rounded-full pill-lavender px-4 py-3 shadow-md">
              <p className="text-xs font-medium">Pass mark</p>
              <p className="font-display text-xl font-semibold">80%</p>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-5">
            <p className="inline-flex rounded-full pill-lavender px-3 py-1 text-sm font-semibold">Current path</p>
            <p className="mt-1 font-display text-2xl font-semibold">{nextModule ? `Module ${nextModule.number}` : 'Course assessments'}</p>
            <p className="mt-2 text-sm text-muted-foreground">{nextModule?.title ?? 'Complete the final offline tasks'}</p>
            <p className="mt-2 text-sm text-muted-foreground">80% pass mark on every capstone and exam</p>
          </div>
        </div>
      </section>

      <section className="py-7" aria-labelledby="course-path">
        <h2 id="course-path" className="text-2xl">Your fixed learning path</h2>
        <p className="mt-2 text-muted-foreground">Each module contains its own four stages. Complete them in order, then take the separate course assessments.</p>
        <ol className="mt-5 grid gap-3">
          {modules.map((module) => {
            const moduleCompleted = module.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length
            const latestExam = (progress.assessmentAttempts[module.exam.id] ?? []).at(-1)
            return (
              <li key={module.id}>
                <button
                  type="button"
                  className="app-transition flex min-h-20 w-full items-start justify-between gap-3 rounded-2xl bg-white p-4 text-left hover:-translate-y-0.5 sm:p-5"
                  onClick={() => onOpenModule(module.id)}
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-[#F4F6F7]">{module.number}</span>
                    <span>
                      <span className="block font-bold">{module.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{module.description}</span>
                      <span className="mt-2 block text-sm font-semibold">{moduleCompleted} / {module.lessons.length} lessons · {latestExam ? `Latest exam ${latestExam.score}%` : 'Exam not taken'}</span>
                    </span>
                  </span>
                  {moduleCompleted === module.lessons.length
                    ? <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full pill-lime px-3 py-1 text-xs font-semibold"><CheckCircle2 size={14} aria-label="All lessons completed" /> Completed</span>
                    : moduleCompleted > 0
                      ? <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full pill-lavender px-3 py-1 text-xs font-semibold"><span className="h-1.5 w-1.5 rounded-full bg-[#121E2E]" aria-hidden="true" /> In progress</span>
                      : <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#3E4F58] px-3 py-1 text-xs font-semibold text-[#3E4F58]">Not started <span className="sr-only">· Open</span></span>}
                </button>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="py-7" aria-labelledby="course-assessments">
        <h2 id="course-assessments" className="text-2xl">Course assessments</h2>
        <p className="mt-2 text-muted-foreground">These assess the whole course; they are not a course-level stage grouping.</p>
        <div className="mt-4 grid gap-3">
          {[courseCapstone, finalExam].map((assessment) => {
            const latest = (progress.assessmentAttempts[assessment.id] ?? []).at(-1)
            return (
              <button
                key={assessment.id}
                type="button"
                className="app-transition flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-white p-4 text-left hover:-translate-y-0.5"
                onClick={() => onOpenAssessment(assessment.id)}
              >
                <span>
                  <span className="block font-bold">{assessment.title}</span>
                  <span className="text-sm text-muted-foreground">{assessment.minutes} minutes · {assessment.questions.length} questions · {assessment.passMark}% pass mark</span>
                </span>
                {latest ? <span className="rounded-full bg-primary px-3 py-1 text-sm font-semibold text-[#F4F6F7]">{latest.score}%</span> : <ClipboardCheck aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
