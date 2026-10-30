import type { Lesson, Question } from '@/types/learning'

export function lessonToPlainText(lesson: Lesson): string {
  const lines = [
    `${lesson.moduleNumber ? `Module ${lesson.moduleNumber} · ` : ''}${lesson.title}`,
    `Stage: ${lesson.stage}`,
    `Estimated time: ${lesson.minutes} minutes`,
    `Relevance: ${lesson.relevance}`,
    '',
    '1. Goal',
    lesson.goal,
    '',
    '2. Why it matters for AI work',
    lesson.why,
    '',
    '3. Plain explanation',
    ...lesson.explanation,
    '',
    '4. Real-world analogy',
    lesson.analogy,
    '',
    `5. Worked example — ${lesson.workedExample.title}`,
    ...lesson.workedExample.steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    `6. Try it — ${lesson.tryIt.title} (${lesson.tryIt.label})`,
    ...lesson.tryIt.steps.map((step, index) => `${index + 1}. ${step}`),
    '',
    '7. Common mistakes',
    ...lesson.mistakes.map((mistake) => `- ${mistake}`),
    '',
    '8. Quick check',
    ...lesson.quickCheck.flatMap((question, index) => [
      `${index + 1}. ${question.prompt}`,
      ...question.options.map((option, optionIndex) => `   ${String.fromCharCode(65 + optionIndex)}. ${option}`),
    ]),
    '',
    '9. Key terms',
    ...lesson.keyTerms.map((item) => `- ${item.term}: ${item.definition}`),
    '',
    '10. Recall cards',
    ...lesson.recallCards.map((card) => `- Q: ${card.front} | A: ${card.back}`),
    '',
    'Sources',
    ...lesson.sources.map((source) => `- ${source.title}: ${source.url}`),
    `Last checked: ${lesson.lastChecked}`,
  ]
  return lines.join('\n')
}

export function buildAskPacket(lesson: Lesson, question: Question, answer: string): string {
  return [
    'Please help me understand this AI Foundations lesson question and my answer.',
    '',
    '=== LESSON ===',
    lessonToPlainText(lesson),
    '',
    '=== QUESTION ===',
    question.prompt,
    ...question.options.map((option, index) => `${String.fromCharCode(65 + index)}. ${option}`),
    '',
    '=== MY ANSWER ===',
    answer,
  ].join('\n')
}

export async function copyPlainText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Use the selection fallback below.
  }

  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  let copied = false
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  textarea.remove()
  return copied
}
