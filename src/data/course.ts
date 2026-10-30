import type { Lesson, Module } from '@/types/learning'
import { capstone as m1Capstone, exam as m1Exam, lessons as m1Lessons } from './module1'
import { capstone as m2Capstone, exam as m2Exam, lessons as m2Lessons } from './module2'
import { capstone as m3Capstone, exam as m3Exam, lessons as m3Lessons } from './module3'
import { capstone as m4Capstone, exam as m4Exam, lessons as m4Lessons } from './module4'
import { capstone as m5Capstone, exam as m5Exam, lessons as m5Lessons } from './module5'
import { capstone as m6Capstone, exam as m6Exam, lessons as m6Lessons } from './module6'
import { capstone as m7Capstone, exam as m7Exam, lessons as m7Lessons } from './module7'
import { capstone as m8Capstone, exam as m8Exam, lessons as m8Lessons } from './module8'
import { capstone as m9Capstone, exam as m9Exam, lessons as m9Lessons } from './module9'
import { capstone as m10Capstone, exam as m10Exam, lessons as m10Lessons } from './module10'
import { capstone as m11Capstone, exam as m11Exam, lessons as m11Lessons } from './module11'
import { courseCapstone, finalExam } from './courseAssessments'

type ModuleDefinition = Omit<Module, 'lessons'> & { lessons: Lesson[] }

function defineModule(definition: ModuleDefinition): Module {
  return {
    ...definition,
    lessons: definition.lessons.map((lesson) => ({
      ...lesson,
      moduleId: definition.id,
      moduleNumber: definition.number,
    })),
  }
}

export { courseCapstone, finalExam }

export const modules: Module[] = [
  defineModule({
    id: 'm1', number: 1, title: 'Hardware Basics for AI Work', shortTitle: 'Hardware basics',
    description: 'Understand CPUs, RAM, storage, GPUs, and whether a computer can run a local AI tool.',
    lessons: m1Lessons, capstone: m1Capstone, exam: m1Exam,
  }),
  defineModule({
    id: 'm2', number: 2, title: 'Operating Systems and Software', shortTitle: 'Operating systems',
    description: 'Understand Windows, apps, permissions, updates, processes, and safe software troubleshooting.',
    lessons: m2Lessons, capstone: m2Capstone, exam: m2Exam,
  }),
  defineModule({
    id: 'm3', number: 3, title: 'Files, Folders, and Paths', shortTitle: 'Files and paths',
    description: 'Organize evaluation files, navigate Windows paths, and diagnose missing or misplaced data.',
    lessons: m3Lessons, capstone: m3Capstone, exam: m3Exam,
  }),
  defineModule({
    id: 'm4', number: 4, title: 'Command Line Basics', shortTitle: 'Command line',
    description: 'Use a terminal safely for navigation, inspection, tool output, and evidence-based troubleshooting.',
    lessons: m4Lessons, capstone: m4Capstone, exam: m4Exam,
  }),
  defineModule({
    id: 'm5', number: 5, title: 'Network Basics', shortTitle: 'Networks',
    description: 'Understand routers, IP addresses, DNS, Wi-Fi, and practical connection diagnosis.',
    lessons: m5Lessons, capstone: m5Capstone, exam: m5Exam,
  }),
  defineModule({
    id: 'm6', number: 6, title: 'How the Internet Works', shortTitle: 'Internet and web',
    description: 'Understand URLs, browsers, requests, responses, HTTPS, cookies, cache, and web behavior.',
    lessons: m6Lessons, capstone: m6Capstone, exam: m6Exam,
  }),
  defineModule({
    id: 'm7', number: 7, title: 'Web APIs', shortTitle: 'Web APIs',
    description: 'Read API documentation, structured requests and responses, and common service errors.',
    lessons: m7Lessons, capstone: m7Capstone, exam: m7Exam,
  }),
  defineModule({
    id: 'm8', number: 8, title: 'Data Formats AI Work Uses', shortTitle: 'Data formats',
    description: 'Read and validate CSV, JSON, JSONL, text, media metadata, encoding, and evaluation data.',
    lessons: m8Lessons, capstone: m8Capstone, exam: m8Exam,
  }),
  defineModule({
    id: 'm9', number: 9, title: 'Accounts and Security Hygiene', shortTitle: 'Security hygiene',
    description: 'Protect accounts, recognize phishing, secure devices, and handle evaluation data safely.',
    lessons: m9Lessons, capstone: m9Capstone, exam: m9Exam,
  }),
  defineModule({
    id: 'm10', number: 10, title: 'Version Control Basics', shortTitle: 'Version control',
    description: 'Understand repositories, commits, diffs, branches, GitHub collaboration, and change review.',
    lessons: m10Lessons, capstone: m10Capstone, exam: m10Exam,
  }),
  defineModule({
    id: 'm11', number: 11, title: 'Cloud and AI Services Basics', shortTitle: 'Cloud and AI services',
    description: 'Compare local and cloud setups, understand AI service configuration, quotas, and data handling.',
    lessons: m11Lessons, capstone: m11Capstone, exam: m11Exam,
  }),
]

export const allLessons = modules.flatMap((module) => module.lessons)
export const allAssessments = [
  ...modules.flatMap((module) => [module.capstone, module.exam]),
  courseCapstone,
  finalExam,
]
