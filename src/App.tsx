import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Download, Home, Library, RotateCcw } from 'lucide-react'
import { AssessmentView } from '@/components/AssessmentView'
import { BackupControls } from '@/components/BackupControls'
import { CourseHome } from '@/components/CourseHome'
import { Glossary } from '@/components/Glossary'
import { LessonView } from '@/components/LessonView'
import { ModuleHome } from '@/components/ModuleHome'
import { ReviewQueue } from '@/components/ReviewQueue'
import { allAssessments, allLessons, courseCapstone, finalExam, modules } from '@/data/course'
import { useProgress } from '@/hooks/useProgress'
import { addLessonCards, dueCards, queueLessonReview, reviewTargetsForOption, scheduleCardReview, todayLocal } from '@/lib/review'
import type { ScoreResult } from '@/lib/scoring'
import type { Assessment, Lesson, Module, ReviewCardState } from '@/types/learning'

type View =
  | { kind: 'home' }
  | { kind: 'module'; moduleId: string }
  | { kind: 'lesson'; lessonId: string }
  | { kind: 'assessment'; assessmentId: string }
  | { kind: 'review' }
  | { kind: 'glossary' }
  | { kind: 'backup' }

type NavButtonProps = {
  active: boolean
  onClick: () => void
  children: ReactNode
  className?: string
}

function NavButton({ active, onClick, children, className = '' }: NavButtonProps) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={`app-transition tap-target rounded-full px-4 py-2.5 text-left font-medium ${
        active ? 'pill-lavender shadow-md' : 'border border-[#DDE3E6]/60 text-foreground hover:bg-white/10'
      } ${className}`}
    >
      {children}
    </button>
  )
}

export default function App() {
  const [view, setView] = useState<View>({ kind: 'home' })
  const mainRef = useRef<HTMLElement>(null)
  const { progress, updateProgress, replaceProgress, saveFailed } = useProgress()
  const today = todayLocal()
  const reviewCount = dueCards(progress, today).length + progress.lessonReviewQueue.length
  const currentLesson = view.kind === 'lesson' ? allLessons.find((lesson) => lesson.id === view.lessonId) : undefined
  const currentAssessment = view.kind === 'assessment'
    ? allAssessments.find((assessment) => assessment.id === view.assessmentId)
    : undefined
  const currentModule: Module | undefined = view.kind === 'module'
    ? modules.find((module) => module.id === view.moduleId)
    : currentLesson
      ? modules.find((module) => module.id === currentLesson.moduleId)
      : currentAssessment
        ? modules.find((module) => module.capstone.id === currentAssessment.id || module.exam.id === currentAssessment.id)
        : undefined

  useEffect(() => {
    const page = view.kind === 'lesson'
      ? currentLesson?.title
      : view.kind === 'module'
        ? currentModule?.title
        : view.kind === 'assessment'
          ? currentAssessment?.title
          : view.kind === 'home'
            ? 'Complete beginner course'
            : view.kind === 'review'
              ? 'Review queue'
              : view.kind === 'glossary'
                ? 'Glossary'
                : 'Backup and restore'
    document.title = `${page ?? 'AI Foundations'} · AI Foundations`
  }, [view, currentLesson, currentModule, currentAssessment])

  function navigate(next: View) {
    setView(next)
    window.scrollTo({ top: 0, behavior: 'auto' })
    window.requestAnimationFrame(() => mainRef.current?.focus({ preventScroll: true }))
  }

  function goBack() {
    if ((view.kind === 'lesson' || view.kind === 'assessment') && currentModule) navigate({ kind: 'module', moduleId: currentModule.id })
    else navigate({ kind: 'home' })
  }

  function openLesson(lessonId: string) {
    if (allLessons.some((lesson) => lesson.id === lessonId)) navigate({ kind: 'lesson', lessonId })
  }

  function openModule(moduleId: string) {
    if (modules.some((module) => module.id === moduleId)) navigate({ kind: 'module', moduleId })
  }

  function openAssessment(assessmentId: string) {
    if (allAssessments.some((assessment) => assessment.id === assessmentId)) navigate({ kind: 'assessment', assessmentId })
  }

  function completeLesson(lesson: Lesson, score: number) {
    updateProgress((current) => {
      const withCards = addLessonCards(current, lesson, todayLocal())
      return {
        ...withCards,
        completedLessons: withCards.completedLessons.includes(lesson.id)
          ? withCards.completedLessons
          : [...withCards.completedLessons, lesson.id],
        quizBest: {
          ...withCards.quizBest,
          [lesson.id]: Math.max(withCards.quizBest[lesson.id] ?? 0, score),
        },
      }
    })
  }

  function queueWrongAnswer(reviewLessonIds: string[]) {
    updateProgress((current) => {
      let next = current
      for (const reviewLessonId of reviewLessonIds) {
        const lesson = allLessons.find((item) => item.id === reviewLessonId)
        if (lesson) next = queueLessonReview(next, lesson, todayLocal())
      }
      return next
    })
  }

  function submitAssessment(assessment: Assessment, result: ScoreResult, answers: Record<string, number>) {
    updateProgress((current) => {
      const attempt = {
        score: result.percent,
        passed: result.passed,
        completedAt: new Date().toISOString(),
      }
      let next: typeof current = {
        ...current,
        assessmentAttempts: {
          ...current.assessmentAttempts,
          [assessment.id]: [...(current.assessmentAttempts[assessment.id] ?? []), attempt],
        },
      }

      for (const questionId of result.wrongQuestionIds) {
        const question = assessment.questions.find((item) => item.id === questionId)
        if (!question || answers[questionId] === undefined) continue
        for (const reviewLessonId of reviewTargetsForOption(question, answers[questionId])) {
          const lesson = allLessons.find((item) => item.id === reviewLessonId)
          if (lesson) next = queueLessonReview(next, lesson, todayLocal())
        }
      }
      return next
    })
  }

  function markLessonReviewed(lessonId: string) {
    updateProgress((current) => ({
      ...current,
      lessonReviewQueue: current.lessonReviewQueue.filter((id) => id !== lessonId),
    }))
  }

  function reviewCard(card: ReviewCardState, remembered: boolean) {
    updateProgress((current) => ({
      ...current,
      cards: {
        ...current.cards,
        [card.id]: scheduleCardReview(card, remembered, todayLocal()),
      },
    }))
  }

  function renderView() {
    if (view.kind === 'lesson' && currentLesson && currentModule) {
      const index = currentModule.lessons.findIndex((lesson) => lesson.id === currentLesson.id)
      const previous = currentModule.lessons[index - 1]
      const next = currentModule.lessons[index + 1]
      return (
        <>
          <LessonView
            key={currentLesson.id}
            lesson={currentLesson}
            reviewLessons={allLessons}
            completed={progress.completedLessons.includes(currentLesson.id)}
            queuedForReview={progress.lessonReviewQueue.includes(currentLesson.id)}
            onComplete={completeLesson}
            onWrongAnswer={queueWrongAnswer}
            onReviewLesson={openLesson}
            onMarkReviewed={markLessonReviewed}
          />
          <nav className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2" aria-label="Lesson sequence">
            {previous ? (
              <button type="button" className="app-transition tap-target inline-flex items-center gap-2 chip px-5 py-2 font-medium" onClick={() => openLesson(previous.id)}>
                <ChevronLeft size={18} aria-hidden="true" /> Lesson {previous.number}
              </button>
            ) : <span />}
            {next ? (
              <button type="button" className="app-transition tap-target inline-flex items-center gap-2 rounded-full pill-lime px-5 py-2 font-semibold shadow-md" onClick={() => openLesson(next.id)}>
                Lesson {next.number} <ChevronRight size={18} aria-hidden="true" />
              </button>
            ) : (
              <button type="button" className="app-transition tap-target inline-flex items-center gap-2 rounded-full pill-lime px-5 py-2 font-semibold shadow-md" onClick={() => openAssessment(currentModule.capstone.id)}>
                Module capstone <ChevronRight size={18} aria-hidden="true" />
              </button>
            )}
          </nav>
        </>
      )
    }

    switch (view.kind) {
      case 'home':
        return <CourseHome modules={modules} courseCapstone={courseCapstone} finalExam={finalExam} progress={progress} onOpenModule={openModule} onOpenAssessment={openAssessment} />
      case 'module':
        return currentModule
          ? <ModuleHome module={currentModule} progress={progress} onOpenLesson={openLesson} onOpenAssessment={openAssessment} onOpenCourse={() => navigate({ kind: 'home' })} />
          : null
      case 'assessment':
        return currentAssessment ? (
          <AssessmentView
            key={currentAssessment.id}
            assessment={currentAssessment}
            lessons={allLessons}
            attempts={progress.assessmentAttempts[currentAssessment.id] ?? []}
            eyebrow={currentAssessment.id === courseCapstone.id
              ? 'Course assessment · Offline simulation'
              : currentAssessment.id === finalExam.id
                ? 'Course assessment'
                : 'Final Project & Assessment'}
            onSubmit={(item, result, answers) => submitAssessment(item, result, answers)}
            onReviewLesson={openLesson}
          />
        ) : null
      case 'review':
        return <ReviewQueue progress={progress} lessons={allLessons} onOpenLesson={openLesson} onMarkReviewed={markLessonReviewed} onReviewCard={reviewCard} />
      case 'glossary':
        return <Glossary lessons={allLessons} />
      case 'backup':
        return <BackupControls progress={progress} saveFailed={saveFailed} onImport={replaceProgress} />
      default:
        return null
    }
  }

  const coreNavigation = (
    <>
      <NavButton active={view.kind === 'home'} onClick={() => navigate({ kind: 'home' })} className="inline-flex shrink-0 items-center gap-2">
        <Home size={17} aria-hidden="true" /> Course
      </NavButton>
      {currentModule && (
        <NavButton active={view.kind === 'module'} onClick={() => openModule(currentModule.id)} className="inline-flex shrink-0 items-center gap-2 lg:hidden">
          <BookOpen size={17} aria-hidden="true" /> Module {currentModule.number}
        </NavButton>
      )}
      <NavButton active={view.kind === 'review'} onClick={() => navigate({ kind: 'review' })} className="inline-flex shrink-0 items-center gap-2">
        <RotateCcw size={17} aria-hidden="true" /> Review
        {reviewCount > 0 && <span className="rounded-full bg-primary px-2 py-0.5 text-xs text-[#F4F6F7]" aria-label={`${reviewCount} items waiting`}>{reviewCount}</span>}
      </NavButton>
      <NavButton active={view.kind === 'glossary'} onClick={() => navigate({ kind: 'glossary' })} className="inline-flex shrink-0 items-center gap-2">
        <Library size={17} aria-hidden="true" /> Glossary
      </NavButton>
      <NavButton active={view.kind === 'backup'} onClick={() => navigate({ kind: 'backup' })} className="inline-flex shrink-0 items-center gap-2">
        <Download size={17} aria-hidden="true" /> Backup
      </NavButton>
    </>
  )

  return (
    <div className="min-h-dvh">
      <a href="#main-content" className="fixed left-4 top-3 z-50 -translate-y-24 rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:translate-y-0">Skip to main content</a>
      <header className="bg-background">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            {view.kind !== 'home' && (
              <button type="button" className="icon-round app-transition shrink-0 hover:brightness-105" onClick={goBack} aria-label="Go to previous screen">
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
            )}
            <button type="button" className="tap-target min-w-0 rounded-2xl text-left" onClick={() => navigate({ kind: 'home' })} aria-label="AI Foundations course home">
              <span className="block truncate font-display text-lg font-semibold tracking-tight text-foreground">AI Foundations</span>
              <span className="block truncate text-xs font-medium text-muted-foreground">{currentModule ? `Module ${currentModule.number} · ${currentModule.shortTitle}` : '11-module beginner course'}</span>
            </button>
          </div>
          <p className="chip inline-flex shrink-0 items-center gap-2 px-3 py-2 text-xs font-medium sm:text-sm" title={saveFailed ? 'Saving needs attention' : 'Saved on this device'}>
            <CheckCircle2 size={16} className={saveFailed ? 'text-[#B42318]' : 'text-[#121E2E]'} aria-hidden="true" />
            <span className="max-[379px]:sr-only">{saveFailed ? 'Saving needs attention' : 'Saved on this device'}</span>
          </p>
        </div>
        <nav className="mx-auto flex max-w-[1440px] gap-2 overflow-x-auto px-4 py-3 lg:hidden" aria-label="App sections">
          {coreNavigation}
        </nav>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-6 sm:px-6 sm:py-9 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <aside className="hidden lg:block">
          <div className="sticky top-8 max-h-[calc(100vh-4rem)] overflow-y-auto pr-2">
            <nav className="grid gap-1" aria-label={currentModule ? `Module ${currentModule.number} navigation` : 'Course navigation'}>
              {coreNavigation}
              <div className="my-4 border-t border-border pt-4">
                <p className="px-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">{currentModule ? `Module ${currentModule.number} path` : 'Fixed course path'}</p>
                <div className="mt-2 grid gap-1">
                  {currentModule ? (
                    <>
                      <NavButton active={view.kind === 'module'} onClick={() => openModule(currentModule.id)} className="text-sm">Module overview</NavButton>
                      {currentModule.lessons.map((lesson) => (
                        <NavButton key={lesson.id} active={view.kind === 'lesson' && view.lessonId === lesson.id} onClick={() => openLesson(lesson.id)} className="flex items-start gap-2 text-sm">
                          <BookOpen size={16} className="mt-1 shrink-0" aria-hidden="true" />
                          <span>{lesson.number}. {lesson.title}</span>
                        </NavButton>
                      ))}
                      <NavButton active={view.kind === 'assessment' && view.assessmentId === currentModule.capstone.id} onClick={() => openAssessment(currentModule.capstone.id)} className="text-sm">Module capstone</NavButton>
                      <NavButton active={view.kind === 'assessment' && view.assessmentId === currentModule.exam.id} onClick={() => openAssessment(currentModule.exam.id)} className="text-sm">Module exam</NavButton>
                    </>
                  ) : (
                    <>
                      {modules.map((module) => (
                        <NavButton key={module.id} active={false} onClick={() => openModule(module.id)} className="flex items-start gap-2 text-sm">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-[#121E2E]">{module.number}</span>
                          <span>{module.shortTitle}</span>
                        </NavButton>
                      ))}
                      <NavButton active={false} onClick={() => openAssessment(courseCapstone.id)} className="text-sm">Offline course capstone</NavButton>
                      <NavButton active={false} onClick={() => openAssessment(finalExam.id)} className="text-sm">Final course exam</NavButton>
                    </>
                  )}
                </div>
              </div>
            </nav>
            <p className="mt-5 px-4 text-xs leading-relaxed text-muted-foreground">No account, ads, analytics, API keys, or automatic AI requests. Your progress stays in this browser unless you export it.</p>
          </div>
        </aside>

        <main id="main-content" ref={mainRef} tabIndex={-1} className="min-w-0 max-w-4xl focus:outline-none" aria-label="AI Foundations content">
          {saveFailed && view.kind !== 'backup' && (
            <p className="status-error mb-5 rounded-xl p-4" role="alert">Automatic saving failed. Open Backup to export your progress and check browser storage permissions.</p>
          )}
          {renderView()}
        </main>
      </div>

      <footer className="px-4 py-6 text-center text-sm text-muted-foreground">
        Complete AI Foundations course · Content last checked October 2026 · External source links require internet.
      </footer>
    </div>
  )
}
