import type { Assessment } from '@/types/learning'

// Course-level assessments — separate from any module's Stage 4.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// Both assessments are entirely offline, labeled simulations: every product
// name, device, file, log, message, and service is invented for practice.
// No real credentials, secret-shaped values, prices, live services, or
// network access appear or are required.
// Question IDs are prefixed by the assessment ID. Every option carries a
// specific explanation; every wrong option carries exact per-option review
// targets naming only the lessons its explanation names, in teaching order.

export const courseCapstone: Assessment = {
  id: 'course-capstone',
  title: 'Offline Course Capstone: Evaluate an AI Tool Setup',
  minutes: 20,
  passMark: 80,
  description: [
    'Course-level assessment, separate from any module\'s Stage 4. This is the integrated final project: you are the evaluator responsible for one complete AI tool setup, end to end — hardware, operating system, files, command line, network, web, API, data, security, version control, and cloud.',
    'SIMULATION AND OFFLINE NOTICE: this capstone is an entirely labeled simulation. Every name, device, file, log, message, and service below is invented for practice. It runs fully offline after first load — no network connection, real files, accounts, credentials, or real services are used or required. Nothing you do here touches anything outside this app.',
    'Format: 11 four-option tasks, exactly one per module, each counting equally, automatically scored. 80% required to pass (at least 9 of 11 correct). Score = correct tasks ÷ 11.',
    'Feedback: every option is explained. Wrong answers name the exact earlier lessons to review, and those lessons plus their recall cards are added to your review queue.',
  ],
  scenario: {
    label: 'SIMULATION — every name, device, file, log, message, and service in this scenario is invented for practice. Nothing here is a real product, account, or service, and no network, files, or credentials are needed.',
    title: 'The "Orion" evaluation setup (all simulated)',
    facts: [
      {
        label: 'Assignment (simulated)',
        value:
          'You are the evaluator. Prepare laptop "Bench-3" and assess a complete setup: a small local model "Tiny-LM" and a hosted scoring service "ScoreCloud," for a new evaluation task called "Orion." All names are invented.',
      },
      {
        label: 'Hardware (simulated)',
        value:
          'Bench-3: modern general-purpose CPU, 16 GB RAM installed with ≈9 GB shown available in Task Manager, integrated graphics only (shared memory, no separate VRAM pool), 120 GB free storage. The Tiny-LM model file is 5 GB.',
      },
      {
        label: 'Operating system (simulated)',
        value:
          'Windows shows "Restart required to finish installing updates." An installer named orion-grader-setup.exe arrived as an unexpected email attachment.',
      },
      {
        label: 'Files (simulated)',
        value:
          'orion-pack.zip sits in Downloads. The project has a raw folder that must keep untouched originals and a working folder for editable copies.',
      },
      {
        label: 'Command line (simulated)',
        value:
          'A handoff note says: run the checker evalcheck from the Orion project folder. Typed from C:\\Users\\sam it returns a red "not recognized" error.',
      },
      {
        label: 'Network (simulated)',
        value:
          'Bench-3 shows IPv4 address 192.168.1.42 and gateway 192.168.1.1. A ping to the gateway gets four replies at about 3 ms; a ping to the portal\'s name fails with "could not find host."',
      },
      {
        label: 'Web (simulated)',
        value:
          'The portal\'s help link reads https://evalportal.example.org/guidlines and returns 404. A teammate claims the whole portal is down.',
      },
      {
        label: 'API (simulated)',
        value:
          'ScoreCloud\'s documentation lists GET /v1/scores. The overnight log shows a wave of 401 responses at 02:10 and a wave of 429 responses with Retry-After: 60 at 03:40. No keys appear anywhere.',
      },
      {
        label: 'Data (simulated)',
        value:
          'orion-responses.jsonl fails to import at line 77, which ends with a trailing comma. Some records show cafÃ© where café was intended. One record contains what looks like a real email address.',
      },
      {
        label: 'Security (simulated)',
        value:
          'An email urges "Sign in now or your ScoreCloud account will be closed today" and links to scorecloud.example-login.net. The delivered CSV includes a phone-number column the task does not need.',
      },
      {
        label: 'Version control (simulated)',
        value:
          'In the shared repository eval-rubrics, rubric.md changed last week via pull request 14. Today\'s staged files include eval-config.txt with a credential-shaped value.',
      },
      {
        label: 'Cloud (simulated)',
        value:
          'ScoreCloud is a hosted managed service with a monthly quota. Organization rules require personal data to be stored within one country. The field site has unreliable internet.',
      },
    ],
  },
  questions: [
    {
      id: 'course-capstone-t1',
      prompt: 'Task 1 of 11 — Hardware. Can Tiny-LM\'s 5 GB file be expected to load and run in Bench-3\'s ≈9 GB of available RAM?',
      options: [
        'No — 5 GB exceeds the laptop\'s 16 GB of RAM.',
        'Yes — and the integrated GPU can take the whole model off the CPU for full speed.',
        'Yes, with headroom — 5 GB in ≈9 GB available leaves room for inference working space, so a test run is reasonable.',
        'There is no way to judge without knowing the CPU\'s brand.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Installed RAM is 16 GB and ≈9 GB is available, so 5 GB is smaller than either; the real check is available RAM plus inference working space. Review Lesson 2 — RAM vs Storage: Working Space vs Keeping Data on installed versus available memory.',
        'Wrong. With integrated graphics there is no separate VRAM pool to offload into; a GPU can only work on what fits in memory it can reach. Review Lesson 3 — GPU and Why AI Uses It.',
        'Correct. File size plus working space fits inside available RAM with real headroom — a green light for a test run, recorded with the numbers.',
        'Wrong. Memory fit is decided by the model\'s size against available RAM plus working space; the CPU affects speed, not whether the model loads. Review Lesson 4 — Running Locally: Models, Memory, and Laptop Limits for the pre-flight checks.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [['m1-l2'], ['m1-l3'], [], ['m1-l4']],
    },
    {
      id: 'course-capstone-t2',
      prompt: 'Task 2 of 11 — Operating system. Two things are pending on Bench-3: a "Restart required to finish installing updates" notice and the emailed orion-grader-setup.exe attachment. What is the correct preparation?',
      options: [
        'Complete the update restart first, then get the installer from the tool\'s official website instead of running the emailed attachment.',
        'Run the emailed attachment first so testing is not delayed, then restart whenever convenient.',
        'Turn off Windows Update so no restart can interrupt the evaluation week.',
        'Delete the emailed attachment and skip installing the tool at all.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Finishing pending updates puts the machine in a known state, and installers come from the official source — never from an unexpected email attachment.',
        'Wrong. An unexpected emailed installer is not a safe source, and postponing a pending update leaves the machine half-updated. Review Lesson 2 — Windows Updates, Apps, and Permissions and Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. Updates finish half-applied changes and close security holes; switching them off weakens the very machine you must trust for the evaluation. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. Not running the attachment is right, but the task still needs the tool — the fix is to obtain it from the official source, not to abandon the setup. Review Lesson 4 — Installing and Uninstalling Software Safely.',
      ],
      reviewLessonId: 'm2-l4',
      reviewLessonIdsByOption: [[], ['m2-l2', 'm2-l4'], ['m2-l2'], ['m2-l4']],
    },
    {
      id: 'course-capstone-t3',
      prompt: 'Task 3 of 11 — Files. orion-pack.zip is in Downloads. The task needs an editable copy of orion-prompts.csv in the project\'s working folder while raw keeps an untouched original. Which sequence is right?',
      options: [
        'Open the CSV straight from inside the zip, edit it there, and save — archives work like ordinary folders.',
        'Move the CSV from raw to working so only one copy exists, then edit it in working.',
        'Extract everything into Downloads and leave it there, since tools can find files anywhere.',
        'Extract All into the project folder, copy the CSV into working, and edit only that copy so raw keeps the untouched original.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Editing from inside an archive window, or pointing a tool at a path inside a .zip, causes confusing errors — extract to a real folder first. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization on extract before you work.',
        'Wrong. Moving removes the only untouched original; the project rule is that raw stays pristine, so copy instead of move. Review Lesson 3 — Create, Rename, Move, Copy, and Search on the copy-versus-move distinction.',
        'Wrong. Tools are pointed at exact paths, and a dataset abandoned in Downloads is how a missing-dataset incident starts. Review Lesson 2 — File Explorer and Windows Paths.',
        'Correct. Extract first, copy into working, edit only the copy: the original survives in raw as the fallback.',
      ],
      reviewLessonId: 'm3-l3',
      reviewLessonIdsByOption: [['m3-l4'], ['m3-l3'], ['m3-l2'], []],
    },
    {
      id: 'course-capstone-t4',
      prompt: 'Task 4 of 11 — Command line. The handoff note says: run evalcheck from the Orion project folder. You typed it from C:\\Users\\sam and got a red "not recognized" error. What is the correct reading and next move?',
      options: [
        'The checker is broken and must be reinstalled before anything else.',
        'The exact command name was not found; confirm Get-Location, compare the spelling with the handoff, and use Get-Command evalcheck before changing one thing and retrying from the project folder.',
        'PowerShell is the wrong tool; the same command will work if you retype it in a different terminal window.',
        'The project folder has been deleted, so restore it from backup before retrying.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A not-recognized error means PowerShell could not find that exact command name; reinstalling before checking the name and location skips the diagnosis. Review Lesson 5 — Case Study: Command Not Found or Wrong Folder on reading the error first.',
        'Correct. Read the error, check location, check the exact command name, then change one thing and verify — the complete routine from the module case study.',
        'Wrong. The terminal is just the window; opening another one does not fix an unrecognized command name. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Wrong. Nothing in a not-recognized message says a folder was deleted; confirm the current folder and the path before concluding anything. Review Lesson 2 — Navigate Folders with PowerShell.',
      ],
      reviewLessonId: 'm4-l2',
      reviewLessonIdsByOption: [['m4-l5'], [], ['m4-l1'], ['m4-l2']],
    },
    {
      id: 'course-capstone-t5',
      prompt: 'Task 5 of 11 — Network. On Bench-3, ipconfig shows IPv4 address 192.168.1.42 and gateway 192.168.1.1. A ping to the gateway gets four replies at about 3 ms, while a ping to the portal\'s name fails with "could not find host." What do these results show?',
      options: [
        'The Wi-Fi signal is too weak for the portal; move closer to the router.',
        'The gateway replies prove the whole path to the portal is healthy, so the portal itself must be down.',
        'The "could not find host" message means the portal refused the laptop\'s password.',
        'The laptop has a valid local address and reaches its router; the failing layer is name lookup (DNS), so the DNS setting or server is the suspect.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Clean, fast replies to the gateway show the local link is healthy, so signal strength is not the failing layer here. Review Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access on what signal problems look like.',
        'Wrong. Reaching the gateway proves only the local leg — device to router — and says nothing about the internet beyond it. Review Lesson 1 — Devices, Routers, and Local Networks on the local-versus-internet split.',
        'Wrong. That message is a name-lookup failure: the portal\'s name could not be translated into an address at all; no password was ever asked for. Review Lesson 2 — IP Addresses, DHCP, and DNS on what DNS does.',
        'Correct. Valid address plus healthy gateway replies plus name failure is the classic DNS finding from the module\'s diagnostic routine.',
      ],
      reviewLessonId: 'm5-l2',
      reviewLessonIdsByOption: [['m5-l3'], ['m5-l1'], ['m5-l2'], []],
    },
    {
      id: 'course-capstone-t6',
      prompt: 'Task 6 of 11 — Web. The portal\'s help link reads https://evalportal.example.org/guidlines and returns 404. A teammate says the whole portal must be down. What is the best-supported reading?',
      options: [
        'The server was reached and answered, but it has no page at that exact address; the misspelled "guidlines" is the prime suspect, so confirm the correct address from the team\'s official documentation.',
        '404 means the server is down for everyone, so report an outage and stop work.',
        'The padlock in the address bar guarantees the link is correct, so keep retrying the same address.',
        '404 means the laptop is offline, so run the network checks again.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. A 404 is a specific answer from a working server: the address was not found. One wrong letter in the path is enough — verify the intended address from a source you trust.',
        'Wrong. A down server could not answer at all; a 404 is proof the server responded and simply has nothing at that address. Review Lesson 2 — Requests, Responses, Servers, and Status Codes on reading status codes.',
        'Wrong. The padlock only says the connection is encrypted; it says nothing about whether the address is spelled right or the content trustworthy. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache on what HTTPS does and does not promise.',
        'Wrong. An offline laptop could not receive any status code; receiving 404 proves a request went out and a response came back. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
      ],
      reviewLessonId: 'm6-l2',
      reviewLessonIdsByOption: [[], ['m6-l2'], ['m6-l3'], ['m6-l2']],
    },
    {
      id: 'course-capstone-t7',
      prompt: 'Task 7 of 11 — API. The ScoreCloud overnight log shows a wave of 401 responses at 02:10 and a wave of 429 responses with Retry-After: 60 at 03:40. How should you classify and handle them?',
      options: [
        'Both waves are server crashes; retry both immediately in a tight loop until they pass.',
        '429 means the request body was malformed JSON, so rewrite the payload.',
        'Treat them separately: 401 is an authentication failure — check and renew the credential first; 429 is rate limiting — wait the 60 seconds Retry-After asks for and slow the request rate.',
        '401 means the monthly quota is exhausted, so stop calling the API until next month.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. A tight retry loop makes rate limiting worse and does nothing for an authentication failure; each status class has its own handling. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. A malformed request is a 400-class problem; 429 means too many requests — slow down and respect the stated wait. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on what each status means.',
        'Correct. Same log, two different causes: fix the credential for the 401 wave, and pace the calls for the 429 wave — classifying before acting is the safe error-handling habit.',
        'Wrong. 401 is about who you are — a missing, expired, or invalid credential — not about how much you have called. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [['m7-l4'], ['m7-l4'], [], ['m7-l4']],
    },
    {
      id: 'course-capstone-t8',
      prompt: 'Task 8 of 11 — Data. The import of orion-responses.jsonl stops at line 77, which ends with a trailing comma inside its braces. What is the correct finding?',
      options: [
        'JSON Lines tolerates a few broken lines per file, so tell the tool to skip line 77 and move on.',
        'Line 77 is invalid JSON — a trailing comma is not allowed — so the data must be fixed (or re-exported correctly) and the import re-run.',
        'A trailing comma is legal JSON, so the real cause must be the cafÃ© text elsewhere in the file.',
        'The import failure proves the file was tampered with, so quarantine it as a security incident.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Every line in a JSONL file must be complete, valid JSON on its own; the format has no tolerance quota. Review Lesson 3 — JSONL, Text, Media, and Metadata on the format\'s rules.',
        'Correct. One broken line breaks that record; fix the data at the source, then re-run — the evidence-based closing from the import-failure case study.',
        'Wrong. JSON forbids trailing commas, and cafÃ© is a separate encoding symptom (mojibake), not a syntax error. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays on valid syntax and Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy on mojibake.',
        'Wrong. A syntax error at one line is ordinary data breakage, not evidence of tampering; read the error and check the data first. Review Lesson 5 — Case Study: An Evaluation Import Fails on evidence-based import diagnosis.',
      ],
      reviewLessonId: 'm8-l3',
      reviewLessonIdsByOption: [['m8-l3'], [], ['m8-l2', 'm8-l4'], ['m8-l5']],
    },
    {
      id: 'course-capstone-t9',
      prompt: 'Task 9 of 11 — Security. An email says "Sign in now or your ScoreCloud account will be closed today" and links to scorecloud.example-login.net (a simulated address). What is the correct handling?',
      options: [
        'Click the link to see whether the page looks genuine, then decide.',
        'Reply to the sender asking whether the message is legitimate.',
        'Forward the email to the whole team so everyone is warned quickly.',
        'Do not click; the urgency plus the mismatched link domain are classic phishing signs — report it through the official channel and sign in only at the address you already know.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Opening the page already exposes you; the warning signs are visible in the message itself, so judge it there. Review Lesson 2 — Recognize Phishing and Social Engineering on inspecting without clicking.',
        'Wrong. A sender running a scam will simply say yes; verification goes through an official channel you find yourself. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Forwarding spreads the dangerous link to more potential victims; report it through the official route instead. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment on reporting instead of forwarding.',
        'Correct. Manufactured urgency and a look-alike domain are two of the strongest phishing signs; the safe path is report, then sign in only through the known address.',
      ],
      reviewLessonId: 'm9-l2',
      reviewLessonIdsByOption: [['m9-l2'], ['m9-l2'], ['m9-l5'], []],
    },
    {
      id: 'course-capstone-t10',
      prompt: 'Task 10 of 11 — Version control. While staging today\'s rubric updates in the eval-rubrics repository, you notice eval-config.txt in the staged list contains a credential-shaped value. What should happen before any commit?',
      options: [
        'Unstage and remove the credential-shaped value, keep secrets out of the repository by the team\'s approved route, and treat any value that was ever committed as exposed.',
        'Commit it now and add the file to .gitignore right after, so Git stops tracking it.',
        'Commit it — a private repository is a safe place for secrets.',
        'Delete the whole repository and re-create it empty so no history can leak.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Reviewing what is staged before committing is exactly the habit that keeps secrets out of history; anything that did get committed is treated as exposed and rotated.',
        'Wrong. .gitignore does not untrack a committed file or erase history; the secret would stay in the repository\'s past for anyone who can read it. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets on what .gitignore cannot fix.',
        'Wrong. Private means fewer readers, not no readers; anyone with access — now or later — can copy a secret from a shared remote\'s history. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests on what shared access means.',
        'Wrong. That destroys the shared history the team depends on; the proportionate, reversible move is to keep the secret out and rotate it if it was ever exposed. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
      ],
      reviewLessonId: 'm10-l4',
      reviewLessonIdsByOption: [[], ['m10-l4'], ['m10-l3'], ['m10-l4']],
    },
    {
      id: 'course-capstone-t11',
      prompt: 'Task 11 of 11 — Cloud. ScoreCloud is a hosted service with a monthly quota. The organization requires personal data to be stored within one country, and the field site has unreliable internet. Which setup recommendation is the most honest?',
      options: [
        'Use the cloud service for everything, because cloud is the modern default and always the right choice.',
        'Run everything locally on Bench-3, because local avoids every cost and every rule.',
        'Match the setup to the constraints: use the hosted service where connectivity is reliable, in a region that satisfies the in-country rule and within quota, and keep the local Tiny-LM path for the field site after confirming the data rules allow it.',
        'Pick the provider\'s nearest region for speed and store the personal data wherever is most convenient.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Cloud is a delivery model with trade-offs — connectivity, quotas, and data rules all constrain it; "always" is not analysis. Review Lesson 2 — Local versus Cloud Compute and Storage on the trade-offs.',
        'Wrong. Local has its own costs and limits, and rules about personal data apply wherever the data sits. Review Lesson 2 — Local versus Cloud Compute and Storage and Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Correct. The honest recommendation names each constraint — connectivity, region rule, quota, data — and assigns each workload to the setup that satisfies it, then verifies.',
        'Wrong. The organization\'s rule fixes where the data may rest; speed and convenience do not override it. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling on regions and data handling.',
      ],
      reviewLessonId: 'm11-l2',
      reviewLessonIdsByOption: [['m11-l2'], ['m11-l2', 'm11-l4'], [], ['m11-l4']],
    },
  ],
}

export const finalExam: Assessment = {
  id: 'course-final-exam',
  title: 'Final Course Exam',
  minutes: 25,
  passMark: 80,
  description: [
    'Course-level assessment, separate from any module\'s Stage 4.',
    'Format: 22 four-option questions — exactly two per module, in module order (Modules 1–11) — automatically scored and saved in your attempt history. 80% required to pass (at least 18 of 22 correct). Score = correct answers ÷ 22.',
    'Scope: only concepts taught in the 55 course lessons. No facts beyond the course are examined.',
    'Feedback: every option is explained. Wrong answers name the exact earlier lessons to review, and those lessons plus their recall cards are added to your review queue. The exam runs fully offline after first load; no accounts, network, or external services are used or required.',
  ],
  questions: [
    {
      id: 'course-final-exam-q1',
      prompt: 'Why is a model\'s file size not the whole story when you judge whether it can run on a laptop?',
      options: [
        'Because every model needs exactly twice its file size in storage.',
        'Because loading the file plus inference working space needs more memory than the file alone, so you compare against available RAM with headroom.',
        'Because the CPU reserves half of all RAM for itself.',
        'Because RAM always contains an exact copy of the whole drive.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Storage and running memory are different checks, and there is no doubling rule; the point is that loading and inference need working space beyond the file. Review Lesson 4 — Running Locally: Models, Memory, and Laptop Limits.',
        'Correct. The file is the floor, not the total — memory fit is judged against available RAM with room left for the run itself.',
        'Wrong. The CPU runs instructions; it does not reserve a fixed share of memory. Review Lesson 1 — CPU: The General-Purpose Processor.',
        'Wrong. RAM holds only what is open and in use now; it is working space, not a mirror of storage. Review Lesson 2 — RAM vs Storage: Working Space vs Keeping Data.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [['m1-l4'], [], ['m1-l1'], ['m1-l2']],
    },
    {
      id: 'course-final-exam-q2',
      prompt: 'A laptop has 16 GB of RAM installed and Task Manager shows 6 GB in use. A model file is 12 GB. What is the sound first judgment?',
      options: [
        'It will run well if the laptop has a fast SSD, because fast storage replaces memory.',
        'It is impossible to judge without knowing the GPU brand.',
        'It will run well, because 12 GB is smaller than 16 GB installed.',
        'It is not a sensible first attempt: ≈10 GB available is less than the 12 GB file plus inference working space, so look for a smaller or quantized variant.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Storage speed does not create working memory; the fit question is decided in RAM. Review Lesson 2 — RAM vs Storage: Working Space vs Keeping Data.',
        'Wrong. The first judgment needs only the model\'s size against available memory; offload options come later in the check. Review Lesson 4 — Running Locally: Models, Memory, and Laptop Limits.',
        'Wrong. Installed is not available: with 6 GB already in use, ≈10 GB is free, and the model plus working space exceeds that. Review Lesson 2 — RAM vs Storage: Working Space vs Keeping Data on installed versus available.',
        'Correct. Available RAM plus working space is the test, and this laptop fails it for the full file — a smaller variant is the defensible next step.',
      ],
      reviewLessonId: 'm1-l2',
      reviewLessonIdsByOption: [['m1-l2'], ['m1-l4'], ['m1-l2'], []],
    },
    {
      id: 'course-final-exam-q3',
      prompt: 'A simple CSV-reader app requests access to your Location, Microphone, and Contacts. What should you grant?',
      options: [
        'Everything, because refusing any permission breaks every app.',
        'Everything, because the operating system has already verified all apps as safe.',
        'Nothing it does not need — the task only reads local CSV files, so deny the unrelated permissions and grant only what the job requires.',
        'Nothing at all, and uninstall the app immediately as malware.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Apps are expected to work with only the permissions their function needs; blanket approval grants access the task never uses. Review Lesson 2 — Windows Updates, Apps, and Permissions on least permission.',
        'Wrong. The OS enforces permissions but does not vouch for what an app asks for; the choice is yours. Review Lesson 1 — What an Operating System Does.',
        'Correct. Least permission: match access to the function. Reading local files never needs your location or microphone.',
        'Wrong. Asking is not proof of malice; the calm response is to grant only what the function needs. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
      ],
      reviewLessonId: 'm2-l2',
      reviewLessonIdsByOption: [['m2-l2'], ['m2-l1'], [], ['m2-l2']],
    },
    {
      id: 'course-final-exam-q4',
      prompt: 'An AI tool freezes during an evaluation run. Which response follows the safe troubleshooting ladder?',
      options: [
        'Start simple: wait briefly, close the frozen app (End task if needed), restart the app, then restart Windows, and only then dig deeper.',
        'Reinstall the tool immediately, then restart Windows if it still freezes.',
        'End every process in Task Manager to free resources as fast as possible.',
        'Ignore the freeze and keep clicking until the app responds.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Simple, reversible steps first; escalation only when the easy steps fail — that ordering is the ladder.',
        'Wrong. Reinstalling before trying the simple steps wastes time and can lose settings; the ladder starts small. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Wrong. Ending processes blindly can crash the system or lose work; you end only the frozen app\'s task. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Wrong. Repeated input to a frozen app can queue actions that all fire at once; the ladder replaces guessing with ordered steps. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
      ],
      reviewLessonId: 'm2-l3',
      reviewLessonIdsByOption: [[], ['m2-l3'], ['m2-l3'], ['m2-l3']],
    },
    {
      id: 'course-final-exam-q5',
      prompt: 'Why does the course teach you to copy — not move — the original dataset into a working folder?',
      options: [
        'Because Windows does not allow moving files between folders.',
        'Because copied files are automatically backed up to the internet.',
        'Because moving a file changes its extension and breaks tools.',
        'Because copying leaves the untouched original in raw as a fallback if an edit goes wrong or the data is challenged.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Moving works fine; the point is project hygiene, not a Windows limit. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Wrong. Copying makes a second local file; backup is a separate step such as File History with an external drive. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Moving keeps the name and extension; it only changes the location. Review Lesson 1 — Files, Folders, and Extensions.',
        'Correct. Copy keeps the pristine original in raw; the working copy is the one you are allowed to break.',
      ],
      reviewLessonId: 'm3-l3',
      reviewLessonIdsByOption: [['m3-l3'], ['m3-l4'], ['m3-l1'], []],
    },
    {
      id: 'course-final-exam-q6',
      prompt: 'A tool reports "file not found" for a dataset you delivered last week. What is the correct first move?',
      options: [
        'Restore the file from backup immediately, since "file not found" proves deletion.',
        'Check the exact path the tool is using, then search for the file by name in File Explorer before assuming anything was lost.',
        'Create an empty file with the same name so the tool stops complaining.',
        'Re-download the whole archive, because Downloads always keeps the newest copy.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The message says the tool cannot see the file at the path it used — usually a wrong path or a moved file, not proof of deletion. Review Lesson 5 — Case Study: The Evaluation Dataset Is Missing.',
        'Correct. Path first, search second, conclusions last — the ordered checks from the missing-dataset case study.',
        'Wrong. An empty stand-in hides the problem and could feed the tool blank data; find the real file first. Review Lesson 1 — Files, Folders, and Extensions on names and locations.',
        'Wrong. Re-downloading before searching can duplicate or overwrite work, and Downloads is not a guaranteed master copy. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l2',
      reviewLessonIdsByOption: [['m3-l5'], [], ['m3-l1'], ['m3-l4']],
    },
    {
      id: 'course-final-exam-q7',
      prompt: 'What is the difference between the terminal and the shell?',
      options: [
        'They are two names for the same thing, so the words are interchangeable everywhere.',
        'The shell is the physical laptop case; the terminal is its keyboard.',
        'The terminal is the window on screen; the shell is the program inside it that reads your commands and prints results.',
        'The terminal runs only on the internet; the shell runs only offline.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The words get mixed in casual speech, but the distinction matters when reading instructions: you open a terminal, and the shell interprets what you type. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Wrong. Both are software: a terminal window and the command-interpretation program running in it. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Correct. Window versus interpreter — keep them separate when following handoff notes.',
        'Wrong. Neither is about being online; both live on your own machine. Review Lesson 1 — Terminal, Shell, and Prompt.',
      ],
      reviewLessonId: 'm4-l1',
      reviewLessonIdsByOption: [['m4-l1'], ['m4-l1'], [], ['m4-l1']],
    },
    {
      id: 'course-final-exam-q8',
      prompt: 'You want to read what is inside readme.txt without changing anything. Which command fits?',
      options: [
        'Get-Content readme.txt',
        'Set-Content readme.txt',
        'Remove-Item readme.txt',
        'New-Item readme.txt',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Get-Content prints the file\'s text to the screen and changes nothing — the safe, read-only choice.',
        'Wrong. Set-Content writes to a file — the opposite of reading. Review Lesson 3 — Inspect Files and Create Folders Safely on read-only versus writing commands.',
        'Wrong. Remove-Item deletes; it is exactly the kind of irreversible command this course keeps away from inspection work. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. New-Item creates a file; it does not show you an existing one\'s contents. Review Lesson 3 — Inspect Files and Create Folders Safely.',
      ],
      reviewLessonId: 'm4-l3',
      reviewLessonIdsByOption: [[], ['m4-l3'], ['m4-l3'], ['m4-l3']],
    },
    {
      id: 'course-final-exam-q9',
      prompt: 'Your laptop cannot reach the evaluation portal. Why does the safe diagnostic routine ask you to test a second device on the same Wi-Fi early?',
      options: [
        'Because two devices double the available bandwidth for the tests.',
        'Because routers only allow one device at a time, so you must borrow a slot.',
        'Because the second device\'s DNS is always faster than yours.',
        'Because the result splits the problem: if the second device also fails, suspect the network; if it works, suspect your laptop\'s settings.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The second device is for comparison, not speed; nothing about bandwidth is measured. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Wrong. Routers exist to share one connection among many devices. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. The test is not about whose DNS is faster; it is about whether the failure follows the device or the network. Review Lesson 4 — Diagnose a Connection with Safe Evidence.',
        'Correct. One comparison splits the search space in half — device-side versus network-side — before you change anything.',
      ],
      reviewLessonId: 'm5-l4',
      reviewLessonIdsByOption: [['m5-l4'], ['m5-l1'], ['m5-l4'], []],
    },
    {
      id: 'course-final-exam-q10',
      prompt: 'Why is "local versus internet" the first split to check in any connectivity problem?',
      options: [
        'Because local problems are always cheaper to fix than internet problems.',
        'Because it halves the search space: a working local link with a failing name lookup points away from cables and Wi-Fi, toward DNS or beyond.',
        'Because the internet side never actually breaks.',
        'Because every home network uses the same addresses, so the local side needs no testing.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The split is about evidence, not cost; it tells you which side to test next. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Correct. Test the local leg first; whatever survives tells you where the real fault lives.',
        'Wrong. Internet-side failures are common; the split tells you where to look first, not that one side is immune. Review Lesson 1 — Devices, Routers, and Local Networks.',
        'Wrong. Address plans are similar but not identical, and similar addressing does not remove the need to test your own link. Review Lesson 2 — IP Addresses, DHCP, and DNS.',
      ],
      reviewLessonId: 'm5-l1',
      reviewLessonIdsByOption: [['m5-l1'], [], ['m5-l1'], ['m5-l2']],
    },
    {
      id: 'course-final-exam-q11',
      prompt: 'In the URL https://portal.example.org/reports?id=7#top, which part is the path?',
      options: [
        '/reports',
        'https',
        'portal.example.org',
        '#top',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The path names the page or resource on that server; ?id=7 is the query and #top is the fragment.',
        'Wrong. https is the scheme — it says how to talk to the server, not which page to ask for. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
        'Wrong. That is the domain name — which server to contact. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
        'Wrong. That is the fragment — a position inside the page, handled by the browser. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
      ],
      reviewLessonId: 'm6-l1',
      reviewLessonIdsByOption: [[], ['m6-l1'], ['m6-l1'], ['m6-l1']],
    },
    {
      id: 'course-final-exam-q12',
      prompt: 'What is the key difference between a 404 and a 500 response?',
      options: [
        '404 means your Wi-Fi dropped; 500 means your password expired.',
        '404 is always the user\'s fault and 500 is always the browser\'s fault.',
        '404 means the server was reached but has nothing at that address; 500 means the server itself hit an internal error.',
        'The first digit counts how many seconds to wait before retrying.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Both are server answers — receiving either proves your connection worked; neither is about your Wi-Fi or password. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. A 404 can come from a bad link on the site\'s own page, and a 500 is a server-side error, not a browser one. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Correct. Same exchange, different sides: 4xx points at the request (a wrong address), 5xx at the server (an internal failure).',
        'Wrong. The first digit names the class of the answer — 4 for the request side, 5 for the server side; waits come from headers such as Retry-After. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
      ],
      reviewLessonId: 'm6-l2',
      reviewLessonIdsByOption: [['m6-l2'], ['m6-l2'], [], ['m6-l2']],
    },
    {
      id: 'course-final-exam-q13',
      prompt: 'What is an API endpoint?',
      options: [
        'The cable that connects your laptop to the router.',
        'The last page a user visits before closing a website.',
        'A secret key that unlocks an API.',
        'A specific address — base URL plus path — that an API exposes for one kind of operation, like GET /v1/scores.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. An endpoint is a software address, not hardware. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. Endpoints belong to APIs — addresses programs call — not to a person\'s browsing trail. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. That describes a credential; an endpoint is an address, whether or not a credential is required. Review Lesson 1 — APIs, Endpoints, and Structured Requests and Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Correct. Base URL plus path names one operation; the method (here GET) says what kind of thing you are doing there.',
      ],
      reviewLessonId: 'm7-l1',
      reviewLessonIdsByOption: [['m7-l1'], ['m7-l1'], ['m7-l1', 'm7-l4'], []],
    },
    {
      id: 'course-final-exam-q14',
      prompt: 'A response reads 429 with a Retry-After: 60 header. What is the service telling you?',
      options: [
        'Your credential is invalid; fix authentication and resend immediately.',
        'The server has crashed permanently; do not contact it again today.',
        'You are sending requests too quickly; wait about 60 seconds, then resume at a slower rate.',
        'Your JSON payload was malformed; rewrite the body and resend.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. That is the 401 story; 429 is about how often you call, not who you are. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. 429 is a controlled slow-down signal with a stated wait, not a crash. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Correct. 429 plus Retry-After is a polite, specific instruction: back off for the stated time and reduce your rate.',
        'Wrong. A malformed body earns a 400-class error; 429 says nothing about the payload\'s shape. Review Lesson 2 — Methods, Parameters, Headers, and Responses and Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [['m7-l4'], ['m7-l4'], [], ['m7-l2', 'm7-l4']],
    },
    {
      id: 'course-final-exam-q15',
      prompt: 'Why must every line of a JSONL file be valid JSON on its own?',
      options: [
        'Because the format is read line by line — each line is one complete record — so a single broken line breaks that record and can stop the import.',
        'Because JSONL is a compressed format that cannot be edited.',
        'Because JSON validators refuse to read more than one line per file.',
        'Because the lines are encrypted individually.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. One line, one record, one complete JSON value — that is what makes JSONL streamable and what makes one bad line fatal to itself.',
        'Wrong. JSONL is plain text you can open and edit; the rule is one complete JSON value per line. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Wrong. Validators and parsers handle many lines; each line just must be self-contained. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Wrong. JSONL carries no encryption; it is ordinary text. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
      ],
      reviewLessonId: 'm8-l3',
      reviewLessonIdsByOption: [[], ['m8-l3'], ['m8-l3'], ['m8-l3']],
    },
    {
      id: 'course-final-exam-q16',
      prompt: 'While checking a delivered dataset you find a column of what look like real customer email addresses that the evaluation task does not need. What is the right move?',
      options: [
        'Leave it — email addresses are not personal data.',
        'Flag it and follow the data-minimization routine: confirm with the sender, remove or mask what the task does not need, and do not copy the file further.',
        'Delete the entire dataset so no personal data can leak.',
        'Email the file to your personal account so you can inspect it at home.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Email addresses identify people and are personal data; the task\'s needs decide what should be present. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy on privacy checks.',
        'Correct. Flag, confirm, minimize, and contain — protect the data without destroying the work.',
        'Wrong. Destroying the delivery loses the work; the proportionate move is to flag the unexpected column and follow the privacy routine. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. Spreading the file to an unmanaged account multiplies the exposure you just found. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy on handling personal data.',
      ],
      reviewLessonId: 'm8-l4',
      reviewLessonIdsByOption: [['m8-l4'], [], ['m8-l4'], ['m8-l4']],
    },
    {
      id: 'course-final-exam-q17',
      prompt: 'You step away from your laptop in a shared office during an evaluation. Which habit protects the work?',
      options: [
        'Leave the session open so a colleague can watch the run.',
        'Close the lid without locking, since sleep mode is the same as locking.',
        'Tape a note with your password to the screen so you are not locked out.',
        'Lock the screen every time you step away, so your signed-in accounts and evaluation data are not open to anyone passing.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. An unlocked screen hands your accounts and data to anyone who walks by; a run can continue behind a locked screen. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Waking from sleep does not guarantee a sign-in prompt unless locking is set; make locking the explicit habit. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. A written password in public defeats the lock entirely. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA on password handling.',
        'Correct. Lock on leave, every time — the cheapest security habit in the course.',
      ],
      reviewLessonId: 'm9-l3',
      reviewLessonIdsByOption: [['m9-l3'], ['m9-l3'], ['m9-l1'], []],
    },
    {
      id: 'course-final-exam-q18',
      prompt: 'Why must secrets such as API keys never be pasted into plain notes, tickets, or chat?',
      options: [
        'Because notes apps automatically publish everything to the internet.',
        'Because secrets expire the moment they are typed somewhere new.',
        'Because anyone who can read them can use them, and copies spread in ways you cannot track or revoke.',
        'Because plain text is too small a storage format for a key.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The danger is ordinary access — anyone who can read the note can use the secret — not automatic publishing. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Wrong. A copied secret keeps working until it is rotated; that is exactly why copies must not spread. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Correct. A secret\'s power is that anyone holding it can use it; every extra copy is an exposure you cannot see.',
        'Wrong. Length and format are irrelevant; the issue is who can read the copy. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
      ],
      reviewLessonId: 'm9-l4',
      reviewLessonIdsByOption: [['m9-l4'], ['m9-l4'], [], ['m9-l4']],
    },
    {
      id: 'course-final-exam-q19',
      prompt: 'What core problem does version control solve for an evaluation team?',
      options: [
        'It keeps the history of every change — what changed, when, and by whom — so mistakes can be traced and earlier versions restored.',
        'It makes every file open faster by compressing old versions.',
        'It automatically checks the quality of every rubric the team writes.',
        'It replaces the need for backups entirely.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. A recorded, restorable history is the whole point — it is what lets a team ask "why did this rubric change?" and get an answer.',
        'Wrong. Speed is not the point; the value is the recorded, restorable history. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. Version control records changes; it does not judge content. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. Clones act as a form of backup, but the habit of safe copies still matters; history is not a license to skip care. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
      ],
      reviewLessonId: 'm10-l1',
      reviewLessonIdsByOption: [[], ['m10-l1'], ['m10-l1'], ['m10-l1']],
    },
    {
      id: 'course-final-exam-q20',
      prompt: 'What is a pull request?',
      options: [
        'A request to download the repository to your own machine.',
        'An automatic command that merges any change immediately.',
        'A message asking the server to delete a branch.',
        'A proposal to merge a set of changes, which teammates can review and discuss before it is accepted.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. That is cloning or pulling; a pull request is about proposing changes to be merged. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. The whole point is review before merge; nothing is automatic. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. Pull requests propose adding changes, not deleting work; branches themselves are a separate concept. Review Lesson 2 — Commits, Diffs, Branches, and Merges and Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Correct. Propose, review, discuss, then merge — the collaboration pattern that keeps a shared rubric trustworthy.',
      ],
      reviewLessonId: 'm10-l3',
      reviewLessonIdsByOption: [['m10-l3'], ['m10-l3'], ['m10-l2', 'm10-l3'], []],
    },
    {
      id: 'course-final-exam-q21',
      prompt: 'In a hosted model service, what is a deployment?',
      options: [
        'The act of unplugging a server and shipping it to your office.',
        'A specific combination of a model version and its configuration that you call through the service\'s endpoint.',
        'A monthly bill for cloud usage.',
        'A copy of the model that downloads itself onto every laptop in the company.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A deployment is a configured, reachable model endpoint inside the provider\'s platform — nothing physical ships. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Correct. Model version plus configuration, reachable at an endpoint — which is why recording the deployment makes runs comparable.',
        'Wrong. Billing relates to measured service and quotas, not to what a deployment is. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. Hosted means the model runs in the provider\'s infrastructure and you send requests to it. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
      ],
      reviewLessonId: 'm11-l3',
      reviewLessonIdsByOption: [['m11-l3'], [], ['m11-l4'], ['m11-l3']],
    },
    {
      id: 'course-final-exam-q22',
      prompt: 'Why does provider documentation recommend identity-based (keyless) authentication over long-lived API keys for production work?',
      options: [
        'Because keys are too short to be secure.',
        'Because identity-based access is always faster than using a key.',
        'Because your team does not have to store a long-lived API key in code, tickets, or chat: the platform grants access to a managed identity instead.',
        'Because API keys cannot be typed into a request header.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The problem is not key length; it is that a copied key works until rotated, wherever it leaks. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Wrong. The recommendation is about reducing leakable secrets, not speed. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Correct. Keyless identity removes the long-lived API key your team would otherwise have to store and protect — the same secret-hygiene logic the whole course teaches, applied to cloud services.',
        'Wrong. Keys commonly travel in headers; that is precisely what makes them leakable strings. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
      ],
      reviewLessonId: 'm11-l3',
      reviewLessonIdsByOption: [['m11-l3'], ['m11-l3'], [], ['m11-l3']],
    },
  ],
}
