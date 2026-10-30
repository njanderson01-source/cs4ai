import type { Assessment, Lesson } from '@/types/learning'

// Module 2 — Operating Systems and Software.
// Drafted against the shared full-course prompt; sources verified October 2026.
// Do not renumber IDs. All scenarios are labeled simulated.

export const lessons: Lesson[] = [
  {
    id: 'm2-l1',
    number: 1,
    title: 'What an Operating System Does',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator explain why the same AI tool can behave differently on a Windows laptop and a Samsung phone, and where to look when a system-level change breaks a tool.',
    goal: 'By the end of this lesson you can say what an operating system is, name its main jobs, and explain why every app — including every AI tool — depends on it.',
    why: 'Evaluators test AI tools on real devices, and those tools never touch the hardware directly. When a tool fails, behaves differently on two devices, or changes after an update, the operating system is often part of the story. Knowing what the OS does turns "the computer is being weird" into "which layer is misbehaving?"',
    explanation: [
      'An operating system (OS) is the software that manages a computer\'s hardware and applications. It allocates the machine\'s resources — processor time, memory (RAM), storage, and input/output devices like the keyboard and screen — among all the programs that want them. Your laptop runs Windows; your Samsung phone runs Android. Both are operating systems doing the same fundamental job on different hardware.',
      'Apps never talk to hardware directly. When an AI tool needs memory, wants to read a file, or needs to use the microphone, it asks the OS, and the OS decides and organizes. That is why a file permission problem or a memory limit (Module 1) is really an OS-level event, and why "the tool cannot open my file" and "the tool has no permission to open my file" are different problems.',
      'The main jobs of an OS, in plain language: process management (starting, running, and stopping programs and giving each a share of processor time); memory management (giving every running program its own working space so programs do not trample each other); file management (organizing files and folders on the drive — the whole of Module 3); device management (making keyboards, screens, microphones, and cameras usable through drivers); and security (user accounts, permissions, and controlling which app may access what). The OS also provides the user interface you interact with — a graphical user interface (GUI) with windows and icons, or a command-line interface (CLI) with typed commands.',
      'A brief operating-system history. Early computers ran one job at a time with software custom-built for each machine. In 1964, IBM introduced OS/360, a single operating system that standardized software across its System/360 mainframes and could keep several programs in progress at once — a landmark idea. The Unix operating system, developed in the late 1960s and 1970s, added influential concepts like multitasking, portability between machines, and the hierarchical file system you still use today. On the personal-computer side, Microsoft\'s first Windows, released in 1985, was a graphical interface running on top of the text-based MS-DOS system; Windows 95 in 1995 merged the two into a single integrated product. The Windows 11 on your laptop is the direct descendant of that line, and the Android on your phone descends from Unix-like ideas — history you will still feel when Module 4 introduces typed commands.',
    ],
    analogy:
      'Think of a restaurant again. The kitchen staff, ovens, and ingredients are the hardware; the dishes on the menu are the apps. The operating system is the restaurant manager: it does not cook, but it decides which cook gets which stove and counter space, keeps the pantry (storage) organized, handles the till and keys (security), and makes sure ten orders at once do not cause chaos. A customer never walks into the kitchen — an app never touches hardware directly; the manager handles every request.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: A teammate says: "The AI note-taking tool works on my Windows laptop but the same account on my Samsung phone looks and behaves differently. Is one of them broken?"',
        'Identify the layers: the app is one layer; underneath it is the operating system (Windows on the laptop, Android on the phone); underneath that is different hardware.',
        'Recall what the OS does: it manages hardware and provides the interface conventions apps build on. Windows and Android are different managers with different rules, so the same service can present differently.',
        'Conclusion: different behavior across two operating systems is expected, not a defect by itself. A real defect claim needs same-device or same-OS evidence — a lesson Module 2 Lesson 5 practises in full.',
        'Notice the method: name the layer (app, OS, hardware) before naming a culprit.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'On your Windows laptop: open Start → Settings → System → About. Find your Windows edition and version. That is your operating system introducing itself.',
        'Note the Device specifications section too — processor and installed RAM from Module 1. The OS is the manager of exactly those resources.',
        'On your Samsung phone: open Settings → About phone and find the Android version. Different device, same concept: an OS managing hardware for apps.',
        'There is nothing to submit. The skill is knowing where a device states which OS it runs — you will quote this in every bug report you ever write.',
      ],
    },
    mistakes: [
      'Thinking an app talks to the hardware directly. Apps ask the OS for everything: memory, files, devices. Permission and resource errors are OS-level events.',
      'Using "Windows," "the computer," and "the program" interchangeably in reports. Naming the exact layer (app, OS, hardware) is what makes a report actionable.',
      'Assuming all devices share one operating system. Your laptop (Windows) and phone (Android) have different OSes with different rules and settings.',
      'Treating the OS as fixed and unchangeable. Updates change it regularly — which is why Lesson 2 and the Lesson 5 case study exist.',
    ],
    quickCheck: [
      {
        id: 'm2-l1-q1',
        prompt: 'What is an operating system?',
        options: [
          'A chip inside the computer that stores files.',
          'The software that manages the computer\'s hardware and applications, allocating resources like processor time, memory, and storage.',
          'A single application, like a browser or spreadsheet.',
          'The cable that connects the computer to the internet.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A chip is hardware; the OS is software that manages hardware. Review this lesson\'s Plain explanation.',
          'Correct. Managing hardware and allocating resources among apps is the OS\'s core definition.',
          'Wrong. An app is one program; the OS is the layer underneath all programs, organizing their access to the machine.',
          'Wrong. Networking hardware is equipment the OS manages; it is not the OS itself.',
        ],
        reviewLessonId: 'm2-l1',
      },
      {
        id: 'm2-l1-q2',
        prompt: 'An AI tool reports "permission denied" when opening a file. Which layer is most directly involved in that decision?',
        options: [
          'The operating system, which controls which app may access what.',
          'The monitor.',
          'The CPU\'s brand name.',
          'The internet connection.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Access control — which app may open which file — is one of the OS\'s security jobs.',
          'Wrong. The monitor only displays output; it makes no access decisions.',
          'Wrong. The CPU executes instructions but the permission decision is made by OS security rules, not the processor brand.',
          'Wrong. Local file permissions do not involve the network at all.',
        ],
        reviewLessonId: 'm2-l1',
      },
      {
        id: 'm2-l1-q3',
        prompt: 'Which statement about operating-system history is accurate?',
        options: [
          'The first Windows (1985) was a complete operating system that replaced MS-DOS immediately.',
          'Operating systems were invented after the internet.',
          'IBM\'s 1964 OS/360 standardized one operating system across a family of mainframes, and Unix later spread ideas like multitasking and hierarchical files.',
          'Windows and Android are the same operating system with different names.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Windows 1.0 in 1985 ran as a graphical interface on top of MS-DOS; full integration came with Windows 95. Review this lesson\'s history section.',
          'Wrong. OS/360 dates to 1964 and early batch systems came earlier — long before the public internet.',
          'Correct. Standardization (OS/360) and multitasking plus hierarchical files (Unix) are the documented milestones.',
          'Wrong. Windows and Android are different operating systems with different rules — the reason tools can behave differently across your laptop and phone.',
        ],
        reviewLessonId: 'm2-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Operating system (OS)',
        definition: 'The software that manages a computer\'s hardware and applications, allocating resources such as processor time, memory, storage, and devices.',
      },
      {
        term: 'GUI (graphical user interface)',
        definition: 'The windows-icons-and-menus style of interacting with a computer; contrast with a typed command line.',
      },
      {
        term: 'CLI (command-line interface)',
        definition: 'Interacting with a computer by typing commands; Module 4 teaches the basics.',
      },
      {
        term: 'Process',
        definition: 'A running program managed by the OS; Lesson 3 shows how to view and end processes.',
      },
      {
        term: 'Resource allocation',
        definition: 'The OS deciding how much processor time, memory, and storage each program gets.',
      },
      {
        term: 'Permission',
        definition: 'An OS rule controlling which app or user may access a file, device, or feature.',
      },
    ],
    recallCards: [
      {
        id: 'M2L1-RC1',
        front: 'What is an operating system?',
        back: 'The software that manages a computer\'s hardware and applications, allocating processor time, memory, storage, and devices among programs.',
      },
      {
        id: 'M2L1-RC2',
        front: 'Name four jobs of an operating system.',
        back: 'Process management, memory management, file management, device management — plus security and providing the user interface.',
      },
      {
        id: 'M2L1-RC3',
        front: 'Why can\'t an app read a file "directly"?',
        back: 'Apps never touch hardware or files directly; they ask the OS, which organizes access and enforces permissions.',
      },
      {
        id: 'M2L1-RC4',
        front: 'What was the relationship between early Windows and MS-DOS?',
        back: 'Windows 1.0 (1985) was a graphical interface running on top of text-based MS-DOS; Windows 95 (1995) integrated the two.',
      },
      {
        id: 'M2L1-RC5',
        front: 'Why might the same AI tool behave differently on your laptop and phone?',
        back: 'The devices run different operating systems (Windows vs Android) with different rules and interfaces — expected, not automatically a defect.',
      },
    ],
    sources: [
      {
        title:
          'IBM Think, "What is an Operating System?" — supports the OS definition, resource allocation across memory/CPU/IO/storage, process/memory/file/device management and security jobs, the OS/360 (1964) milestone, and Unix\'s multitasking and hierarchical file system concepts',
        url: 'https://www.ibm.com/think/topics/operating-systems',
      },
      {
        title:
          'Encyclopaedia Britannica, "Microsoft Windows" — supports Windows 1.0 (1985) as a GUI for MS-DOS and Windows 95 (1995) fully integrating Windows and DOS',
        url: 'https://www.britannica.com/technology/Microsoft-Windows',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: OS version names, editions, and market-share figures change every year and are deliberately not taught here. The stable facts are the OS definition, its jobs, and the historical milestones.',
    ],
    verifyItems: [
      'Confirm the IBM Think page still supports the OS definition and the OS/360 and Unix history claims. (Vendor editorial page; content may be revised.)',
      'Confirm the Britannica Windows article still supports 1985 (GUI on MS-DOS) and 1995 (integrated product). (Historical facts, low risk.)',
      'Confirm Settings → System → About still shows Windows edition and version on current Windows 11. (UI path can change.)',
    ],
  },
  {
    id: 'm2-l2',
    number: 2,
    title: 'Windows Updates, Apps, and Permissions',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator keep a test device secure and predictable, and explain behavior changes that appear right after an update.',
    goal: 'By the end of this lesson you can check and install Windows updates, explain why updates matter for evaluation work, and review which apps have permissions like microphone and location access.',
    why: 'Two everyday realities collide in evaluation work: updates keep the device secure but occasionally change how things behave, and AI tools frequently ask for sensitive permissions (microphone, files, camera). An evaluator who manages both deliberately can keep test results trustworthy and data safe.',
    explanation: [
      'An update is a change package the OS maker delivers to your device. Windows updates contain security fixes, bug fixes, and sometimes new features. Security fixes close holes that malware could use, which is why running an unpatched device is a real risk rather than a theoretical one. To check manually: Start → Settings → Windows Update → Check for updates, and restart when prompted, because many updates only finish installing during a restart. A "pending restart" state means the device is between the old and new behavior — a classic source of strange app behavior.',
      'Updates also matter for a quieter reason: they change the platform your tools run on. If an AI tool worked yesterday and misbehaves today, "did Windows update overnight?" is a legitimate first question, and Lesson 5 turns it into a full case study. In evaluation work, record the OS version with your results so a behavior change can be traced.',
      'The word app (or program) means any software installed on the OS. Windows has two broad kinds: Microsoft Store apps, which are vetted through the Store and update automatically, and desktop apps, installed from downloaded installers, which can use more of the system and are not managed by the Store. Lesson 4 covers installing both safely.',
      'Permissions are the OS rules for which app may use sensitive features — location, camera, microphone, files. On Windows 11 you review them at Settings → Privacy & security: pick a capability (for example Microphone) and see which apps can access it, then switch off anything that does not need it. The guiding rule is least permission: grant an app only what its function genuinely requires. A screenshot tool may reasonably want screen capture; a text scorer asking for your precise location deserves a "no." Note that some desktop apps can access broad system resources and are not limited by these toggles — Microsoft lists them on the Store page for the app, which is one more reason source choice (Lesson 4) matters.',
      'Windows Security (with Microsoft Defender Antivirus) provides always-on real-time protection against malware. Keep it on. Turning protection off to make an installer run is a trade you should essentially never make on a device used for evaluation data.',
    ],
    analogy:
      'Updates are like building maintenance in a hotel: the management fixes a broken lock (security patch) or renumbers the conference rooms (a feature change). Guests — your apps — mostly benefit, but occasionally a guest arrives to find their usual room moved. Permissions are the hotel\'s key-card policy: housekeeping gets floor access, the barista does not. Least permission is simply not handing every visitor a master key.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: You set up a laptop for a week of AI tool testing. Two decisions arrive: a Windows update is waiting, and the first tool you install asks for microphone, location, and file access.',
        'Updates: install the pending update and restart before testing begins, so the platform is stable and secure for the whole test week — rather than mid-study.',
        'Permissions: ask what the tool\'s function needs. It transcribes interviews: microphone — yes. Location — no clear need: deny. Files — yes, it saves transcripts.',
        'Record: note the Windows version and the permissions you granted in your test log. If behavior changes later, you can tell a platform change from a tool defect.',
        'Conclusion: both decisions took minutes and protect both the data and the trustworthiness of your test results.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — check, don\'t change anything risky',
      steps: [
        'Open Start → Settings → Windows Update. Read the status line: up to date, updates available, or restart pending. Do not install anything during this exercise; just learn to read the state.',
        'Open Settings → Privacy & security. Select Microphone (or Location) and look at which apps are allowed access. Do not change anything yet — the skill is finding the list.',
        'Still in Privacy & security, open Windows Security and confirm real-time protection shows as on. This is a check, not a change.',
        'On your Samsung phone: open Settings → Security and privacy → Permissions (wording varies by Android version) and notice the same idea: per-capability lists of allowed apps. Same concept, different OS — exactly Lesson 1\'s point.',
      ],
    },
    mistakes: [
      'Leaving "restart pending" for weeks. The device sits between old and new states, and strange app behavior during that window is hard to interpret.',
      'Granting every permission an installer requests. Apply least permission: what does the function actually need?',
      'Disabling Windows Security real-time protection to make a download or installer work. That is security weakening; do not do it — question the installer instead.',
      'Assuming Store apps and desktop apps follow identical permission rules. Desktop apps can use broader system resources; check what an app can do before installing.',
      'Blaming the tool when the platform changed. Check whether an update landed before concluding a defect.',
    ],
    quickCheck: [
      {
        id: 'm2-l2-q1',
        prompt: 'Where do you manually check for and install Windows updates?',
        options: [
          'Settings → Privacy & security → Microphone.',
          'Control Panel → Programs and Features.',
          'File Explorer → This PC.',
          'Start → Settings → Windows Update → Check for updates.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. That page manages which apps may use the microphone; it has nothing to do with OS updates. Review this lesson\'s Plain explanation.',
          'Wrong. That lists installed desktop programs for uninstalling (Lesson 4), not Windows updates.',
          'Wrong. This PC shows drives and free space (Module 1), not update status.',
          'Correct. This is the documented path, followed by a restart if prompted.',
        ],
        reviewLessonId: 'm2-l2',
      },
      {
        id: 'm2-l2-q2',
        prompt: 'An AI transcription tool asks for microphone, location, and file access during setup. Which response follows least permission?',
        options: [
          'Allow microphone and files (needed to transcribe and save), deny location (no clear need).',
          'Allow everything, because denying anything breaks the app.',
          'Deny everything, then complain the app does nothing.',
          'Allow location only.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Each permission is matched to a genuine function; the unexplained one is refused. Review in Settings → Privacy & security.',
          'Wrong. Blanket approval grants access the function does not need — the opposite of least permission.',
          'Wrong. Blanket denial removes access the stated function genuinely requires; least permission means matching, not refusing by default.',
          'Wrong. Location alone supports none of the tool\'s stated function while withholding the two it needs.',
        ],
        reviewLessonId: 'm2-l2',
      },
      {
        id: 'm2-l2-q3',
        prompt: 'Why should a pending Windows restart matter to an evaluator?',
        options: [
          'It does not; updates never affect applications.',
          'The device sits between old and new behavior until the restart completes, so odd app behavior in that window is hard to interpret — finish the restart before testing.',
          'Restarting deletes your evaluation files.',
          'Pending restarts block the internet permanently.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Updates change the platform apps run on; that is why behavior changes after updates deserve investigation (Lesson 5).',
          'Correct. A partially applied update is a known source of confusing behavior; complete the restart, then test.',
          'Wrong. A normal restart does not delete personal files; it finishes installing updates.',
          'Wrong. A pending restart does not disable networking; this confuses update state with connectivity.',
        ],
        reviewLessonId: 'm2-l2',
      },
    ],
    keyTerms: [
      {
        term: 'Update',
        definition: 'A change package from the OS maker containing security fixes, bug fixes, and sometimes new features.',
      },
      {
        term: 'Security patch',
        definition: 'An update that closes a vulnerability malware could exploit.',
      },
      {
        term: 'Pending restart',
        definition: 'The state where an update is downloaded but only finishes installing during a restart.',
      },
      {
        term: 'App / program',
        definition: 'Software installed on the OS; on Windows, either a Microsoft Store app or a desktop app.',
      },
      {
        term: 'Permission (app permission)',
        definition: 'An OS-granted allowance for an app to use a sensitive capability such as microphone, camera, location, or files.',
      },
      {
        term: 'Least permission',
        definition: 'Granting an app only the access its function genuinely requires.',
      },
      {
        term: 'Windows Security / Microsoft Defender Antivirus',
        definition: 'The built-in always-on malware protection in Windows, including real-time protection.',
      },
    ],
    recallCards: [
      {
        id: 'M2L2-RC1',
        front: 'Where do you check for Windows updates?',
        back: 'Start → Settings → Windows Update → Check for updates; restart when prompted.',
      },
      {
        id: 'M2L2-RC2',
        front: 'Why do updates matter beyond security?',
        back: 'They change the platform tools run on, so behavior changes after an update are a real diagnostic clue.',
      },
      {
        id: 'M2L2-RC3',
        front: 'Where do you review which apps can use the microphone?',
        back: 'Settings → Privacy & security → Microphone (same page pattern for location, camera, files).',
      },
      {
        id: 'M2L2-RC4',
        front: 'What does "least permission" mean?',
        back: 'Grant an app only the access its function genuinely requires; deny the rest and review later.',
      },
      {
        id: 'M2L2-RC5',
        front: 'Why is a "restart pending" state risky during testing?',
        back: 'The device is between old and new behavior; odd app behavior in that window is unreliable evidence.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Install Windows Updates" — supports Settings → Windows Update → Check for updates, Download & install, and restart to apply',
        url: 'https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a',
      },
      {
        title:
          'Microsoft Support, "App permissions" — supports Settings → Privacy & security per-capability app permissions and that desktop apps may access broad system resources outside those toggles',
        url: 'https://support.microsoft.com/en-us/windows/apps/app-permissions',
      },
      {
        title:
          'Microsoft Support, "Stay protected with the Windows Security app" — supports built-in real-time protection via Microsoft Defender Antivirus',
        url: 'https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Windows Settings page names and menu layouts change between versions; verify the exact click-path on the device in front of you before writing it into a report.',
      'Freshness note: Android permission wording on Samsung phones varies by Android version; treat the phone step as a concept check, not a fixed path.',
    ],
    verifyItems: [
      'Confirm the Settings → Windows Update path and restart behavior on current Windows 11. (UI path can change.)',
      'Confirm the App permissions page still documents Settings → Privacy & security per-capability control and the desktop-app exception. (Support pages are reorganized occasionally.)',
      'Confirm Windows Security real-time protection is still on by default and documented as such.',
    ],
  },
  {
    id: 'm2-l3',
    number: 3,
    title: 'Processes, Settings, and Safe Troubleshooting',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator unstick a frozen AI tool and work through problems in an order that never makes things worse.',
    goal: 'By the end of this lesson you can view and safely end a misbehaving process, navigate Windows Settings, and apply a least-disruptive-first troubleshooting order.',
    why: 'Tools freeze, windows vanish, and laptops slow down in the middle of evaluation sessions. A beginner who guesses at fixes can turn a stuck app into lost data; an evaluator with a safe order — observe, restart the app, restart Windows, check updates, run a troubleshooter — solves most issues without risk and knows when to stop and ask for help.',
    explanation: [
      'A process is a running program, as managed by the OS (Lesson 1). One app can appear as several processes. Task Manager (press Ctrl + Shift + Esc) is Windows\' live view of processes: the Processes tab lists what is running with its CPU, Memory, Disk, and Network use. If an app freezes ("Not responding"), select it in Task Manager and choose End task. This is safe for the computer, but unsaved work inside that app is lost — End task is the emergency stop, not the polite exit. Do not end processes you do not recognize, especially ones with system-sounding names; look them up first.',
      'The Settings app is where Windows configuration lives: Start → Settings, then use the search box at the top ("Find a setting") rather than hunting through menus. Older desktop programs sometimes still live in Control Panel; both are official. When a support page gives you a Settings path, follow it exactly and read each screen before clicking.',
      'The safe troubleshooting ladder, from least to most disruptive — memorize this order:',
      'Step one — observe: read the exact error or symptom and note what you were doing. Close and reopen the app normally.',
      'Step two — end and restart the app via Task Manager if it is frozen.',
      'Step three — restart Windows. This clears RAM (Module 1), stops every process cleanly, and finishes pending updates (Lesson 2). "Restart," not "Shut down" then on, is the complete cycle on modern Windows.',
      'Step four — check Windows Update for pending updates or restarts, and check the app\'s own updates.',
      'Step five — run a built-in troubleshooter: Settings → System → Troubleshoot → Other troubleshooters, and pick the one matching your problem. These are official, automated, and reversible.',
      'Step six — search the exact error text in the maker\'s official documentation. Beyond this lie recovery options (restoring or reinstalling Windows) which can cause data loss — that is "stop and ask for help" territory for a beginner, not a next click.',
      'Two safety rules throughout: never run commands copied from random forums that you do not understand, and never disable security features to make a problem go away (Lesson 2).',
    ],
    analogy:
      'Troubleshooting is like fixing a jammed photocopier at the office. First look at what the display actually says (observe). Open and close the tray (restart the app). Turn the machine off and on (restart Windows). Check whether maintenance is scheduled (updates). Call the built-in self-test (troubleshooter). Only then call the technician — and you absolutely do not start by disassembling the machine with a screwdriver you found on a forum.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: During an evaluation session, your AI labeling tool freezes — the window shows "Not responding" and clicking does nothing. You have unsaved labels in another app, but the frozen app itself shows a "last saved 10 minutes ago" notice.',
        'Observe: the symptom is one frozen app, not a dead laptop. Other apps still respond.',
        'Open Task Manager (Ctrl + Shift + Esc), find the tool under Processes — it may appear as more than one entry — select it, and choose End task. Accept that the frozen app\'s last ten minutes are lost; your other apps are untouched.',
        'Reopen the tool and confirm it starts normally. Done — no restart, no reinstall, no forum commands.',
        'If it froze again immediately, climb one rung: restart Windows, then retest, then check for updates. Stop and ask for help before reaching recovery options.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — one deliberate, safe End task',
      steps: [
        'Open Notepad (Start → type Notepad → Enter). Type a word, and do not save — losing this word is the point and costs nothing.',
        'Press Ctrl + Shift + Esc to open Task Manager. On the Processes tab, find Notepad.',
        'Select Notepad and click End task. Notice: Notepad closes instantly and nothing else is affected. You have now done the "emergency stop" deliberately, in safety.',
        'Stay in Task Manager and sort by the Memory column. Which processes top the list right now? You are reading the OS\'s live allocation of RAM (Module 1, Lesson 2).',
        'Open Settings → System → Troubleshoot → Other troubleshooters and just look at the list — do not run one. Knowing where they live is the skill.',
      ],
    },
    mistakes: [
      'Ending processes you do not recognize. System processes keep Windows alive; ending them can crash the session. If unsure, look the name up first.',
      'Using End task as a routine way to close apps. It skips saving and cleanup; close apps normally when they respond.',
      'Jumping straight to reinstalling or "resetting" Windows. Recovery options can cause data loss; they are the far end of the ladder, after restart, updates, and troubleshooters.',
      'Running repair commands from random forum posts. Only follow steps you understand from official documentation.',
      'Choosing Shut down and assuming it equals Restart for clearing state. On modern Windows, Restart is the full clean cycle.',
    ],
    quickCheck: [
      {
        id: 'm2-l3-q1',
        prompt: 'An app window shows "Not responding." What is the safe way to force it closed?',
        options: [
          'Unplug the laptop from power immediately.',
          'Open Task Manager (Ctrl + Shift + Esc), select the app under Processes, and choose End task — accepting that its unsaved work is lost.',
          'Delete the app\'s folder from the drive.',
          'End every process in Task Manager whose name you do not recognize.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Cutting power risks corrupting files and is not a fix for a single frozen app.',
          'Correct. End task is the emergency stop: safe for the computer, lossy only for that app\'s unsaved work.',
          'Wrong. Deleting program folders is not uninstalling and can break the app and the system (Lesson 4 covers proper removal).',
          'Wrong. Unknown processes may be critical to Windows; ending them can crash the session. Look names up first.',
        ],
        reviewLessonId: 'm2-l3',
      },
      {
        id: 'm2-l3-q2',
        prompt: 'Which troubleshooting order follows least-disruptive-first?',
        options: [
          'Reinstall Windows → run a troubleshooter → restart the app.',
          'Run forum repair commands → restart the app → check updates.',
          'Restart the app → end it via Task Manager if frozen → restart Windows → check updates → run the matching built-in troubleshooter.',
          'Reset this PC → observe the symptom → restart the app.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Reinstalling Windows is a last-resort recovery option that risks data loss; it never comes first.',
          'Wrong. Forum commands you do not understand are a safety violation, not a step.',
          'Correct. Observe and restart the app, then escalate one rung at a time; troubleshooters are official and reversible.',
          'Wrong. "Reset this PC" is among the most disruptive options and observing the symptom must come before everything.',
        ],
        reviewLessonId: 'm2-l3',
      },
      {
        id: 'm2-l3-q3',
        prompt: 'What does Settings → System → Troubleshoot → Other troubleshooters give you?',
        options: [
          'A list of official, automated, reversible troubleshooters matched to common problem types.',
          'A way to permanently delete broken apps.',
          'A marketplace for paid repair tools.',
          'A log of everything you ever typed.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Built-in troubleshooters automatically find and fix common problems and are a safe mid-ladder step.',
          'Wrong. Uninstalling is done via Settings → Apps (Lesson 4); troubleshooters diagnose, they do not delete.',
          'Wrong. The troubleshooters are built into Windows and free; no purchases are involved.',
          'Wrong. Windows troubleshooters are diagnostic tools, not a keystroke log.',
        ],
        reviewLessonId: 'm2-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Process',
        definition: 'A running program as managed by the OS; one app may run as several processes.',
      },
      {
        term: 'Task Manager',
        definition: 'Windows\' live view of running processes and their CPU, memory, disk, and network use (Ctrl + Shift + Esc).',
      },
      {
        term: 'End task',
        definition: 'Task Manager\'s emergency stop for a process; safe for the computer but loses that app\'s unsaved work.',
      },
      {
        term: 'Not responding',
        definition: 'Windows\' label for an app that has stopped reacting to input.',
      },
      {
        term: 'Settings app',
        definition: 'The main Windows configuration hub; use its search box to find a setting.',
      },
      {
        term: 'Troubleshooter',
        definition: 'A built-in Windows tool that automatically finds and fixes common problems of a specific type.',
      },
      {
        term: 'Least-disruptive-first',
        definition: 'Trying the safest, most reversible fix before any heavier step.',
      },
    ],
    recallCards: [
      {
        id: 'M2L3-RC1',
        front: 'What is a process?',
        back: 'A running program as managed by the OS; one app can appear as several processes in Task Manager.',
      },
      {
        id: 'M2L3-RC2',
        front: 'How do you safely force-close a frozen app?',
        back: 'Task Manager (Ctrl + Shift + Esc) → Processes tab → select the app → End task; the app\'s unsaved work is lost.',
      },
      {
        id: 'M2L3-RC3',
        front: 'Why not end processes you do not recognize?',
        back: 'They may be critical system processes; ending them can crash Windows. Look the name up first.',
      },
      {
        id: 'M2L3-RC4',
        front: 'Recite the safe troubleshooting ladder.',
        back: 'Observe the symptom → restart the app → End task if frozen → restart Windows → check updates → run the matching built-in troubleshooter → official docs; stop before recovery options.',
      },
      {
        id: 'M2L3-RC5',
        front: 'Why Restart rather than Shut down when troubleshooting?',
        back: 'On modern Windows, Restart is the complete cycle that cleanly stops processes, clears RAM, and finishes pending updates.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Recovery options in Windows" — supports least-disruptive-first ordering, the Settings → System → Troubleshoot → Other troubleshooters path, and that recovery options can cause data loss and belong last',
        url: 'https://support.microsoft.com/en-us/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5',
      },
      {
        title:
          'Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports Task Manager as Windows\' live per-process and per-resource view',
        url: 'https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/',
      },
      {
        title:
          'Microsoft Support, "Install Windows Updates" — supports restart-to-apply behavior used in the ladder',
        url: 'https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Task Manager\'s layout and Settings menu names evolve between Windows versions; verify click-paths on the device in front of you. The ladder order and safety rules are stable.',
      'Freshness note (for the Recovery options page): the specific recovery tools offered change across Windows versions; the least-disruptive-first principle is the durable lesson.',
    ],
    verifyItems: [
      'Confirm Ctrl + Shift + Esc → Processes → End task wording on current Windows 11. (UI details can change.)',
      'Confirm the Recovery options page still presents troubleshooters as the least disruptive first option and warns about data loss.',
      'Confirm Settings → System → Troubleshoot → Other troubleshooters still exists on current Windows 11.',
    ],
  },
  {
    id: 'm2-l4',
    number: 4,
    title: 'Installing and Uninstalling Software Safely',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator add and remove tools without infecting a test device or leaving broken leftovers behind.',
    goal: 'By the end of this lesson you can choose a safe installation source, recognize a SmartScreen warning, install deliberately, and uninstall the correct way.',
    why: 'Evaluators install new tools constantly. Every install is a small trust decision, and every careless one — a fake download button, a bundled extra, a folder deleted instead of uninstalled — risks the device, the data, and the reliability of future test results.',
    explanation: [
      'There are two main installation routes on Windows. Route one: the Microsoft Store. Store apps are vetted before listing, install cleanly, update automatically, and are tied to your Microsoft account so they can follow you to another device. Route two: a desktop app installer (usually an .exe or .msi file) downloaded from the software maker\'s own official website. Desktop apps can use more of the system, which is exactly why their source matters more.',
      'Source safety rules: prefer the Microsoft Store when the tool exists there; otherwise navigate to the publisher\'s official site yourself rather than clicking a search ad or a third-party "download portal." Beware pages with several large Download buttons — on untrustworthy sites the biggest button often belongs to an ad, not the software. Never install a "codec," "helper," or "cracked" tool to make something work.',
      'Windows adds a second layer of protection called Microsoft Defender SmartScreen. It checks downloaded apps and installers against lists of reported malicious software and against files that are well known and frequently downloaded. If a download is known-bad, SmartScreen blocks it; if it is merely unknown or rarely downloaded, SmartScreen warns you to be cautious. Treat a SmartScreen warning as a stop sign, not a speed bump: verify you have the official source before proceeding, and when in doubt, delete the file.',
      'Install deliberately: read each installer screen, decline bundled extras and "recommended" add-ons, and notice the permissions or access the app requests (Lesson 2). After installation, open the app once to confirm it works before relying on it for a test.',
      'Uninstall the correct way: Start → Settings → Apps → Installed apps, find the app, choose More → Uninstall; many apps can also be uninstalled by right-clicking them in the Start menu, and some older desktop programs only appear under Control Panel → Programs → Programs and Features. Never "uninstall" by deleting the app\'s folder from the drive — that leaves registration entries and shared files behind and can break other software. If an app is merely misbehaving, try its Repair option (offered for many apps on the same Installed apps page) before removing it.',
    ],
    analogy:
      'Installing software is like hiring a contractor to work in your house. The Microsoft Store is the agency that vets contractors and handles their paperwork. A download from the maker\'s official site is hiring a known firm directly — fine, if you verified the phone number yourself. The giant flashing Download button on a random portal is a stranger\'s business card taped to your door. SmartScreen is the neighbor who intercepts a worker at the gate saying "nobody in the street has ever hired this crew — are you sure?" And deleting the program folder to remove an app is like changing the locks while the contractor\'s tools and spare keys are still inside.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation (labeled simulated): Your team adopts a practice tool called "PromptPad" for evaluation notes. You search its name and see: the Microsoft Store listing, the maker\'s official site, and three download portals with big green buttons.',
        'Source decision: the Store listing exists — that is the preferred route. If it did not, you would type the maker\'s official address yourself rather than trust the greenest button.',
        'You install from the Store. It updates automatically and will follow your account to a second device.',
        'Two months later the trial ends. Removal: Settings → Apps → Installed apps → PromptPad → More → Uninstall. Nothing is deleted by hand from any folder.',
        'Contrast: a colleague "removed" a tool by deleting its folder and now sees errors at startup — leftover registration entries pointing at missing files. Correct route would have been the same Installed apps page.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — inspect, don\'t uninstall anything you use',
      steps: [
        'Open Start → Settings → Apps → Installed apps. This is the master list of what is on the device.',
        'Pick any app you recognize and open its More (⋯) menu. Note which of these it offers: Modify, Repair, Uninstall. Do not click them — the skill is knowing where they live.',
        'Open the Microsoft Store, search for any free tool you already know, and find its listing page. Note the publisher name shown — checking who published an app is part of trusting it.',
        'Optional simulation: write down the full path you would take to uninstall an app you installed last year and no longer need. Compare with the Plain explanation.',
      ],
    },
    mistakes: [
      'Clicking the biggest Download button on an unfamiliar page. On download portals the prominent button is often an ad; navigate to the official source yourself.',
      'Clicking past a SmartScreen warning without verifying the source. Unknown-reputation downloads deserve doubt, not determination.',
      'Deleting the program folder to remove an app. That leaves leftovers and can break things; use Installed apps or Control Panel.',
      'Skipping the installer screens. Bundled extras are declined during install, not found afterward.',
      'Reinstalling as a first response to a glitch. Try the app\'s Repair option first; it fixes many problems without removal.',
    ],
    quickCheck: [
      {
        id: 'm2-l4-q1',
        prompt: 'What is the safest first-choice source for installing an app on Windows?',
        options: [
          'A download portal with the largest Download button.',
          'The Microsoft Store, or — if the app is not there — the software maker\'s official website navigated to directly.',
          'A link in an unsolicited email, if it mentions the app\'s name.',
          'Any site offering a "cracked" free version of a paid tool.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Portal buttons are frequently ads or repackaged installers; prominence is not trustworthiness.',
          'Correct. The Store vets and auto-updates apps; the official site is the acceptable second route when reached directly.',
          'Wrong. Unsolicited email links are a classic malware delivery method regardless of what name they mention.',
          'Wrong. Cracked software is a leading malware source and also a license violation; never install it, especially on a device holding evaluation data.',
        ],
        reviewLessonId: 'm2-l4',
      },
      {
        id: 'm2-l4-q2',
        prompt: 'SmartScreen warns that a downloaded installer is not commonly downloaded. What does the warning mean?',
        options: [
          'The file is definitely safe, because only known-bad files are blocked.',
          'Windows is broken and must be reinstalled.',
          'The file is a ZIP archive.',
          'The file has no established reputation — it is not known-good — so stop, verify the source is official, and delete the file when in doubt.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. The warning is the opposite of an all-clear: the file lacks a good reputation, which is why caution is advised.',
          'Wrong. A SmartScreen warning is a reputation check on one download, not a sign of system damage.',
          'Wrong. Archive format is unrelated to reputation checks.',
          'Correct. SmartScreen blocks known-bad files and warns on unknown ones; the warning asks you to verify before trusting.',
        ],
        reviewLessonId: 'm2-l4',
      },
      {
        id: 'm2-l4-q3',
        prompt: 'What is the correct way to remove an app you no longer need?',
        options: [
          'Delete its folder from the drive and empty the Recycle Bin.',
          'Drag its desktop shortcut to the Recycle Bin.',
          'Settings → Apps → Installed apps → select the app → More → Uninstall (with Control Panel → Programs and Features as the fallback for some older desktop programs).',
          'Rename the folder so Windows forgets it.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Deleting the folder leaves registration entries and shared files behind and can break other software.',
          'Wrong. A shortcut is only a pointer; deleting it removes nothing but the icon.',
          'Correct. This is the documented removal route; misbehaving apps can also be Repaired from the same page first.',
          'Wrong. Renaming hides the folder from you, not from Windows, and breaks the app messily.',
        ],
        reviewLessonId: 'm2-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Installer',
        definition: 'A downloaded program (often .exe or .msi) whose job is to install another app onto the device.',
      },
      {
        term: 'Microsoft Store app',
        definition: 'An app vetted and delivered through the Microsoft Store, with automatic updates and clean install/remove.',
      },
      {
        term: 'Desktop app',
        definition: 'A program installed from a downloaded installer, able to use broader system resources than Store apps.',
      },
      {
        term: 'SmartScreen (Microsoft Defender SmartScreen)',
        definition: 'Windows protection that checks downloads and sites against known-bad lists and reputation, blocking or warning.',
      },
      {
        term: 'Bundled extra',
        definition: 'Additional software offered inside an installer that you did not ask for; decline it.',
      },
      {
        term: 'Uninstall',
        definition: 'Properly removing an app via Windows so its registrations and shared files are cleaned up.',
      },
      {
        term: 'Repair',
        definition: 'A fix option offered for many installed apps that corrects problems without removing the app.',
      },
    ],
    recallCards: [
      {
        id: 'M2L4-RC1',
        front: 'What are the two safe installation routes on Windows, in order of preference?',
        back: 'The Microsoft Store first; otherwise the software maker\'s official website, navigated to directly.',
      },
      {
        id: 'M2L4-RC2',
        front: 'What does a SmartScreen "not commonly downloaded" warning mean?',
        back: 'The file has no established good reputation; stop, verify the source, and delete it when in doubt.',
      },
      {
        id: 'M2L4-RC3',
        front: 'What is the correct uninstall path in Settings?',
        back: 'Settings → Apps → Installed apps → select app → More → Uninstall (Control Panel → Programs and Features for some older desktop programs).',
      },
      {
        id: 'M2L4-RC4',
        front: 'Why is deleting a program\'s folder not uninstalling?',
        back: 'It leaves registration entries and shared files behind and can break other software; only the proper uninstaller cleans up.',
      },
      {
        id: 'M2L4-RC5',
        front: 'What should you try before uninstalling a misbehaving app?',
        back: 'Its Repair option on the Installed apps page — it fixes many problems without removal.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Get trusted apps and games from Microsoft Store" — supports Store apps being vetted, updating automatically, and following your account across devices',
        url: 'https://support.microsoft.com/en-us/accounts-billing/get-trusted-apps-and-games-from-microsoft-store',
      },
      {
        title:
          'Microsoft Support, "Uninstall or remove apps and programs in Windows" — supports Settings → Apps → Installed apps → More → Uninstall, Start-menu uninstall, Control Panel fallback, and trying Repair first',
        url: 'https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98',
      },
      {
        title:
          'Microsoft Learn, "Microsoft Defender SmartScreen overview" — supports reputation checks on downloaded files, blocking known-bad, and warning on unknown/uncommon downloads',
        url: 'https://learn.microsoft.com/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Store layout, Settings page names, and SmartScreen wording evolve between Windows versions; verify exact click-paths on the device in front of you. Source-safety rules do not change.',
      'Freshness note: whether a specific app offers Repair, Modify, or only Uninstall varies by app; the Installed apps page is the stable starting point.',
    ],
    verifyItems: [
      'Confirm Settings → Apps → Installed apps → More → Uninstall is current on Windows 11. (UI path can change.)',
      'Confirm the SmartScreen overview page still describes known-bad blocking and unknown-reputation warnings.',
      'Confirm the Microsoft Store support page still documents automatic updates and cross-device installs.',
    ],
  },
  {
    id: 'm2-l5',
    number: 5,
    title: 'Case Study: An AI Tool Will Not Open After an Update',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the single most common software incident in evaluation work — "it worked before the update" — using evidence instead of panic.',
    goal: 'By the end of this lesson you can diagnose a tool that stopped opening after an update: gather evidence, rule out the incomplete update, use safe repair steps, and write a short factual incident note.',
    why: 'Updates occasionally break apps, and evaluators are judged on whether their report helps. "It is broken, please fix" helps nobody; "worked on 15 Oct, fails since the 20 Oct update, error text quoted, repair attempted, result attached" gets the problem routed and solved. This lesson combines Lessons 2, 3, and 4 into one routine.',
    explanation: [
      'Note: All names, update numbers, error texts, and tools in this lesson are a clearly labeled simulation created for practice. They are not real products or real updates.',
      'The failure pattern: a tool worked yesterday; Windows updated overnight; today the tool flashes a window and closes, or shows an error, at launch. There are three broad suspects, and evidence separates them:',
      'Suspect one — the update is incomplete. A pending restart or a half-applied update (Lesson 2) leaves the platform mid-change. Evidence: Windows Update shows "restart pending" or an update still downloading. Fix direction: finish the restart, then retest. This is the most common cause and the cheapest to rule out.',
      'Suspect two — the app is damaged or mismatched. Evidence: the update is fully applied, other apps open fine, but this one still fails; the Installed apps page offers Repair (Lesson 4). Fix direction: run Repair, retest; only if Repair fails, uninstall and reinstall cleanly from the official source.',
      'Suspect three — the update genuinely conflicts with the app. Evidence: the app worked immediately before the update, fails immediately after it is fully applied, and the maker\'s official support pages or update notes mention the issue. Fix direction: follow the vendor\'s official guidance; on a managed work device, report to IT rather than attempting advanced recovery yourself, because recovery options can cause data loss (Lesson 3).',
      'The routine, in order: (1) read and copy the exact error text or symptom; (2) check Windows Update — is anything pending or half-installed? complete it and retest; (3) check Task Manager — does the process appear and die, or never appear? evidence for the note; (4) try Repair from Installed apps; (5) check the maker\'s official documentation for the exact error text; (6) write the incident note with evidence before attempting anything heavier.',
      'Things that are never steps: downloading "fixer" tools from portals (Lesson 4), disabling Windows Security or SmartScreen (Lesson 2), deleting the app\'s folder (Lesson 4), or resetting Windows as an early response (Lesson 3).',
    ],
    analogy:
      'A delivery company\'s van stops starting the morning after the depot\'s electrical system was upgraded. A good dispatcher checks the obvious first: did the upgrade actually finish (is a contractor still mid-wiring?), does the van work from a different depot, does the van maker\'s bulletin mention the new system? Nobody\'s first move is to scrap the van or rewire the building. Finish the upgrade, check the maker\'s bulletin, then escalate with the worksheet filled in.',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "EvalKit 3.1 (simulated practice tool) opened fine on 14 October. Windows installed cumulative update KB-SIM-2026-10 (simulated) overnight. Now EvalKit\'s window flashes and closes. Colleague wants to download \'EvalKitFixer.exe\' from a download portal."',
        'Read the symptom: window flashes then closes; no error dialog. Timing: immediately after a system update.',
        'Check the update state: Windows Update shows "Restart required to finish installing updates" (simulated). Suspect one is live: the platform is mid-change.',
        'Act: restart Windows, then retest. EvalKit still fails — suspect one is now ruled out, and that is progress worth writing down.',
        'Evidence gathering: Task Manager shows EvalKit.exe appearing for about two seconds, then vanishing. Settings → Apps → Installed apps → EvalKit offers Repair; run it, retest — the tool opens. Diagnosis: app files damaged during the interrupted update; Repair restored them.',
        'Incident note: "EvalKit 3.1 failed to launch after KB-SIM-2026-10 (simulated). Evidence: restart pending found and completed — no change; process appeared ~2 s in Task Manager then exited; Repair via Installed apps resolved it. Verified by relaunch and one test transcription. The portal \'fixer\' was not downloaded — unverified tools are not a fix path."',
        'Notice what did not happen: no portal downloads, no security features disabled, no Windows reset.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated diagnostic walkthrough, about 5 minutes',
      steps: [
        'Read the Worked example ticket again and hide the analysis below it.',
        'On paper, write your own six-step routine: what you check first, second, third — before comparing with the explanation.',
        'Simulated decision point: your check reveals "Restart pending." Write the one-line action and why it comes first.',
        'Simulated decision point: after restart it still fails. Write your next two evidence steps (Task Manager behavior; Repair availability).',
        'Draft the final incident note in three sentences: symptom with timing, evidence tried, resolution. Compare with the Worked example note.',
      ],
    },
    mistakes: [
      'Downloading "fixer" or "repair" tools from portals. Unverified executables are a malware path; the fix for a broken app is its own Repair, its official source, or its vendor\'s guidance.',
      'Skipping the pending-restart check. An incomplete update is the most common cause and the cheapest to rule out.',
      'Reinstalling before Repairing. Repair fixes many update-related breakages without losing settings.',
      'Turning off SmartScreen or antivirus "temporarily" to make a tool run. That weakens the device; question the tool instead.',
      'Writing "the update broke it" with no evidence. Timing alone is not proof; the note needs what was checked and what happened.',
    ],
    quickCheck: [
      {
        id: 'm2-l5-q1',
        prompt: 'A tool worked yesterday; Windows updated overnight; today the tool will not open, and Windows Update shows "restart pending." What is the best first step?',
        options: [
          'Reinstall Windows immediately to start clean.',
          'Complete the pending restart and retest the tool.',
          'Delete the tool\'s folder and download it again from a portal.',
          'Turn off real-time protection in case it is blocking the tool.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Reinstalling Windows is a data-loss-risk recovery option and the last rung of the ladder, never the first. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
          'Correct. A pending restart means the platform is mid-change; finish it before diagnosing anything deeper.',
          'Wrong. Deleting folders is not uninstalling, and portals are untrusted sources. Review Lesson 4 — Installing and Uninstalling Software Safely.',
          'Wrong. Disabling protection is security weakening and no update symptom justifies it. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        ],
        reviewLessonId: 'm2-l5',
        reviewLessonIdsByOption: [['m2-l3'], [], ['m2-l4'], ['m2-l2']],
      },
      {
        id: 'm2-l5-q2',
        prompt: 'The restart is complete and the tool still fails to open. Installed apps offers a Repair button, and a colleague emails you a "fixer" program. What do you do?',
        options: [
          'Run the emailed fixer, since a colleague sent it.',
          'End every unfamiliar process in Task Manager, then run the fixer.',
          'Run the tool\'s own Repair from Settings → Apps → Installed apps, then retest.',
          'Turn off SmartScreen so the fixer downloads without warnings.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. An executable received by email is unverified regardless of sender; attachments and forwarded "fixers" are a classic malware route. Review Lesson 4 — Installing and Uninstalling Software Safely.',
          'Wrong. Ending unknown processes can crash Windows, and the fixer remains unverified. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting and Lesson 4 — Installing and Uninstalling Software Safely.',
          'Correct. Repair is the official, reversible step that fixes most update-related app damage without losing settings.',
          'Wrong. SmartScreen warnings exist precisely for unverified downloads like this; disabling it removes the warning, not the risk. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        ],
        reviewLessonId: 'm2-l5',
        reviewLessonIdsByOption: [['m2-l4'], ['m2-l3', 'm2-l4'], [], ['m2-l4']],
      },
      {
        id: 'm2-l5-q3',
        prompt: 'Which incident note is written correctly?',
        options: [
          '"The tool is badly made and the vendor should fix their product."',
          '"The update broke the tool; nothing can be done."',
          '"Windows must be reset; I will do that first thing tomorrow."',
          '"EvalKit 3.1 (simulated) fails to launch since KB-SIM-2026-10 (simulated). Pending restart found and completed — no change. Process appears ~2 s then exits (Task Manager). Repair via Installed apps resolved it; relaunch and one test transcription verified. No third-party tools used."',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Blame with no evidence, no timing, and no steps tried is an opinion, not an incident note. Review Lesson 5 — Case Study: An AI Tool Will Not Open After an Update, Worked example.',
          'Wrong. Timing alone is not proof, and "nothing can be done" skips every available safe step. Review Lesson 5 — Case Study: An AI Tool Will Not Open After an Update, diagnostic routine.',
          'Wrong. Reset is a data-loss-risk last resort and this note shows zero evidence gathered. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting and Lesson 5 — Case Study: An AI Tool Will Not Open After an Update.',
          'Correct. Symptom with timing, evidence in the order tried, resolution, and verification — the complete shape.',
        ],
        reviewLessonId: 'm2-l5',
        reviewLessonIdsByOption: [['m2-l5'], ['m2-l5'], ['m2-l3', 'm2-l5'], []],
      },
    ],
    keyTerms: [
      {
        term: 'Incident note',
        definition: 'A short factual record of a failure: symptom with timing, evidence gathered, steps tried, resolution, and verification.',
      },
      {
        term: 'Pending restart',
        definition: 'An update downloaded but not yet finished until restart; the first suspect in any post-update failure.',
      },
      {
        term: 'Regression after update',
        definition: 'A tool that worked before a platform change and fails after it.',
      },
      {
        term: 'Repair (app repair)',
        definition: 'The Installed apps option that fixes a damaged app without removing it.',
      },
      {
        term: 'Rule out',
        definition: 'Eliminating a suspect with a cheap, safe check before testing the next one.',
      },
      {
        term: 'Vendor guidance',
        definition: 'The software maker\'s official documentation or support bulletin for a known issue.',
      },
    ],
    recallCards: [
      {
        id: 'M2L5-RC1',
        front: 'A tool breaks right after a Windows update. What are the three suspects, in check order?',
        back: 'Incomplete update (finish restart and retest) → damaged app (Repair, then clean reinstall from official source) → genuine update conflict (vendor guidance or IT).',
      },
      {
        id: 'M2L5-RC2',
        front: 'Why is "restart pending" always checked first?',
        back: 'It is the most common cause of post-update weirdness and the cheapest to rule out; the platform is mid-change until it completes.',
      },
      {
        id: 'M2L5-RC3',
        front: 'Which responses are never steps in this routine?',
        back: 'Portal "fixer" downloads, disabling security features, deleting the app folder, and resetting Windows early.',
      },
      {
        id: 'M2L5-RC4',
        front: 'What belongs in an incident note?',
        back: 'Symptom with timing, evidence gathered in the order tried, resolution, and verification that the tool now works.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Recovery options in Windows" — supports least-disruptive-first ordering, uninstalling a recent update as a later option, and data-loss warnings for recovery options',
        url: 'https://support.microsoft.com/en-us/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5',
      },
      {
        title:
          'Microsoft Support, "Install Windows Updates" — supports restart-to-finish-installing behavior behind the pending-restart check',
        url: 'https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a',
      },
      {
        title:
          'Microsoft Support, "Uninstall or remove apps and programs in Windows" — supports trying Repair first for a program that is not running correctly',
        url: 'https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Update and recovery interfaces change between Windows versions; the check order (finish update → repair → vendor guidance) is the durable lesson. All scenario names and update numbers in this lesson are simulated.',
    ],
    verifyItems: [
      'Confirm all tool names, update numbers, and error behaviors in this lesson remain clearly labeled as simulated.',
      'Confirm the Repair-first advice on the uninstall support page is still present.',
      'Confirm the Recovery options page still warns about data loss and orders troubleshooters first.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm2-capstone',
  title: 'Capstone: Set Up and Recover an Evaluation Laptop',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. A fresh Windows laptop arrives for a month of AI tool testing (full scenario below).',
    'Your assignment: complete the five tasks below to set the laptop up safely and handle its first incident. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all products, tools, updates, and error texts below are invented for this exercise and are not real',
    title: 'Laptop "EvalStation-2" and tool "EvalNotes" (both simulated)',
    facts: [
      { label: 'Device (simulated)', value: 'EvalStation-2, a new Windows 11 laptop for AI tool testing' },
      {
        label: 'Windows Update status (simulated)',
        value: 'Two updates downloaded; status shows "Restart required to finish installing updates"',
      },
      {
        label: 'Tool to install (simulated)',
        value: 'EvalNotes, a transcription-and-scoring tool; listed in the Microsoft Store and also offered by three download portals',
      },
      {
        label: 'Permissions requested at first launch (simulated)',
        value: 'Microphone (records interviews), Files (saves transcripts), Location (no stated reason)',
      },
      {
        label: 'Preinstalled trial to remove (simulated)',
        value: 'NoteSume Trial, an expired trial app the team will not use',
      },
      {
        label: 'Day-3 incident (simulated)',
        value: 'After overnight update KB-SIM-11 (simulated), EvalNotes flashes a window and closes; Task Manager shows its process for ~2 seconds; Installed apps offers Repair',
      },
    ],
  },
  questions: [
    {
      id: 'm2-capstone-t1',
      prompt: 'Task 1 (20%) — First action. The laptop shows "Restart required to finish installing updates." What do you do before installing anything?',
      options: [
        'Ignore it and install EvalNotes first, so testing can start sooner.',
        'Complete the restart so updates finish installing, then verify Windows Update reports up to date.',
        'Turn off Windows Update so it never interrupts testing.',
        'Reset the laptop to factory state to get a clean start.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Installing onto a mid-update platform invites confusing post-update failures; test results from a half-updated OS are unreliable evidence. Review Lesson 2 — Windows Updates, Apps, and Permissions on pending restarts.',
        'Correct. A stable, fully updated platform first; everything else after. This is the pending-restart rule applied at setup time.',
        'Wrong. Disabling updates removes security fixes — security weakening is never the trade for convenience. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. Factory reset is a data-loss-risk recovery option for broken systems, not a setup step for a new one. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
      ],
      reviewLessonId: 'm2-l2',
      reviewLessonIdsByOption: [['m2-l2'], [], ['m2-l2'], ['m2-l3']],
    },
    {
      id: 'm2-capstone-t2',
      prompt: 'Task 2 (20%) — Install EvalNotes. Which source do you use?',
      options: [
        'The download portal whose green Download button is largest.',
        'A copy of the installer a stranger uploaded to a file-sharing page.',
        'The Microsoft Store listing, since EvalNotes is listed there.',
        'Any portal, as long as the download starts quickly.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Button size is advertising, not trust; portal installers may be repackaged with extras. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. Re-uploaded installers are unverifiable and a classic malware path. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Correct. The Store is the preferred route: vetted listing, automatic updates, clean removal later.',
        'Wrong. Speed says nothing about integrity; source verification comes first. Review Lesson 4 — Installing and Uninstalling Software Safely.',
      ],
      reviewLessonId: 'm2-l4',
      reviewLessonIdsByOption: [['m2-l4'], ['m2-l4'], [], ['m2-l4']],
    },
    {
      id: 'm2-capstone-t3',
      prompt: 'Task 3 (20%) — Permissions. EvalNotes requests Microphone, Files, and Location. What do you grant?',
      options: [
        'Microphone and Files, matching its stated functions; deny Location, which has no stated need.',
        'All three — denying anything might break it.',
        'Location only, to test whether it notices.',
        'None — a tool that wants any permission is unsafe.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Each grant matches a stated function; the unexplained one is refused, and the choices remain reviewable in Settings → Privacy & security.',
        'Wrong. Blanket approval hands over access with no functional justification — the opposite of least permission. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. This grants the one unjustified permission while withholding the two the function needs; the tool cannot transcribe. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. Requesting permissions is normal; the skill is matching them to functions, not refusing categorically. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
      ],
      reviewLessonId: 'm2-l2',
      reviewLessonIdsByOption: [[], ['m2-l2'], ['m2-l2'], ['m2-l2']],
    },
    {
      id: 'm2-capstone-t4',
      prompt: 'Task 4 (20%) — Remove NoteSume Trial. What is the correct removal?',
      options: [
        'Delete its desktop shortcut and its folder under Program Files.',
        'Settings → Apps → Installed apps → NoteSume Trial → More → Uninstall, then confirm it no longer appears in the list.',
        'Rename its folder to "old" so Windows ignores it.',
        'End its processes in Task Manager and consider it removed.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Deleting folders and shortcuts leaves registrations and shared files behind and can break other software. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Correct. The documented uninstall route, plus a verification glance at the list afterward.',
        'Wrong. Renaming hides the folder from you, not from Windows, and leaves a broken half-install. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. Ending a process stops it for now; it removes nothing and the trial will be back at next launch. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting on what End task does, and Lesson 4 on proper uninstall.',
      ],
      reviewLessonId: 'm2-l4',
      reviewLessonIdsByOption: [['m2-l4'], [], ['m2-l4'], ['m2-l3', 'm2-l4']],
    },
    {
      id: 'm2-capstone-t5',
      prompt: 'Task 5 (20%) — Day-3 incident. EvalNotes fails to launch right after KB-SIM-11 (simulated). Which response is correct, start to finish?',
      options: [
        'Download "EvalNotes Fixer" from a portal, disable SmartScreen if it complains, run it, done.',
        'Reset Windows to remove the bad update, then reinstall everything.',
        'Conclude EvalNotes is defective and switch tools for the rest of the month.',
        'Check Windows Update for a pending restart and complete it; retest; if it still fails, run Repair from Installed apps; retest; record symptom, evidence, and resolution in an incident note.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. An unverified "fixer" plus disabling SmartScreen is two safety violations stacked: untrusted software and weakened protection. Review Lesson 2 — Windows Updates, Apps, and Permissions and Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. Reset is a data-loss-risk last resort; the cheap checks (finish update, Repair) come first. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting and Lesson 5 — Case Study.',
        'Wrong. A conclusion with no evidence skips every available safe step; timing alone is not proof. Review Lesson 5 — Case Study.',
        'Correct. The full routine: rule out the incomplete update, use the official Repair, verify by retest, and document with evidence.',
      ],
      reviewLessonId: 'm2-l5',
      reviewLessonIdsByOption: [['m2-l2', 'm2-l4'], ['m2-l3', 'm2-l5'], ['m2-l5'], []],
    },
  ],
}
export const exam: Assessment = {
  id: 'm2-exam',
  title: 'Operating Systems and Software Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm2-exam-e1',
      prompt: 'Which statement best describes the relationship between apps and the operating system?',
      options: [
        'Apps control the hardware directly and the OS displays their windows.',
        'Apps ask the OS for resources — memory, files, devices — and the OS organizes and grants access.',
        'The OS only runs when no apps are open.',
        'Apps and the OS are two names for the same layer.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Direct hardware access by apps is exactly what the OS prevents; requests go through the OS. Review Lesson 1 — What an Operating System Does.',
        'Correct. The OS manages hardware and allocates resources among all apps.',
        'Wrong. The OS runs from power-on to power-off, underneath everything. Review Lesson 1 — What an Operating System Does.',
        'Wrong. They are distinct layers; confusing them makes incident reports unactionable. Review Lesson 1 — What an Operating System Does.',
      ],
      reviewLessonId: 'm2-l1',
      reviewLessonIdsByOption: [['m2-l1'], [], ['m2-l1'], ['m2-l1']],
    },
    {
      id: 'm2-exam-e2',
      prompt: 'Which pairing of historical milestone and significance is correct?',
      options: [
        'Windows 1.0 (1985) — a complete standalone operating system with no MS-DOS.',
        'OS/360 (1964) — the first smartphone operating system.',
        'Windows 95 (1995) — the version that merged Windows and MS-DOS into one integrated product.',
        'Unix — introduced the idea that files should have no organization.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Windows 1.0 ran as a graphical interface on top of MS-DOS; integration came a decade later. Review Lesson 1 — What an Operating System Does, history section.',
        'Wrong. OS/360 standardized one OS across IBM\'s 1964 mainframes; smartphones were decades away. Review Lesson 1 — What an Operating System Does, history section.',
        'Correct. Windows 95 fully integrated the Windows interface and the MS-DOS foundation.',
        'Wrong. Unix spread hierarchical file organization, the opposite. Review Lesson 1 — What an Operating System Does, history section.',
      ],
      reviewLessonId: 'm2-l1',
      reviewLessonIdsByOption: [['m2-l1'], ['m2-l1'], [], ['m2-l1']],
    },
    {
      id: 'm2-exam-e3',
      prompt: 'Windows Update shows "Restart required to finish installing updates" in the middle of a test week. What is the best action?',
      options: [
        'Postpone it indefinitely so results stay consistent.',
        'Restart at the next planned break and note the update in the test log, since the platform will change when the restart completes.',
        'Uninstall the updates so the platform never changes.',
        'Shut down instead of restarting — same effect, less waiting.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Indefinite postponement leaves security holes and a mid-change platform; plan the restart instead. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Correct. Finish the update deliberately, record the platform change so later behavior can be traced.',
        'Wrong. Removing security updates to freeze behavior weakens the device; manage timing instead. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. On modern Windows, Restart — not Shut down — is the complete cycle that finishes pending updates. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
      ],
      reviewLessonId: 'm2-l2',
      reviewLessonIdsByOption: [['m2-l2'], [], ['m2-l2'], ['m2-l3']],
    },
    {
      id: 'm2-exam-e4',
      prompt: 'Where do you review which apps may use the microphone, and what rule guides changes there?',
      options: [
        'Control Panel → Programs and Features; remove any app that uses the microphone.',
        'Task Manager → Processes; end any app using the microphone.',
        'File Explorer → This PC; delete recordings.',
        'Settings → Privacy & security → Microphone; grant only what each app\'s function requires (least permission).',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Programs and Features uninstalls software; it does not manage per-capability permissions. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. Ending a process is an emergency stop, not permission management. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Wrong. This PC manages files and drives, not app permissions. Review Lesson 2 — Windows Updates, Apps, and Permissions.',
        'Correct. The documented per-capability permission page, governed by least permission.',
      ],
      reviewLessonId: 'm2-l2',
      reviewLessonIdsByOption: [['m2-l2'], ['m2-l2'], ['m2-l2'], []],
    },
    {
      id: 'm2-exam-e5',
      prompt: 'A frozen app must be closed with End task. Which statement is accurate?',
      options: [
        'End task is unsafe for the laptop and should never be used.',
        'End task is safe for the computer but discards the frozen app\'s unsaved work; processes you do not recognize should be left alone until identified.',
        'End task saves the app\'s work automatically before closing it.',
        'End task uninstalls the app cleanly.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. End task is the standard emergency stop and is safe for the computer. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Correct. Both halves matter: the safety, the cost (unsaved work), and the caution about unknown system processes.',
        'Wrong. End task skips saving entirely — that is precisely its cost. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Wrong. End task stops a running process; uninstalling is a separate, proper procedure. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting and Lesson 4 — Installing and Uninstalling Software Safely.',
      ],
      reviewLessonId: 'm2-l3',
      reviewLessonIdsByOption: [['m2-l3'], [], ['m2-l3'], ['m2-l3', 'm2-l4']],
    },
    {
      id: 'm2-exam-e6',
      prompt: 'Put the troubleshooting ladder in the correct order.',
      options: [
        'Observe the symptom → restart the app → End task if frozen → restart Windows → check updates → run the matching built-in troubleshooter → consult official docs.',
        'Reset this PC → restart the app → observe the symptom.',
        'Run forum repair scripts → restart Windows → observe the symptom.',
        'Reinstall Windows → run a troubleshooter → restart the app.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Least disruptive first, escalating one rung at a time, with recovery options kept off the ladder.',
        'Wrong. Reset this PC is a data-loss-risk last resort and can never open the sequence. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Wrong. Unvetted forum commands are a safety violation, and observing the symptom comes before any fix. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
        'Wrong. Reinstallation is at the far end of the recovery options, not the front. Review Lesson 3 — Processes, Settings, and Safe Troubleshooting.',
      ],
      reviewLessonId: 'm2-l3',
      reviewLessonIdsByOption: [[], ['m2-l3'], ['m2-l3'], ['m2-l3']],
    },
    {
      id: 'm2-exam-e7',
      prompt: 'Rank the installation sources for a new tool, safest first.',
      options: [
        'Download portal with big buttons → email attachment → Microsoft Store.',
        'Any source is equal if the antivirus is on.',
        'Microsoft Store → the maker\'s official website navigated to directly; portals, email attachments, and "cracked" copies are not acceptable sources.',
        'Email attachment → Microsoft Store → official site.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. This inverts the ranking; portals and attachments are the risky end. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. Antivirus reduces risk but does not make an untrusted source trustworthy; source choice is a separate decision. Review Lesson 2 — Windows Updates, Apps, and Permissions and Lesson 4 — Installing and Uninstalling Software Safely.',
        'Correct. Store first, official site second, everything else refused — SmartScreen warnings get respected, not bypassed.',
        'Wrong. Email attachments are never the first choice for software. Review Lesson 4 — Installing and Uninstalling Software Safely.',
      ],
      reviewLessonId: 'm2-l4',
      reviewLessonIdsByOption: [['m2-l4'], ['m2-l2', 'm2-l4'], [], ['m2-l4']],
    },
    {
      id: 'm2-exam-e8',
      prompt: 'Why is deleting an app\'s folder NOT a valid way to uninstall it?',
      options: [
        'It is valid; uninstall pages are only a shortcut to the same result.',
        'It leaves registration entries and shared files behind, which can cause errors and break other software; the proper route is Settings → Apps → Installed apps (or Control Panel for some older programs).',
        'It is valid only on laptops.',
        'Because the Recycle Bin restores the app automatically.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The uninstaller cleans registrations and shared files; folder deletion does none of that. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Correct. Leftovers are the problem, and the documented uninstall routes are the fix.',
        'Wrong. Device type is irrelevant; the leftover problem exists on every Windows device. Review Lesson 4 — Installing and Uninstalling Software Safely.',
        'Wrong. The Recycle Bin restores files you deleted; it does not uninstall software. Review Lesson 4 — Installing and Uninstalling Software Safely.',
      ],
      reviewLessonId: 'm2-l4',
      reviewLessonIdsByOption: [['m2-l4'], [], ['m2-l4'], ['m2-l4']],
    },
    {
      id: 'm2-exam-e9',
      prompt: 'A tool fails to open immediately after a Windows update. What is the FIRST suspect to rule out, and how?',
      options: [
        'A damaged app — reinstall it immediately from a portal.',
        'A genuine update conflict — contact the vendor before touching anything.',
        'An incomplete update — check Windows Update for a pending restart, complete it, and retest.',
        'Hardware failure — replace the laptop.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Reinstalling skips the cheapest, most common cause, and portals are not acceptable sources. Review Lesson 4 — Installing and Uninstalling Software Safely and Lesson 5 — Case Study.',
        'Wrong. Vendor contact comes after the cheap platform checks and Repair have been tried and recorded. Review Lesson 5 — Case Study.',
        'Correct. A mid-change platform is the most common post-update cause and costs one restart to rule out.',
        'Wrong. Nothing in a post-update app failure points to hardware; diagnosis follows evidence. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm2-l5',
      reviewLessonIdsByOption: [['m2-l4', 'm2-l5'], ['m2-l5'], [], ['m2-l5']],
    },
    {
      id: 'm2-exam-e10',
      prompt: 'Which elements must a software incident note contain?',
      options: [
        'Only the words "it is broken" so it stays short.',
        'A screenshot of the desktop wallpaper and nothing else.',
        'Blame assigned to the most likely person.',
        'Symptom with timing, the evidence gathered in the order it was tried, the resolution, and verification that the fix worked.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. No evidence means no one can route or reproduce the problem. Review Lesson 5 — Case Study.',
        'Wrong. Irrelevant artifacts are not evidence of the failure. Review Lesson 5 — Case Study.',
        'Wrong. Incident notes document evidence, not blame. Review Lesson 5 — Case Study.',
        'Correct. That shape is what lets support act without a second interview.',
      ],
      reviewLessonId: 'm2-l5',
      reviewLessonIdsByOption: [['m2-l5'], ['m2-l5'], ['m2-l5'], []],
    },
  ],
}
