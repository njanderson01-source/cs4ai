import { BlockGrid } from '@/components/ui/block-grid'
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

  const lessonCells = allLessons.map((lesson) => progress.completedLessons.includes(lesson.id))
  const nextLessonIndex = lessonCells.findIndex((done) => !done)
  const currentModuleId = nextAction.kind === 'module' ? nextAction.module.id : nextAction.module?.id

  return (
    <div>
      <section className="pb-6">
        <p className="font-semibold text-primary">AI Foundations · Complete beginner course</p>
        <h1 className="mt-2 max-w-3xl text-[2.5rem] leading-[1.05] sm:text-6xl">Build the foundations for AI evaluation work.</h1>
        <p className="reading-measure mt-5 text-lg text-muted-foreground">
          Follow one fixed path from computer hardware to cloud and AI services. Short lessons, worked examples, immediate practice, and spaced review prepare you for entry-level evaluation and human–AI interaction work.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-sm font-semibold">
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><Clock3 size={16} aria-hidden="true" /> {formatMinutes(totalMinutes)}</span>
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><BookOpen size={16} aria-hidden="true" /> 11 modules · 55 lessons</span>
          <span className="inline-flex items-center gap-2 chip px-3 py-1.5"><WifiOff size={16} aria-hidden="true" /> Offline after first load</span>
        </div>
        <button
          type="button"
          className="app-transition tap-target mt-7 btn-primary px-7 py-3"
          onClick={continueCourse}
        >
          {startLabel}
        </button>
        <p className="mt-4 text-sm text-muted-foreground">No account or API key. Progress stays in this browser unless you export a backup.</p>
      </section>

      <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_300px] xl:items-start">
        <aside className="xl:sticky xl:top-8 xl:order-2" aria-label="Course progress summary">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">Control panel</p>
          <div className="card-stack shadow-red" aria-label="Course stats">
            <div className="rounded-2xl bg-white stripe-yellow p-4">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-sm font-semibold">Lessons completed</p>
                <p className="font-display text-2xl font-extrabold">{completedCount} / {allLessons.length}</p>
              </div>
              <BlockGrid
                className="mt-3"
                cells={lessonCells}
                rows={5}
                currentIndex={nextLessonIndex}
                label="Course lesson completion"
              />
              <p className="mt-2 text-xs text-muted-foreground">One block per lesson · each column is a module · {completion}% complete</p>
            </div>
            <div className="rounded-2xl bg-white stripe-green flex items-baseline justify-between gap-3 p-4">
              <p className="text-sm font-semibold">Pass mark</p>
              <p className="font-display text-2xl font-extrabold">80%</p>
            </div>
            <div className="rounded-2xl bg-white stripe-blue p-4">
              <p className="text-sm font-semibold">Current path</p>
              <p className="mt-1 font-display text-xl font-bold">{nextModule ? `Module ${nextModule.number}` : 'Course assessments'}</p>
              <p className="mt-1 text-sm text-muted-foreground">{nextModule?.title ?? 'Complete the final offline tasks'}</p>
            </div>
          </div>
        </aside>

        <div className="min-w-0 xl:order-1">
      <section className="pb-7" aria-labelledby="course-path">
        <h2 id="course-path" className="text-2xl">Your fixed learning path</h2>
        <p className="mt-2 text-muted-foreground">Each module contains its own four stages. Complete them in order, then take the separate course assessments.</p>
        <ol className="card-stack mt-5">
          {modules.map((module) => {
            const moduleCompleted = module.lessons.filter((lesson) => progress.completedLessons.includes(lesson.id)).length
            const latestExam = (progress.assessmentAttempts[module.exam.id] ?? []).at(-1)
            const done = moduleCompleted === module.lessons.length
            const stripe = module.id === currentModuleId ? 'stripe-blue' : done ? 'stripe-green' : moduleCompleted > 0 ? 'stripe-yellow' : ''
            return (
              <li key={module.id}>
                <button
                  type="button"
                  className={`app-transition flex min-h-20 w-full items-start justify-between gap-3 rounded-2xl bg-white p-4 text-left sm:p-5 ${stripe}`}
                  onClick={() => onOpenModule(module.id)}
                >
                  <span className="flex min-w-0 items-start gap-3">
                    <span className="sq-badge h-10 w-10 shrink-0 font-display">{module.number}</span>
                    <span>
                      <span className="block font-bold">{module.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{module.description}</span>
                      <span className="mt-2 block text-sm font-semibold">{moduleCompleted} / {module.lessons.length} lessons · {latestExam ? `Latest exam ${latestExam.score}%` : 'Exam not taken'}</span>
                    </span>
                  </span>
                  {done
                    ? <span className="inline-flex shrink-0 items-center gap-1.5 tag-green px-2.5 py-1 text-xs font-bold"><CheckCircle2 size={14} aria-label="All lessons completed" /> Completed</span>
                    : moduleCompleted > 0
                      ? <span className="inline-flex shrink-0 items-center gap-1.5 tag-yellow px-2.5 py-1 text-xs font-bold">In progress</span>
                      : <span className="inline-flex shrink-0 items-center gap-1.5 tag-outline px-2.5 py-1 text-xs font-bold">Not started <span className="sr-only">· Open</span></span>}
                </button>
              </li>
            )
          })}
        </ol>
      </section>

      <section className="py-7" aria-labelledby="course-assessments">
        <h2 id="course-assessments" className="text-2xl">Course assessments</h2>
        <p className="mt-2 text-muted-foreground">These assess the whole course; they are not a course-level stage grouping.</p>
        <div className="card-stack mt-4">
          {[courseCapstone, finalExam].map((assessment) => {
            const latest = (progress.assessmentAttempts[assessment.id] ?? []).at(-1)
            return (
              <button
                key={assessment.id}
                type="button"
                className={`app-transition flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-white p-4 text-left ${latest ? (latest.passed ? 'stripe-green' : 'stripe-red') : ''}`}
                onClick={() => onOpenAssessment(assessment.id)}
              >
                <span>
                  <span className="mb-1 inline-block tag-red px-2 py-0.5 text-xs font-bold uppercase tracking-wide">{assessment.id === finalExam.id ? 'Exam' : 'Capstone'}</span>
                  <span className="block font-bold">{assessment.title}</span>
                  <span className="text-sm text-muted-foreground">{assessment.minutes} minutes · {assessment.questions.length} questions · {assessment.passMark}% pass mark</span>
                </span>
                {latest ? <span className="tag-blue px-3 py-1 text-sm font-bold">{latest.score}%</span> : <ClipboardCheck aria-hidden="true" />}
              </button>
            )
          })}
        </div>
      </section>
        </div>
      </div>
    </div>
  )
}
