import type { Assessment, Lesson } from '@/types/learning'

// Module 4 — Command Line Basics.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// All command examples are safe: read-only (Get-Location, Get-ChildItem,
// Get-Content, Get-Help, Get-Command, ipconfig, ping) or clearly reversible
// (New-Item for a self-created practice folder; -WhatIf previews).
// No destructive commands are instructed anywhere in this module.

export const lessons: Lesson[] = [
  {
    id: 'm4-l1',
    number: 1,
    title: 'Terminal, Shell, and Prompt',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator follow the command-line instructions in AI tool documentation and report exactly what a command did.',
    goal: 'By the end of this lesson you can explain what a terminal, a shell, and a prompt are, open PowerShell on a Windows laptop, and run one safe read-only command.',
    why: 'Many AI and evaluation tools are controlled by typing commands instead of clicking buttons. An evaluator who understands what the command line is — and which commands merely look at things — can follow tool setup guides, run checks, and describe results precisely instead of saying "the black window did something."',
    explanation: [
      'A command line is a way of controlling a computer by typing text instructions instead of clicking. Three words that beginners mix up: the terminal is the window or app that displays text and accepts your typing; the shell is the program inside that window that reads what you type, runs it, and shows the result; the prompt is the short text the shell prints to say "I am ready for your next instruction." In PowerShell the prompt looks like PS C:\\Users\\Amina> — it even tells you which folder the shell is currently "standing in" (Lesson 2 builds on this).',
      'The pattern of every command-line interaction is the same loop: the shell shows a prompt, you type a command and press Enter, the shell runs it and prints output, then a new prompt appears. Nothing happens while you are still typing — pressing Enter is what submits the command. This course only uses commands that look at information (read-only) or that create something you can easily remove (reversible). Commands that delete or overwrite exist, and this course deliberately avoids them.',
      'PowerShell commands called cmdlets follow a Verb-Noun naming pattern such as Get-Location or Get-ChildItem, which makes them easier to guess and search. PowerShell command names are not case-sensitive: get-location and Get-Location do the same thing. You can also run traditional command-line programs such as ipconfig.exe and ping.exe from PowerShell; Microsoft calls these native commands.',
      'A brief command-line history. Before graphical interfaces existed, people controlled computers entirely by typing — first on teletype machines that printed on paper, then on text screens. In 1969, Ken Thompson, Dennis Ritchie, and colleagues at Bell Labs created Unix, whose command-line shell shaped every shell that followed. In 1981, the IBM PC shipped with PC DOS (sold by Microsoft as MS-DOS), a text-command system where users typed commands such as dir to list files; graphical Windows only took over in the 1990s. Microsoft released PowerShell in 2006 as a more capable Windows shell, and in 2016 made it open source and available on Linux and macOS. Today Windows ships with Windows PowerShell 5.1 already installed, while the newer cross-platform edition is simply called PowerShell 7 — the commands in this module work in both.',
    ],
    analogy:
      'Think of a drive-through restaurant. The terminal is the speaker box and menu screen you interact with — just hardware for exchanging messages. The shell is the staff member on the headset: they take your order, pass it to the kitchen, and read back the result. The prompt is the "Welcome, what can I get you?" greeting that tells you they are ready. Typing without pressing Enter is like mumbling to yourself before reaching the speaker — nothing is ordered until you actually submit.',
    workedExample: {
      title: 'Step by step — reading a simulated terminal session',
      steps: [
        'Situation (simulated for practice): A teammate pastes this into chat and asks you to explain it: PS C:\\Users\\Amina> Get-Date',
        'Identify the prompt: PS C:\\Users\\Amina> means PowerShell is ready, and it is currently "in" the C:\\Users\\Amina folder.',
        'Identify the command: Get-Date is a cmdlet; the Verb-Noun name tells you it gets something (the current date and time).',
        'Identify the output: on the next line the shell printed a date and time, then showed a fresh prompt — the loop from the Plain explanation.',
        'Conclusion: this session ran one read-only command and ended back at a ready prompt. Nothing was changed on the computer.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'Press the Windows key, type PowerShell, and open Windows PowerShell (no need for Run as administrator — this course never needs it).',
        'Look at the prompt. Write down the folder path it shows after PS — that is where the shell is currently standing.',
        'Type Get-Date and press Enter. You ran your first command; it only reads the clock and changes nothing.',
        'Type get-date in all lowercase and press Enter. Same result — PowerShell command names are not case-sensitive.',
        'Notice how a new prompt appears after each command, waiting for the next instruction.',
        'There is nothing to submit. Recognizing the prompt, the command, and the output is the skill.',
      ],
    },
    mistakes: [
      'Confusing the terminal with the shell. The terminal is the window; the shell is the program inside it that understands commands. The same shell can appear in different terminal apps.',
      'Thinking a command runs while you type. Nothing is submitted until you press Enter, so you can always backspace and fix a line before running it.',
      'Assuming capital letters matter in PowerShell command names. They do not; Get-Date and get-date are the same command.',
      'Pasting commands from the internet that you do not understand. This course uses only read-only or reversible commands; treat any command that deletes, overwrites, or changes settings as out of scope until you can explain what it does.',
      'Choosing Run as administrator out of habit. Elevated shells make mistakes more powerful; Microsoft\'s own guidance is to run elevated only when absolutely necessary.',
    ],
    quickCheck: [
      {
        id: 'm4-l1-q1',
        prompt: 'What is the shell in a command-line session?',
        options: [
          'The window that displays text on screen.',
          'The program that reads your typed commands, runs them, and prints the results.',
          'The short text that says the computer is ready for input.',
          'The folder the computer starts in.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. That is the terminal — the display window. Review this lesson\'s Plain explanation, first paragraph.',
          'Correct. Terminal = window, shell = the program that interprets commands, prompt = the ready signal.',
          'Wrong. That is the prompt, such as PS C:\\Users\\Amina>. Review this lesson\'s Plain explanation.',
          'Wrong. The prompt shows the current folder, but the folder is not a program and cannot run commands. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l1',
      },
      {
        id: 'm4-l1-q2',
        prompt: 'You have typed a command but have not pressed Enter. What has happened on the computer?',
        options: [
          'The command has already run.',
          'The command runs as soon as you type its first letter.',
          'Nothing yet — a command is only submitted when you press Enter.',
          'The shell has permanently saved the command.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. The loop is prompt, type, Enter, output. Without Enter, nothing runs. Review this lesson\'s Plain explanation, second paragraph.',
          'Wrong. Typing never runs anything; Enter submits the whole line. Review this lesson\'s Plain explanation.',
          'Correct. Until Enter, you can freely edit or erase the line — nothing has happened.',
          'Wrong. Shells keep a temporary command history for convenience, but "saved history" is not "run," and nothing about the file system changed. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l1',
      },
      {
        id: 'm4-l1-q3',
        prompt: 'Which statement about PowerShell today is accurate?',
        options: [
          'Windows PowerShell 5.1 ships with Windows, while PowerShell 7 is the newer open-source, cross-platform edition; the commands in this module work in both.',
          'PowerShell was removed from Windows in 2016.',
          'PowerShell only runs on Linux.',
          'PowerShell command names are case-sensitive, so Get-Date and get-date are different commands.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Microsoft documents 5.1 as the version that ships in Windows and PowerShell 7 as the cross-platform edition built on modern .NET.',
          'Wrong. PowerShell became open source and cross-platform in 2016; it was never removed from Windows. Review this lesson\'s history paragraph.',
          'Wrong. PowerShell 7 runs on Windows, Linux, and macOS; Windows PowerShell 5.1 is preinstalled on Windows. Review this lesson\'s history paragraph.',
          'Wrong. PowerShell command names are not case-sensitive. Review this lesson\'s Plain explanation, third paragraph.',
        ],
        reviewLessonId: 'm4-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Terminal',
        definition: 'The window or app that displays text and accepts your typing; the container a shell runs in.',
      },
      {
        term: 'Shell',
        definition: 'The program that reads typed commands, runs them, and prints results (for example, PowerShell).',
      },
      {
        term: 'Prompt',
        definition: 'The text a shell prints when it is ready for the next command; in PowerShell it also shows the current folder.',
      },
      {
        term: 'Command',
        definition: 'A typed instruction submitted with Enter for the shell to run.',
      },
      {
        term: 'Cmdlet',
        definition: 'A PowerShell command following the Verb-Noun naming pattern, such as Get-Location.',
      },
      {
        term: 'Output',
        definition: 'The text a command prints as its result, shown before the next prompt appears.',
      },
      {
        term: 'Windows PowerShell 5.1 vs PowerShell 7',
        definition: 'The edition preinstalled in Windows vs the newer open-source, cross-platform edition; both run this module\'s commands.',
      },
    ],
    recallCards: [
      {
        id: 'M4L1-RC1',
        front: 'What is the difference between a terminal and a shell?',
        back: 'The terminal is the window that displays text; the shell is the program inside it that reads and runs your commands.',
      },
      {
        id: 'M4L1-RC2',
        front: 'What does the prompt tell you in PowerShell?',
        back: 'That the shell is ready for the next command — and which folder it is currently in (for example PS C:\\Users\\Amina>).',
      },
      {
        id: 'M4L1-RC3',
        front: 'When does a typed command actually run?',
        back: 'Only when you press Enter; before that you can edit or erase the line freely.',
      },
      {
        id: 'M4L1-RC4',
        front: 'Are PowerShell command names case-sensitive?',
        back: 'No. Get-Date and get-date are the same command.',
      },
      {
        id: 'M4L1-RC5',
        front: 'Give the two PowerShell editions and one sentence of command-line history.',
        back: 'Windows PowerShell 5.1 ships with Windows; PowerShell 7 is the newer open-source cross-platform edition. History: typed-command control predates graphical interfaces — Unix\'s shell (1969) and MS-DOS (1981) led to PowerShell (2006, open-sourced 2016).',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, PowerShell 101 — Chapter 1: Getting Started with PowerShell — supports finding and launching PowerShell on Windows 11, the prompt appearance, and guidance to run elevated only when necessary',
        url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started',
      },
      {
        title:
          'Microsoft Learn, "What is Windows PowerShell?" — supports Windows PowerShell 5.1 shipping in Windows vs cross-platform PowerShell built on modern .NET',
        url: 'https://learn.microsoft.com/en-us/powershell/scripting/what-is-windows-powershell',
      },
      {
        title:
          'Computer History Museum, "Microsoft MS-DOS early source code" — supports the 1981 IBM PC / PC DOS history and text-command interface with commands such as dir',
        url: 'https://computerhistory.org/blog/microsoft-ms-dos-early-source-code/',
      },
      {
        title:
          'Computer History Museum, "Ken Thompson" profile — supports the 1969 creation of Unix at Bell Labs by Thompson and Ritchie',
        url: 'https://computerhistory.org/profile/ken-thompson/',
      },
      {
        title:
          'Microsoft Azure Blog, "PowerShell is open sourced and is available on Linux" — supports the 2016 open-sourcing and cross-platform move and the Monad origin of PowerShell',
        url: 'https://azure.microsoft.com/en-us/blog/powershell-is-open-sourced-and-is-available-on-linux/',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: PowerShell version numbers and which terminal app opens by default change over time. The stable facts are: terminal vs shell vs prompt, the prompt-type-Enter-output loop, and case-insensitive command names.',
      'Freshness note: the exact look of the Windows 11 search results for PowerShell can change with Windows updates; the Start-menu search skill itself is stable.',
    ],
    verifyItems: [
      'Confirm the "What is Windows PowerShell?" page still distinguishes Windows PowerShell 5.1 (ships in Windows) from cross-platform PowerShell 7. (Product page; wording may change.)',
      'Confirm the Computer History Museum MS-DOS page still supports "1981 IBM PC, text commands such as dir." (Historical fact, low risk.)',
      'Confirm the Azure blog post about PowerShell going open source in 2016 is still reachable. (Old blog posts occasionally move.)',
    ],
  },
  {
    id: 'm4-l2',
    number: 2,
    title: 'Navigate Folders with PowerShell',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator find where an AI tool\'s files and logs actually live and report exact folder paths in a ticket.',
    goal: 'By the end of this lesson you can see your current folder (Get-Location), move between folders (Set-Location), and list what a folder contains (Get-ChildItem), using absolute and relative paths.',
    why: 'When a tool says "put the dataset in the evaluation folder" or a log says a file was written somewhere, the first skill is moving around the file system on purpose. Evaluators who can navigate by command line can verify claims like "the file is in Documents\\EvalData" instead of hunting by clicking.',
    explanation: [
      'A shell is always "standing in" exactly one folder, called the current folder or working directory. The PowerShell prompt shows it (PS C:\\Users\\Amina>), and the command Get-Location prints it at any time. Its common alias is pwd (print working directory). An alias is a shorter nickname for a command.',
      'Get-ChildItem lists what is inside a folder — files and subfolders — with columns for Mode, LastWriteTime, Length, and Name. Its aliases are dir and ls. In the Mode column, entries starting with d are directories (folders); other entries are files. Listing is read-only: it changes nothing.',
      'Set-Location (alias cd) moves the shell to another folder: Set-Location Documents. You give it a path. An absolute path starts from a drive root, like C:\\Users\\Amina\\Documents, and works no matter where you are. A relative path starts from where you are now: if you are in C:\\Users\\Amina, then Set-Location Documents moves into C:\\Users\\Amina\\Documents. Two special relative names: . means "this folder" and .. means "the parent folder," so Set-Location .. moves up one level.',
      'Two practical details. First, paths containing spaces need quotation marks: Set-Location "My Files". Second, the Tab key completes names: type part of a folder name and press Tab, and PowerShell fills in the rest, including the quotation marks. Tab completion is the beginner\'s best defense against typos.',
    ],
    analogy:
      'The file system is a building of rooms (folders) inside rooms. The current folder is the room you are standing in. Get-Location is the "you are here" dot on the map. Get-ChildItem is looking around the room and listing what you see — purely observation. Set-Location is walking through a doorway: an absolute path is full directions from the building entrance ("first floor, corridor B, room 4"), a relative path is directions from where you stand ("through the door on your left"), and .. is stepping back into the corridor.',
    workedExample: {
      title: 'Simulated session — finding a dataset folder',
      steps: [
        'Situation (simulated for practice): A project note says: "The evaluation dataset is in the EvalData folder inside your Documents folder." You open PowerShell at PS C:\\Users\\Amina>.',
        'Check where you are: Get-Location prints C:\\Users\\Amina. That matches the prompt.',
        'Move in: Set-Location Documents (relative path), then Set-Location EvalData. Prompt now reads PS C:\\Users\\Amina\\Documents\\EvalData>.',
        'Look around: Get-ChildItem lists readme.txt (a file) and logs (Mode d, a folder). The note is confirmed.',
        'Move back up: Set-Location .. returns to C:\\Users\\Amina\\Documents. One command per step; nothing was changed.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — read-only navigation',
      steps: [
        'Open Windows PowerShell (Windows key, type PowerShell, Enter).',
        'Type Get-Location and press Enter. Confirm it matches the folder shown in your prompt.',
        'Type Get-ChildItem and press Enter. This lists your current folder; it only reads.',
        'Type Set-Location Documents and press Enter, then Get-ChildItem again. You moved and looked.',
        'Type Set-Location .. and press Enter, then Get-Location. Confirm you are back where you started.',
        'Bonus: type Set-Location Doc and press Tab before Enter to watch Tab completion fill in the folder name.',
        'Nothing to submit — every command in this activity only reads information or moves the shell.',
      ],
    },
    mistakes: [
      'Forgetting quotation marks around paths with spaces. Set-Location My Files fails; Set-Location "My Files" works. Tab completion adds the quotes for you.',
      'Confusing . and ... The single dot means "this folder"; the double dot means "the parent folder."',
      'Thinking Get-ChildItem or Get-Location can change or damage files. Both are read-only — they only look.',
      'Using a relative path and expecting it to work from anywhere. Set-Location Documents only works if a Documents folder exists inside the current folder; otherwise use the absolute path.',
      'Ignoring the prompt. The prompt already shows your current folder; glancing at it prevents most "wrong folder" mistakes (Lesson 5).',
    ],
    quickCheck: [
      {
        id: 'm4-l2-q1',
        prompt: 'Which command prints the folder the shell is currently in?',
        options: [
          'Get-ChildItem',
          'Set-Location ..',
          'Get-Date',
          'Get-Location (alias pwd)',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Get-ChildItem lists what is inside the current folder; it does not name the folder you stand in. Review this lesson\'s Plain explanation.',
          'Wrong. That moves you up one level — it changes location rather than reporting it. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Get-Date reads the clock; it says nothing about folders. Review this lesson\'s Plain explanation, first paragraph.',
          'Correct. Get-Location (alias pwd) prints the current folder, matching what the prompt shows.',
        ],
        reviewLessonId: 'm4-l2',
      },
      {
        id: 'm4-l2-q2',
        prompt: 'You are in C:\\Users\\Amina and type Set-Location Documents. What kind of path is Documents, and where do you end up?',
        options: [
          'A relative path; you end up in C:\\Users\\Amina\\Documents.',
          'An absolute path; you end up in C:\\Documents.',
          'A relative path; you end up in C:\\.',
          'An absolute path; you stay where you were.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. A relative path starts from the current folder, so Documents resolves inside C:\\Users\\Amina.',
          'Wrong. Absolute paths start from a drive root like C:\\. Documents alone is relative. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Moving to C:\\ would require the absolute path C:\\ or enough Set-Location .. steps. Review this lesson\'s Plain explanation.',
          'Wrong. The path is not absolute, and Set-Location with a valid target does move you. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l2',
      },
      {
        id: 'm4-l2-q3',
        prompt: 'What does Set-Location .. do?',
        options: [
          'Moves the shell into a folder literally named "..".',
          'Moves the shell up to the parent folder.',
          'Lists the parent folder\'s contents without moving.',
          'Deletes the current folder.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. .. is a special name meaning the parent folder; PowerShell does not treat it as a folder literally called "..". Review this lesson\'s Plain explanation, third paragraph.',
          'Correct. .. always means "one level up."',
          'Wrong. Set-Location moves; listing is Get-ChildItem\'s job. Review this lesson\'s Plain explanation.',
          'Wrong. Set-Location only moves; it never deletes. This course teaches no deletion commands. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l2',
      },
    ],
    keyTerms: [
      {
        term: 'Current folder (working directory)',
        definition: 'The one folder the shell is "standing in"; shown in the prompt and printed by Get-Location.',
      },
      {
        term: 'Path',
        definition: 'Text that names a folder or file location, such as C:\\Users\\Amina\\Documents.',
      },
      {
        term: 'Absolute path',
        definition: 'A path that starts from a drive root (C:\\...) and works from anywhere.',
      },
      {
        term: 'Relative path',
        definition: 'A path that starts from the current folder, such as Documents or ..',
      },
      {
        term: 'Parent folder (..)',
        definition: 'The folder one level above the current one; Set-Location .. moves into it.',
      },
      {
        term: 'Alias',
        definition: 'A short nickname for a command: pwd for Get-Location, cd for Set-Location, dir or ls for Get-ChildItem.',
      },
      {
        term: 'Tab completion',
        definition: 'Pressing Tab so PowerShell completes a partially typed name, adding quotation marks when needed.',
      },
    ],
    recallCards: [
      {
        id: 'M4L2-RC1',
        front: 'Which command shows the current folder, and what is its alias?',
        back: 'Get-Location, alias pwd. The prompt also shows the current folder.',
      },
      {
        id: 'M4L2-RC2',
        front: 'Which command lists a folder\'s contents, and is it safe?',
        back: 'Get-ChildItem (aliases dir, ls). It is read-only — it only looks.',
      },
      {
        id: 'M4L2-RC3',
        front: 'What is the difference between an absolute and a relative path?',
        back: 'Absolute starts from a drive root (C:\\...) and works anywhere; relative starts from the current folder.',
      },
      {
        id: 'M4L2-RC4',
        front: 'What do . and .. mean in a path?',
        back: '. means this folder; .. means the parent folder (Set-Location .. moves up one level).',
      },
      {
        id: 'M4L2-RC5',
        front: 'How do you handle a folder path that contains spaces?',
        back: 'Put the path in quotation marks (Set-Location "My Files") — or use Tab completion, which adds them for you.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, Set-Location reference — supports changing the working location and the cd / chdir aliases',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-location',
      },
      {
        title:
          'Microsoft Learn, Get-Location reference — supports printing the current directory and the pwd alias',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location',
      },
      {
        title:
          'Microsoft Learn, Get-ChildItem reference — supports listing folder contents, the Mode column letters (d for directory, a for archive), and the dir / ls / gci aliases',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: these three cmdlets and their aliases have been stable across PowerShell versions for years. The exact output columns of Get-ChildItem can vary slightly between versions; the skill is reading the output, not memorizing its layout.',
    ],
    verifyItems: [
      'Confirm the Set-Location page still lists cd as an alias and describes moving between directories. (Stable reference page, low risk.)',
      'Confirm the Get-ChildItem page still documents the Mode letters d and a. (Stable reference page, low risk.)',
    ],
  },
  {
    id: 'm4-l3',
    number: 3,
    title: 'Inspect Files and Create Folders Safely',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator verify a dataset folder\'s contents and read a tool\'s readme or log file without changing anything.',
    goal: 'By the end of this lesson you can read a text file with Get-Content, create a folder with New-Item, preview an action with -WhatIf, and classify any command as read-only, reversible, or destructive.',
    why: 'Evaluation work involves constant small checks: is the file really there, how big is it, what does the first line say? Doing these checks by command line is fast and leaves evidence you can paste into a report. The same comfort level lets you create the one output folder a tool expects — safely, in your own area, and easy to undo.',
    explanation: [
      'Get-Content prints the text inside a file. It is read-only: it never modifies the file. Useful extras: -TotalCount 5 shows only the first five lines, and -Tail 5 shows the last five — perfect for peeking at the start or end of a log file. Its aliases include type and cat. Get-Content is for text files; running it on a binary file such as an image or model file just prints meaningless symbols (harmless, but useless).',
      'Get-ChildItem from Lesson 2 is your inspection partner: the Length column shows file sizes in bytes and LastWriteTime shows when each file last changed. Together, Get-ChildItem (what is here?) and Get-Content (what does it say?) answer most "verify the folder" tasks.',
      'New-Item creates things. New-Item -Name ReviewOutput -ItemType Directory creates a new folder inside the current folder; New-Item -Name notes.txt -ItemType File -Value "first line" creates a small text file. Creating a folder you made yourself is reversible: if it was a mistake, delete your own practice folder from File Explorer, where it goes to the Recycle Bin and can be restored.',
      'Every command-line action falls into one of three safety classes. Read-only actions only look (Get-Location, Get-ChildItem, Get-Content, Get-Help) and cannot damage anything. Reversible actions change something you can undo (creating your own folder or file). Destructive actions remove or overwrite data (commands such as Remove-Item); this course teaches none of them, and you should not run any deletion command you cannot fully explain. New-Item and many other cmdlets also support the -WhatIf switch, which prints what the command would do without doing it — a free preview before you commit.',
      'One caution for reports: New-Item fails with an error if the folder already exists, unless you add -Force. That error is informative, not dangerous — read it, and decide whether the existing folder is already what you need.',
    ],
    analogy:
      'Think of a hospital records room. Get-ChildItem is reading the labels on the filing cabinet drawers; Get-Content is opening one folder and reading the page — you sign nothing out and change nothing. New-Item is adding a fresh labeled folder to your own drawer: easy to remove if you made it by mistake. -WhatIf is the photocopier preview screen that shows what would print before you press the button. Shredding documents (the destructive class) exists, but this course leaves the shredder locked.',
    workedExample: {
      title: 'Simulated verification task',
      steps: [
        'Situation (simulated for practice): A handoff note says: "Before scoring, confirm that C:\\Users\\Amina\\EvalData contains prompts.jsonl and readme.txt, read the readme, and create an output folder named ReviewOutput."',
        'Navigate: Set-Location C:\\Users\\Amina\\EvalData — an absolute path, so it works from anywhere (Lesson 2).',
        'Inspect: Get-ChildItem shows readme.txt and prompts.jsonl with a Length of several thousand bytes. Present and non-empty: first check passed.',
        'Read: Get-Content readme.txt prints the readme text. You now know what the dataset is for — second check passed, nothing modified.',
        'Create: New-Item -Name ReviewOutput -ItemType Directory. Get-ChildItem now shows a new d entry named ReviewOutput — the folder exists and the command reported it.',
        'Optional preview habit: New-Item -Name ReviewOutput2 -ItemType Directory -WhatIf prints What if: Performing the operation "Create Directory" on target ... without creating anything. Reversal, if ever needed: delete the self-created folder in File Explorer; it lands in the Recycle Bin.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — create and clean up a practice folder',
      steps: [
        'Open PowerShell and go to your Documents folder: Set-Location ~ then Set-Location Documents (the ~ character means your home folder).',
        'Preview first: New-Item -Name ai-practice -ItemType Directory -WhatIf and read what it would do. Nothing is created.',
        'Now really create it: New-Item -Name ai-practice -ItemType Directory.',
        'Verify two ways: Get-ChildItem shows the new d entry; then open File Explorer to Documents and see the same folder. Command line and graphical view show the same truth.',
        'Read something safely: Get-Content on any small text file you own (for example a .txt note), or Get-Content ..\\..\\..\\Windows\\win.ini -TotalCount 5 to peek at the first lines of an old Windows text file without changing it.',
        'Clean up reversibly: in File Explorer, delete the ai-practice folder you created. It goes to the Recycle Bin, from which you can restore it. No deletion command was needed.',
      ],
    },
    mistakes: [
      'Running Get-Content on a large binary file (a model file, an image). It is not dangerous, but it floods the screen with meaningless characters; use it for text files only.',
      'Thinking New-Item overwrites an existing folder. By default it stops with an error if the item already exists; read the error instead of adding -Force blindly.',
      'Creating practice folders in system locations such as C:\\Windows. Only create things inside your own folders (Documents is perfect).',
      'Believing that "I used the command line" makes an action irreversible. Creating your own folder is reversible; the danger class is deletion and overwrite commands, which this course avoids.',
      'Skipping verification. After creating something, run Get-ChildItem and confirm the new item exists before reporting "done."',
    ],
    quickCheck: [
      {
        id: 'm4-l3-q1',
        prompt: 'Which command prints the text inside readme.txt without changing it?',
        options: [
          'Get-Content readme.txt',
          'New-Item readme.txt',
          'Set-Location readme.txt',
          'Get-ChildItem readme.txt -WhatIf',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Get-Content reads a file\'s text and prints it; it is read-only.',
          'Wrong. New-Item creates things; it does not read them, and readme.txt already exists so this would error. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Set-Location moves between folders; a text file is not a folder. Review this lesson\'s Plain explanation, first paragraph.',
          'Wrong. Get-ChildItem lists items, not file contents, and -WhatIf belongs to commands that change things. Review this lesson\'s Plain explanation, second and fourth paragraphs.',
        ],
        reviewLessonId: 'm4-l3',
      },
      {
        id: 'm4-l3-q2',
        prompt: 'What does adding -WhatIf to New-Item do?',
        options: [
          'It makes the creation permanent and undeletable.',
          'It prints what the command would do, without doing it.',
          'It creates the item in the Recycle Bin.',
          'It hides the new item from Get-ChildItem.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. -WhatIf does the opposite of committing: nothing is created at all. Review this lesson\'s Plain explanation, fourth paragraph.',
          'Correct. -WhatIf is a free preview supported by cmdlets that change things.',
          'Wrong. -WhatIf creates nothing, anywhere. The Recycle Bin is where deletions from File Explorer go. Review this lesson\'s Plain explanation.',
          'Wrong. Nothing is created, so there is nothing to hide. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l3',
      },
      {
        id: 'm4-l3-q3',
        prompt: 'Which of these actions belongs to the destructive class that this course avoids?',
        options: [
          'Get-ChildItem -Name',
          'Get-Content log.txt -Tail 5',
          'New-Item -Name drafts -ItemType Directory -WhatIf',
          'A command that deletes files, such as Remove-Item',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Listing names is read-only. Review this lesson\'s three safety classes.',
          'Wrong. Reading the last five lines of a log is read-only. Review this lesson\'s three safety classes.',
          'Wrong. That is a preview (-WhatIf) of a reversible action; nothing is even created. Review this lesson\'s three safety classes.',
          'Correct. Deletion and overwrite commands are the destructive class; this course teaches none of them.',
        ],
        reviewLessonId: 'm4-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Get-Content',
        definition: 'Read-only cmdlet that prints the text inside a file; -TotalCount and -Tail limit lines from the start or end.',
      },
      {
        term: 'New-Item',
        definition: 'Cmdlet that creates files or folders, for example New-Item -Name ReviewOutput -ItemType Directory.',
      },
      {
        term: '-WhatIf',
        definition: 'A switch that prints what a command would do without actually doing it.',
      },
      {
        term: 'Read-only command',
        definition: 'A command that only looks at information and cannot change anything (Get-Location, Get-ChildItem, Get-Content, Get-Help).',
      },
      {
        term: 'Reversible action',
        definition: 'A change you can undo, such as creating your own folder and later deleting it via the Recycle Bin.',
      },
      {
        term: 'Destructive command',
        definition: 'A command that removes or overwrites data; out of scope for this course and never run without full understanding.',
      },
      {
        term: 'Length / LastWriteTime',
        definition: 'Get-ChildItem columns showing a file\'s size in bytes and when it last changed.',
      },
    ],
    recallCards: [
      {
        id: 'M4L3-RC1',
        front: 'How do you read just the first five lines of a text file?',
        back: 'Get-Content filename -TotalCount 5 (use -Tail 5 for the last five lines). Get-Content never modifies the file.',
      },
      {
        id: 'M4L3-RC2',
        front: 'How do you create a folder named ReviewOutput in the current folder?',
        back: 'New-Item -Name ReviewOutput -ItemType Directory, then verify with Get-ChildItem.',
      },
      {
        id: 'M4L3-RC3',
        front: 'What does -WhatIf do?',
        back: 'Prints what the command would do without doing it — a safe preview.',
      },
      {
        id: 'M4L3-RC4',
        front: 'Name the three safety classes of command-line actions with one example each.',
        back: 'Read-only (Get-Content), reversible (creating your own folder), destructive (deletion commands such as Remove-Item — not taught in this course).',
      },
      {
        id: 'M4L3-RC5',
        front: 'How do you undo a practice folder you created by mistake?',
        back: 'Delete your own folder from File Explorer — it goes to the Recycle Bin and can be restored. No command-line deletion needed.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, Get-Content reference — supports reading text files, -TotalCount / -Tail, and the type / cat aliases',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-content',
      },
      {
        title:
          'Microsoft Learn, New-Item reference — supports creating files and directories with -ItemType, the -Value parameter, and the -WhatIf preview switch',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item',
      },
      {
        title:
          'Microsoft Learn, Get-ChildItem reference — supports the Mode, LastWriteTime, Length, and Name columns used for inspection',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: these cmdlets and switches are long-stable. Exact error wording (for example, the "already exists" message) can vary between PowerShell versions; teach the reading of errors, not their exact text.',
    ],
    verifyItems: [
      'Confirm the New-Item page still documents -ItemType Directory and -WhatIf. (Stable reference page, low risk.)',
      'Confirm the lesson still instructs no deletion commands and labels the Recycle Bin cleanup as the reversal path.',
    ],
  },
  {
    id: 'm4-l4',
    number: 4,
    title: 'Get Help, Run a Tool, and Read Output',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator figure out an unfamiliar command from its own built-in help instead of guessing or copying blindly from forums.',
    goal: 'By the end of this lesson you can find commands with Get-Command, read help with Get-Help, run a built-in Windows tool such as ipconfig, and read output and error messages calmly.',
    why: 'AI tool documentation often says "run this command with these options." Nobody memorizes every option — Microsoft\'s own PowerShell 101 makes the point that experts do not know all the answers, they know how to find them using the help system. An evaluator with that habit can verify what a command does before running it, which is both a skill and a safety practice.',
    explanation: [
      'PowerShell cmdlet names follow a Verb-Noun pattern — Get-Content, Set-Location, New-Item — so once you know a few verbs (Get, Set, New) and nouns (Location, ChildItem, Content), you can guess and search. Get-Command is the discovery tool: Get-Command *location* lists every command whose name contains location. It can also check whether a specific name exists at all — Lesson 5 uses exactly that.',
      'Get-Help explains a command once found: Get-Help Get-ChildItem shows its description and syntax; add -Examples to see worked examples; add -Online to open the current web version in your browser (this needs internet). The help function (just type help Get-ChildItem) shows long help one screen at a time: Spacebar for the next page, Q to quit. The first time you use help, Windows may offer to download help files with Update-Help — that download is safe but needs internet; the -Online version is always the most current.',
      'A command\'s options are called parameters and start with a dash: in Get-Content log.txt -TotalCount 5, -TotalCount is the parameter and 5 is its value. Help articles mark parameters as required or optional, so you know the minimum a command needs.',
      'PowerShell also runs traditional Windows programs — Microsoft calls them native commands — such as ipconfig.exe (shows network settings) and ping.exe (tests connectivity). These are read-only by nature and appear again in Module 5. Their options use a different style (a forward slash, as in ipconfig /all), which is normal: native tools follow their own older conventions, not the Verb-Noun pattern.',
      'Finally, reading output is a skill: read from the top, find the line that names the thing you asked about, and read error messages fully before retrying. Red text in PowerShell means an error occurred; the message usually says what was not found or not allowed. If a command keeps running and you want it to stop, press Ctrl+C. Errors and interruptions change nothing on disk — they are information, not damage.',
    ],
    analogy:
      'A universal remote control comes with a searchable manual built in. Get-Command is the index ("which button controls volume?"), Get-Help is the manual page for one button, and -Examples is the "for example, to mute the TV..." paragraph. Native tools like ipconfig are the old VCR remote that also works with the TV: different button style, same couch. And an error message is the remote\'s little screen saying "no device found" — blunt, but it tells you exactly what to fix.',
    workedExample: {
      title: 'Simulated task — verify an unfamiliar option before using it',
      steps: [
        'Situation (simulated for practice): Documentation for a practice tool says "list only the .jsonl files in the dataset folder." You have never filtered a listing before.',
        'Find candidate commands: Get-Command *item* shows Get-ChildItem among others — listing is its job (Lesson 2).',
        'Read the examples: Get-Help Get-ChildItem -Examples includes an example that uses -Filter to show only matching files, such as -Filter "*.log".',
        'Adapt the pattern: Get-ChildItem -Filter "*.jsonl" lists just the dataset files. The help told you the parameter exists and how wildcards behave.',
        'Run a native tool for comparison: ipconfig prints your network adapter settings — a read-only report you will use constantly in Module 5. Note its /-style options if you try ipconfig /all.',
        'Habit formed: find (Get-Command), verify (Get-Help -Examples or -Online), run, read. No guessing, no copied incantations.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — all read-only',
      steps: [
        'In PowerShell, type Get-Command *location* and press Enter. Note the commands it finds, including Get-Location and Set-Location.',
        'Type Get-Help Get-ChildItem -Examples and press Enter. Read the example list; find one that filters files.',
        'If you are online, type Get-Help Get-Content -Online to open the current official page in your browser, and compare it with the built-in help.',
        'Type ipconfig and press Enter. Read the output top to bottom and find the line labeled IPv4 Address (you will use this skill in Module 5).',
        'Type a deliberately wrong command such as Get-Wobble and read the full red error message. Then press Ctrl+C once to feel how interruption works. Nothing was changed or damaged.',
      ],
    },
    mistakes: [
      'Guessing parameter names instead of checking Get-Help. A wrong guess either errors or, worse, does something unintended; -Examples is faster than trial and error.',
      'Reading only the first line of an error. The message usually names exactly what was not recognized or not found — read all of it before retrying.',
      'Expecting native tools to follow cmdlet style. ipconfig /all (slash) is correct; the Verb-Noun pattern and dash parameters belong to cmdlets.',
      'Assuming an error damaged something. An error means the command did not run; nothing changed.',
      'Believing help requires memorization first. The point of Get-Command and Get-Help is that you do not need to memorize — the system describes itself.',
    ],
    quickCheck: [
      {
        id: 'm4-l4-q1',
        prompt: 'You want to know whether any command exists that works with "location." Which command finds out?',
        options: [
          'Get-Location',
          'Get-Command *location*',
          'ipconfig /all',
          'Get-Content location',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Get-Location prints your current folder; it does not search for commands. Review this lesson\'s Plain explanation, first paragraph.',
          'Correct. Get-Command with a wildcard searches command names — the discovery habit from Microsoft\'s PowerShell 101.',
          'Wrong. ipconfig reports network settings; it knows nothing about PowerShell command names. Review this lesson\'s Plain explanation, fourth paragraph.',
          'Wrong. Get-Content reads files, not command names. Review this lesson\'s Plain explanation, first paragraph.',
        ],
        reviewLessonId: 'm4-l4',
      },
      {
        id: 'm4-l4-q2',
        prompt: 'What does Get-Help Get-ChildItem -Examples show?',
        options: [
          'A list of every file in the current folder.',
          'Worked examples of how to use Get-ChildItem, drawn from its help file.',
          'The contents of a file named Examples.',
          'The newest version of PowerShell.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Listing files is Get-ChildItem itself; Get-Help only describes commands. Review this lesson\'s Plain explanation, second paragraph.',
          'Correct. -Examples is the fastest way to learn a command\'s real usage patterns.',
          'Wrong. -Examples is a parameter of Get-Help, not a filename. Review this lesson\'s Plain explanation, third paragraph.',
          'Wrong. Get-Help never reports software versions; it shows help articles. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l4',
      },
      {
        id: 'm4-l4-q3',
        prompt: 'A command prints several lines of red text. What is the best response?',
        options: [
          'Close the window immediately — red means files were deleted.',
          'Rerun the same command repeatedly until the red goes away.',
          'Read the whole message; it names what was not found or not allowed, and the failed command changed nothing.',
          'Restart the laptop to repair PowerShell.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Red means an error occurred — the command did not run and nothing changed; it is not evidence of deletion. Review this lesson\'s Plain explanation, fifth paragraph.',
          'Wrong. Repeating without reading repeats the same failure; the message tells you what to fix first. Review this lesson\'s Plain explanation, fifth paragraph.',
          'Correct. Calm, full reading of the message is the professional habit; errors are information, not damage.',
          'Wrong. A command error is not a system fault; restarting repairs nothing here. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm4-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Verb-Noun pattern',
        definition: 'PowerShell cmdlet naming (Get-Content, Set-Location) that makes commands guessable and searchable.',
      },
      {
        term: 'Get-Command',
        definition: 'The discovery cmdlet: finds commands by name or wildcard and can confirm whether a command exists.',
      },
      {
        term: 'Get-Help',
        definition: 'The cmdlet that shows a command\'s description, syntax, and (with -Examples or -Online) usage examples and the latest web version.',
      },
      {
        term: 'Parameter',
        definition: 'A named option starting with a dash, such as -TotalCount 5, that changes how a command behaves.',
      },
      {
        term: 'Native command',
        definition: 'A traditional Windows program runnable from PowerShell, such as ipconfig.exe or ping.exe, with its own slash-style options.',
      },
      {
        term: 'Ctrl+C',
        definition: 'The key combination that stops a running command and returns to the prompt.',
      },
    ],
    recallCards: [
      {
        id: 'M4L4-RC1',
        front: 'Which two cmdlets form the "find then learn" habit, and what does each do?',
        back: 'Get-Command finds commands by name or wildcard; Get-Help explains a command (use -Examples or -Online).',
      },
      {
        id: 'M4L4-RC2',
        front: 'What does the Verb-Noun pattern look like, and why does it help?',
        back: 'Names like Get-Content and New-Item; knowing a few verbs and nouns lets you guess and search commands.',
      },
      {
        id: 'M4L4-RC3',
        front: 'How do parameters look in PowerShell, with an example?',
        back: 'A dash followed by a name and often a value: Get-Content log.txt -TotalCount 5.',
      },
      {
        id: 'M4L4-RC4',
        front: 'Can you run ipconfig from PowerShell, and what style do its options use?',
        back: 'Yes — it is a native command, and its options use slashes (ipconfig /all), not the cmdlet dash style.',
      },
      {
        id: 'M4L4-RC5',
        front: 'What should you do when a command prints a red error?',
        back: 'Read the entire message — it names what failed; the command did not run and changed nothing. Ctrl+C stops a running command.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, PowerShell 101 — Chapter 2: The Help System — supports the expert habit of using Get-Help and Get-Command instead of memorization, the Verb-Noun pattern, the help function paging, and running native commands such as ipconfig.exe and ping.exe from PowerShell',
        url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system',
      },
      {
        title:
          'Microsoft Learn, Get-Help reference — supports -Examples, -Online, the help function showing one screen at a time, and Update-Help for downloading help files',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help',
      },
      {
        title:
          'Microsoft Learn, ipconfig command reference — supports ipconfig as a read-only display of TCP/IP configuration values',
        url: 'https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: help content downloads (Update-Help) and the -Online parameter require internet; behavior is stable but the online pages are always the most current version.',
      'Freshness note: exact error message text varies between PowerShell versions; the habit being taught is reading the full message, not the wording.',
    ],
    verifyItems: [
      'Confirm PowerShell 101 Chapter 2 still describes Get-Help / Get-Command as the core discovery cmdlets and mentions native commands ping.exe and ipconfig.exe. (Microsoft tutorial, low risk.)',
      'Confirm the Get-Help reference still documents -Examples and -Online. (Stable reference page, low risk.)',
    ],
  },
  {
    id: 'm4-l5',
    number: 5,
    title: 'Case Study: Command Not Found or Wrong Folder',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises turning the two most common command-line confusions — "command not recognized" and "I was in the wrong folder" — into evidence-based reports.',
    goal: 'By the end of this lesson you can run a four-step diagnostic routine — read the exact error, check your location, check the command exists, check the folder contents — and write a short factual report of what went wrong and how it was fixed.',
    why: 'When a command fails, beginners often conclude "the tool is broken" or "the terminal hates me." In real evaluation work the cause is almost always one of three boring things: a typo, the wrong folder, or a command that is genuinely not installed. An evaluator who can separate these with two read-only commands writes tickets that get fixed fast.',
    explanation: [
      'Note: All names, folder contents, tool names, and command output in this lesson are a clearly labeled simulation created for practice. They are not real products or real logs.',
      'The two classic failure signatures look different. Signature one — wrong folder: the command runs, but the output is not what you expected (the dataset files are "missing" from a listing). The fix is usually Set-Location to the right folder. Signature two — command not recognized: PowerShell prints a red message like "The term \'evalcheck\' is not recognized as the name of a cmdlet, function, script file, or operable program." That wording means: no command by that exact name exists where PowerShell can find it. Causes: a typo, or the tool is not installed (or not on the search path — more detail than this course needs).',
      'The diagnostic routine (memorize this order): Step one — read the exact error or symptom, in full. Step two — check your location: Get-Location and compare it to where the task expects you to be. Step three — check the command exists: Get-Command followed by the name; if PowerShell answers with a red not-found message rather than a match, the name is the problem (typo or not installed). Step four — check the contents: Get-ChildItem and compare with what the instructions said should be there. Then fix exactly one thing, retry, and verify with fresh output.',
      'The report shape, same as every module: state the finding, name the evidence, give the fix direction. Example: "Failure cause: instructions were run from the home folder instead of the dataset folder; dataset files are present in C:\\Users\\Amina\\EvalData. Evidence: Get-Location showed C:\\Users\\Amina; Get-ChildItem there showed no dataset files, while the EvalData listing shows them. Fix direction: Set-Location to EvalData before running the checker; no reinstall needed."',
      'One habit that prevents most of these failures: before running instructions from a document, glance at the prompt (where am I?) and, for any unfamiliar command name, run Get-Command on it first (does it exist?). Ten seconds of checking beats ten minutes of reinstalling a tool that was never the problem.',
    ],
    analogy:
      'A librarian\'s two most common "problems" are "this book doesn\'t exist" and "I can\'t find the shelf." The first is checked in the catalog — does the library even have a book by that exact title (Get-Command)? The second is solved by looking at the aisle sign above your head — which aisle am I standing in (Get-Location)? Blaming the library building, or ordering the book again, fixes neither. Check the catalog, check the aisle, then act.',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "Evaluator Priya writes: Following the project sheet, I opened PowerShell and ran Get-ChildItem to find the dataset, but no dataset files are listed. Then I ran the checker evalcheck and got a red error: \'The term evalcheck is not recognized...\'. I think the laptop is missing everything. Please advise."',
        'Read the exact errors: two different signatures. A listing with no dataset files is a location-or-contents question; "not recognized" is a name-or-installation question.',
        'Check location: Get-Location shows C:\\Users\\Priya — the home folder. The project sheet said the dataset lives in C:\\Users\\Priya\\EvalData. Get-ChildItem in EvalData (after Set-Location EvalData) shows prompts.jsonl and readme.txt. Finding one: wrong folder; files were never missing.',
        'Check the command: Get-Command evalcheck reports that no command by that name exists — a not-found message, not a match. Checking the project sheet again shows the tool name is spelled eval-check with a dash. Get-Command eval-check finds it. Finding two: a spelling difference, not a missing installation.',
        'Fix and verify: from inside EvalData, eval-check runs and prints its report. Both symptoms explained by evidence; nothing was broken and nothing needed reinstalling.',
        'Report: "Cause 1: commands run from home folder; dataset confirmed present in EvalData (Get-ChildItem evidence). Cause 2: tool name misread; eval-check exists, evalcheck does not (Get-Command evidence). Fix: work from EvalData and use the exact tool name. No reinstall, no system fault."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — rehearse the routine safely',
      steps: [
        'Open PowerShell and type Get-Location. Say out loud: step two of the routine — where am I?',
        'Type Get-Command made-up-tool (any nonsense name). Observe the red not-found message saying no command was found — that is how you prove a name does not exist, safely.',
        'Type Get-Command ipconfig. One match appears — that is how you prove a name does exist.',
        'Type Get-ChildItem and compare with what you expected to see. Step four of the routine — contents.',
        'Optional simulation: re-read the Worked example ticket, hide the analysis, and produce your own four-step diagnosis and two-sentence report before comparing.',
      ],
    },
    mistakes: [
      'Reinstalling a tool because its name was "not recognized." Get-Command plus a spelling check comes first; a typo is the most common cause.',
      'Assuming files are lost because a listing does not show them. Get-Location usually reveals the shell is simply in a different folder.',
      'Fixing two things at once. Change one thing, retry, verify — otherwise you cannot say what fixed it.',
      'Copying the error into a report without your own evidence. The error is the symptom; Get-Location, Get-Command, and Get-ChildItem supply the evidence.',
      'Treating "not recognized" as dangerous. It is an informative misspelling-or-missing message; nothing was changed or damaged.',
    ],
    quickCheck: [
      {
        id: 'm4-l5-q1',
        prompt: 'PowerShell prints: "The term \'evalcheck\' is not recognized as the name of a cmdlet, function, script file, or operable program." What is the best first diagnostic step?',
        options: [
          'Reinstall the tool immediately.',
          'Run Get-Command evalcheck to see whether that exact name exists, and re-check the spelling against the instructions.',
          'Restart the laptop.',
          'Run Set-Location .. until the command works.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Reinstalling before checking the name wastes time; the most common cause is a typo. Review Lesson 5 (this lesson) — and refresh Lesson 4 — Get Help, Run a Tool, and Read Output on Get-Command.',
          'Correct. Step three of the routine: confirm whether the exact name exists, then compare spelling with the instructions.',
          'Wrong. A name-lookup failure is not a system fault; restarting changes nothing. Review Lesson 5 (this lesson).',
          'Wrong. Changing folders cannot make a nonexistent command name work; folder checks are for missing files, not unrecognized commands. Review Lesson 2 — Navigate Folders with PowerShell on what Set-Location does.',
        ],
        reviewLessonId: 'm4-l5',
        reviewLessonIdsByOption: [['m4-l5', 'm4-l4'], [], ['m4-l5'], ['m4-l2']],
      },
      {
        id: 'm4-l5-q2',
        prompt: 'Get-ChildItem shows none of the dataset files your instructions mention. What is the most likely explanation, and the cheapest check?',
        options: [
          'The files were deleted; ask for a fresh copy.',
          'PowerShell hides dataset files on purpose.',
          'You are probably in the wrong folder; run Get-Location and compare with the path in the instructions.',
          'The files are empty, so they do not appear.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Nothing in a listing suggests deletion; check the location first. Review Lesson 5 (this lesson), signature one.',
          'Wrong. Get-ChildItem lists what is in the current folder regardless of file type. Review Lesson 2 — Navigate Folders with PowerShell.',
          'Correct. Step two of the routine: Get-Location usually reveals the shell is standing in the home folder, not the dataset folder.',
          'Wrong. Empty files still appear in listings with a Length of 0. Review Lesson 3 — Inspect Files and Create Folders Safely on the Length column.',
        ],
        reviewLessonId: 'm4-l5',
        reviewLessonIdsByOption: [['m4-l5'], ['m4-l2'], [], ['m4-l3']],
      },
      {
        id: 'm4-l5-q3',
        prompt: 'Which of these is a properly written command-line diagnostic report?',
        options: [
          '"The terminal is broken; please replace the laptop."',
          '"Cause: commands run from the home folder. Evidence: Get-Location showed C:\\Users\\Priya while instructions require C:\\Users\\Priya\\EvalData; the EvalData listing shows the dataset files. Fix direction: Set-Location to EvalData, then rerun the checker."',
          '"I clicked some commands and something red appeared."',
          '"The dataset is gone; nothing can be done."',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. No evidence and a hardware conclusion from a software symptom. Review Lesson 5 (this lesson) on report shape.',
          'Correct. Finding + exact commands used as evidence + fix direction, with no blame and no guessing.',
          'Wrong. Vague actions and unnamed output cannot be acted on. Review Lesson 5 (this lesson) and Lesson 4 — Get Help, Run a Tool, and Read Output on reading red errors calmly.',
          'Wrong. A missing listing entry is usually a wrong folder; claim nothing is "gone" without Get-Location and Get-ChildItem evidence. Review Lesson 2 — Navigate Folders with PowerShell.',
        ],
        reviewLessonId: 'm4-l5',
        reviewLessonIdsByOption: [['m4-l5'], [], ['m4-l5', 'm4-l4'], ['m4-l2']],
      },
    ],
    keyTerms: [
      {
        term: 'Not recognized error',
        definition: 'PowerShell\'s message that no command by that exact name exists — usually a typo or an uninstalled tool.',
      },
      {
        term: 'Wrong-folder signature',
        definition: 'A command runs but expected files are absent from the listing, because the shell is standing in a different folder.',
      },
      {
        term: 'Diagnostic routine',
        definition: 'Read the exact error, check location (Get-Location), check the command (Get-Command), check contents (Get-ChildItem); then fix one thing and verify.',
      },
      {
        term: 'Evidence',
        definition: 'Specific command output (locations, listings, lookup results) that supports a finding.',
      },
      {
        term: 'Fix one thing and verify',
        definition: 'The habit of changing a single factor, rerunning, and confirming with fresh output.',
      },
      {
        term: 'Simulated scenario',
        definition: 'A clearly labeled invented situation used for practice; none of its names, files, or outputs are real.',
      },
    ],
    recallCards: [
      {
        id: 'M4L5-RC1',
        front: 'What is the four-step command-line diagnostic routine?',
        back: 'Read the exact error, check Get-Location, check Get-Command for the name, check Get-ChildItem for contents — then fix one thing and verify.',
      },
      {
        id: 'M4L5-RC2',
        front: 'What does "The term X is not recognized..." actually mean, and what are its two usual causes?',
        back: 'No command with that exact name is available; usually a typo or a tool that is not installed. Check with Get-Command X.',
      },
      {
        id: 'M4L5-RC3',
        front: 'A listing does not show expected files. What is the most likely cause and the cheapest check?',
        back: 'You are in the wrong folder; run Get-Location and compare with the expected path, then Set-Location to the right folder.',
      },
      {
        id: 'M4L5-RC4',
        front: 'What three elements belong in a command-line diagnostic report?',
        back: 'The finding (cause), the evidence (exact commands and what they showed), and the fix direction.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, PowerShell 101 — Chapter 2: The Help System — supports Get-Command as the way to find commands and confirm a name exists',
        url: 'https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system',
      },
      {
        title:
          'Microsoft Learn, Get-Location reference — supports confirming the current directory as location evidence',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location',
      },
      {
        title:
          'Microsoft Learn, Get-ChildItem reference — supports listing folder contents as contents evidence',
        url: 'https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the exact wording of the "not recognized" error can vary slightly between PowerShell versions; the meaning (no command by that exact name) is stable.',
    ],
    verifyItems: [
      'Confirm all names, paths, tool names, and outputs in the lesson remain clearly labeled as simulated.',
      'Confirm the four-step routine uses only read-only commands (Get-Location, Get-Command, Get-ChildItem).',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm4-capstone',
  title: 'Capstone: Verify a Dataset Folder from the Command Line',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. A teammate left you a handoff note (full scenario below) and a PowerShell window.',
    'Your assignment: complete the five tasks below to verify the dataset folder and produce a readiness note. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all folder contents, files, and command outputs below are invented for this exercise',
    title: 'Handoff note "EvalKit" and laptop terminal (both simulated)',
    facts: [
      { label: 'Handoff note (simulated)', value: 'Dataset should be in C:\\Users\\Amina\\EvalData. Confirm prompts.jsonl and readme.txt are present, read the readme, create a folder named ReviewOutput for results, and confirm the checker command eval-check exists before tomorrow\'s run.' },
      { label: 'Terminal state (simulated)', value: 'PowerShell is open with prompt PS C:\\Users\\Amina>' },
      { label: 'Directory listing of EvalData (simulated)', value: 'readme.txt (2 KB), prompts.jsonl (640 KB), logs (folder)' },
      { label: 'Constraints', value: 'Use only read-only or clearly reversible commands; do not modify the dataset files' },
    ],
  },
  questions: [
    {
      id: 'm4-capstone-t1',
      prompt: 'Task 1 (20%) — First check. Before doing anything else, you want to confirm where the shell is standing. Which command does that?',
      options: [
        'Get-Location (alias pwd)',
        'Get-ChildItem',
        'New-Item -Name check -ItemType Directory',
        'Get-Help prompt',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Get-Location prints the current folder — the cheapest first check, and it matches the prompt.',
        'Wrong. That lists contents of the current folder without telling you which folder it is; the location question comes first. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Wrong. That creates a folder — a change, not a check, and the wrong habit to start with. Review Lesson 3 — Inspect Files and Create Folders Safely on safety classes.',
        'Wrong. Get-Help explains commands; it does not report your location. Review Lesson 4 — Get Help, Run a Tool, and Read Output.',
      ],
      reviewLessonId: 'm4-l2',
      reviewLessonIdsByOption: [[], ['m4-l2'], ['m4-l3'], ['m4-l4']],
    },
    {
      id: 'm4-capstone-t2',
      prompt: 'Task 2 (20%) — Reach and inspect the dataset folder. Which sequence follows the note correctly and safely?',
      options: [
        'New-Item EvalData -ItemType Directory, then Get-Content prompts.jsonl',
        'ipconfig, then ping EvalData',
        'Get-Command EvalData, then Set-Location ..',
        'Set-Location C:\\Users\\Amina\\EvalData, then Get-ChildItem and compare the listing with the note',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The note says the folder should already exist; creating it would mask a missing-dataset problem, and reading the whole 640 KB data file is not the check asked for. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. Network commands say nothing about local folders. Review Lesson 4 — Get Help, Run a Tool, and Read Output on what ipconfig is for.',
        'Wrong. Get-Command looks up commands, not folders, and Set-Location .. moves away from the dataset. Review Lesson 4 — Get Help, Run a Tool, and Read Output and Lesson 2 — Navigate Folders with PowerShell.',
        'Correct. An absolute path lands you in EvalData regardless of where you started, and Get-ChildItem confirms readme.txt, prompts.jsonl, and the logs folder against the note.',
      ],
      reviewLessonId: 'm4-l2',
      reviewLessonIdsByOption: [['m4-l3'], ['m4-l4'], ['m4-l4', 'm4-l2'], []],
    },
    {
      id: 'm4-capstone-t3',
      prompt: 'Task 3 (20%) — Read the readme without changing anything. Which command is correct?',
      options: [
        'Get-Content readme.txt',
        'Get-ChildItem readme.txt',
        'New-Item readme.txt -ItemType File',
        'Set-Location readme.txt',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Get-Content prints the file\'s text and is read-only — exactly "read without changing."',
        'Wrong. Get-ChildItem lists items and their sizes; it never shows a file\'s text. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. That would try to create a file that already exists — the opposite of reading, and it would error. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. Set-Location moves between folders; readme.txt is a file. Review Lesson 2 — Navigate Folders with PowerShell.',
      ],
      reviewLessonId: 'm4-l3',
      reviewLessonIdsByOption: [[], ['m4-l3'], ['m4-l3'], ['m4-l2']],
    },
    {
      id: 'm4-capstone-t4',
      prompt: 'Task 4 (20%) — Create the ReviewOutput folder as safely as possible. Which approach is best?',
      options: [
        'Run New-Item -Name ReviewOutput -ItemType Directory -Force five times to be sure',
        'Run New-Item -Name ReviewOutput -ItemType Directory -WhatIf first to preview, then the same command without -WhatIf, then Get-ChildItem to confirm',
        'Create it inside C:\\Windows so all users can find it',
        'Skip creating it; folders appear automatically when needed',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Repeating with -Force masks errors instead of reading them; one create plus verification is enough. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Correct. Preview, create, verify: -WhatIf shows intent, the real command creates, and Get-ChildItem confirms. Fully reversible via the Recycle Bin if it was a mistake.',
        'Wrong. Practice and output folders belong in your own area (like EvalData or Documents), never in system folders. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. Folders are created deliberately; the note explicitly asks you to create ReviewOutput. Review Lesson 3 — Inspect Files and Create Folders Safely.',
      ],
      reviewLessonId: 'm4-l3',
      reviewLessonIdsByOption: [['m4-l3'], [], ['m4-l3'], ['m4-l3']],
    },
    {
      id: 'm4-capstone-t5',
      prompt: 'Task 5 (20%) — Finish the readiness note. A colleague warns: "I typed evalcheck earlier and got a red not-recognized error." Which readiness note is correctly evidence-based?',
      options: [
        '"The checker is not installed; tomorrow\'s run is impossible."',
        '"The laptop needs a factory reset before tomorrow."',
        '"Ready: dataset folder confirmed (Get-ChildItem shows readme.txt, prompts.jsonl, logs); readme read; ReviewOutput created. Note: the command name is eval-check with a dash — evalcheck (no dash) is not recognized, which Get-Command confirms; run eval-check from inside EvalData tomorrow."',
        '"I saw red text, which means files were deleted."',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. "Not recognized" proves the name evalcheck does not exist, not that the tool is missing; check the spelling with Get-Command before concluding. Review Lesson 5 — Case Study and Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Wrong. A spelling mismatch does not justify erasing a computer. Review Lesson 5 — Case Study on proportionate fixes.',
        'Correct. Each claim is backed by a read-only check, and the colleague\'s error is explained by the exact-name rule with a working fix direction.',
        'Wrong. Red text marks an error — the command did not run and nothing changed. Review Lesson 4 — Get Help, Run a Tool, and Read Output on reading errors calmly.',
      ],
      reviewLessonId: 'm4-l5',
      reviewLessonIdsByOption: [['m4-l5', 'm4-l4'], ['m4-l5'], [], ['m4-l4']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm4-exam',
  title: 'Command Line Basics Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm4-exam-e1',
      prompt: 'Which pairing is correct?',
      options: [
        'Terminal — the program that runs commands; shell — the window.',
        'Terminal — the window; shell — the program inside it that reads and runs commands.',
        'Terminal — the prompt; shell — the folder.',
        'Terminal — the keyboard; shell — the screen.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. This reverses the two definitions. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Correct. The terminal displays and accepts text; the shell interprets and runs commands.',
        'Wrong. The prompt is the ready signal the shell prints; folders are file-system locations. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Wrong. Keyboard and screen are just hardware; the definitions are about software roles. Review Lesson 1 — Terminal, Shell, and Prompt.',
      ],
      reviewLessonId: 'm4-l1',
      reviewLessonIdsByOption: [['m4-l1'], [], ['m4-l1'], ['m4-l1']],
    },
    {
      id: 'm4-exam-e2',
      prompt: 'What does the PowerShell prompt PS C:\\Users\\Amina> tell you?',
      options: [
        'That a command is still running.',
        'That the last command failed.',
        'That the shell is ready for a command and is currently in the C:\\Users\\Amina folder.',
        'That the computer is offline.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. A visible prompt means the previous command finished and the shell is waiting. Review Lesson 1 — Terminal, Shell, and Prompt.',
        'Wrong. Errors appear as red text above a fresh prompt; the prompt itself just means ready. Review Lesson 1 — Terminal, Shell, and Prompt and Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Correct. Readiness plus current folder, in one glance.',
        'Wrong. The prompt carries no network information. Review Lesson 1 — Terminal, Shell, and Prompt.',
      ],
      reviewLessonId: 'm4-l1',
      reviewLessonIdsByOption: [['m4-l1'], ['m4-l1', 'm4-l4'], [], ['m4-l1']],
    },
    {
      id: 'm4-exam-e3',
      prompt: 'You are in C:\\Users\\Amina\\Documents and want to move up to C:\\Users\\Amina. Which command does that?',
      options: [
        'Set-Location .',
        'Set-Location ..',
        'Get-Location',
        'Get-ChildItem ..',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The single dot means this folder — you would stay put. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Correct. .. is the parent folder; Set-Location .. moves up one level.',
        'Wrong. Get-Location only reports where you are; it never moves. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Wrong. That lists the parent folder\'s contents without moving into it. Review Lesson 2 — Navigate Folders with PowerShell.',
      ],
      reviewLessonId: 'm4-l2',
      reviewLessonIdsByOption: [['m4-l2'], [], ['m4-l2'], ['m4-l2']],
    },
    {
      id: 'm4-exam-e4',
      prompt: 'Which is an absolute path?',
      options: [
        'Documents',
        '..',
        'C:\\Users\\Amina\\EvalData',
        '.\\readme.txt',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Documents resolves relative to the current folder. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Wrong. .. is the relative name for the parent folder. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Correct. It starts from the drive root C:\\, so it works from anywhere.',
        'Wrong. The leading . anchors it to the current folder — relative. Review Lesson 2 — Navigate Folders with PowerShell.',
      ],
      reviewLessonId: 'm4-l2',
      reviewLessonIdsByOption: [['m4-l2'], ['m4-l2'], [], ['m4-l2']],
    },
    {
      id: 'm4-exam-e5',
      prompt: 'Which of these commands is read-only?',
      options: [
        'New-Item -Name out -ItemType Directory',
        'Get-Content readme.txt',
        'Any command ending in -ItemType File -Value "x"',
        'Set-Location Documents',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. New-Item creates something — a reversible change, not read-only. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Correct. Get-Content only reads the file and prints its text.',
        'Wrong. That creates a file with content — a reversible change, not read-only. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. Set-Location changes the shell\'s current folder. It is harmless and instantly reversible, but it is a change of state, not a read. Review Lesson 2 — Navigate Folders with PowerShell and Lesson 3 — Inspect Files and Create Folders Safely on the three safety classes.',
      ],
      reviewLessonId: 'm4-l3',
      reviewLessonIdsByOption: [['m4-l3'], [], ['m4-l3'], ['m4-l2', 'm4-l3']],
    },
    {
      id: 'm4-exam-e6',
      prompt: 'Why run a create command with -WhatIf first?',
      options: [
        'To make the command run faster.',
        'To hide the command from the history.',
        'To preview what the command would do before committing to it.',
        'To give the command administrator rights.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. -WhatIf does not change performance; it changes whether anything happens at all. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Wrong. -WhatIf has nothing to do with history. Review Lesson 3 — Inspect Files and Create Folders Safely.',
        'Correct. It prints the intended action without performing it — a free safety preview.',
        'Wrong. -WhatIf never changes permissions; run elevated only when absolutely necessary. Review Lesson 1 — Terminal, Shell, and Prompt and Lesson 3 — Inspect Files and Create Folders Safely.',
      ],
      reviewLessonId: 'm4-l3',
      reviewLessonIdsByOption: [['m4-l3'], ['m4-l3'], [], ['m4-l1', 'm4-l3']],
    },
    {
      id: 'm4-exam-e7',
      prompt: 'You have never used a command before. What is the expert habit from Microsoft\'s PowerShell 101?',
      options: [
        'Memorize every parameter before touching the keyboard.',
        'Guess parameters until one works.',
        'Copy the longest matching command from a forum.',
        'Find it with Get-Command, then read Get-Help (for example with -Examples or -Online) before running it.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The lesson of PowerShell 101 is the opposite: experts do not memorize, they look things up. Review Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Wrong. Guessing wastes time and can run something unintended. Review Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Wrong. Blindly copied commands are exactly what this course warns against; verify with help first. Review Lesson 1 — Terminal, Shell, and Prompt and Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Correct. Find, verify, run, read — the help system is the skill.',
      ],
      reviewLessonId: 'm4-l4',
      reviewLessonIdsByOption: [['m4-l4'], ['m4-l4'], ['m4-l1', 'm4-l4'], []],
    },
    {
      id: 'm4-exam-e8',
      prompt: 'How do options differ between cmdlets and native commands such as ipconfig?',
      options: [
        'Cmdlets use dash parameters (Get-Content log.txt -TotalCount 5); native tools commonly use slashes (ipconfig /all).',
        'Both must use slashes.',
        'Both must use Verb-Noun names.',
        'Native commands cannot run inside PowerShell.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Two styles, one window: Verb-Noun cmdlets with dash parameters, and older native tools with their own slash conventions.',
        'Wrong. Cmdlet parameters use dashes. Review Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Wrong. Only cmdlets follow Verb-Noun; ipconfig.exe predates it. Review Lesson 4 — Get Help, Run a Tool, and Read Output.',
        'Wrong. Microsoft\'s documentation explicitly notes native commands such as ipconfig.exe and ping.exe run from PowerShell. Review Lesson 4 — Get Help, Run a Tool, and Read Output and Lesson 1 — Terminal, Shell, and Prompt.',
      ],
      reviewLessonId: 'm4-l4',
      reviewLessonIdsByOption: [[], ['m4-l4'], ['m4-l4'], ['m4-l4', 'm4-l1']],
    },
    {
      id: 'm4-exam-e9',
      prompt: 'You type a checker command and see "The term ... is not recognized as the name of a cmdlet, function, script file, or operable program." What should you do first?',
      options: [
        'Delete the dataset and start over.',
        'Assume the tool is broken and email the vendor.',
        'Check the exact name with Get-Command and compare its spelling with the instructions.',
        'Turn off the laptop for an hour.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Deleting data is never a response to a name-lookup error — and deletion commands are outside this course entirely. Review Lesson 5 — Case Study and Lesson 3 — Inspect Files and Create Folders Safely on safety classes.',
        'Wrong. No evidence of a broken tool exists yet; the name check comes first. Review Lesson 5 — Case Study.',
        'Correct. The message means no command by that exact name exists; a typo is the most common cause and Get-Command settles it in seconds.',
        'Wrong. Waiting changes nothing about a misspelled or missing command name. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm4-l5',
      reviewLessonIdsByOption: [['m4-l5', 'm4-l3'], ['m4-l5'], [], ['m4-l5']],
    },
    {
      id: 'm4-exam-e10',
      prompt: 'In the case-study routine, why is Get-Location step two, right after reading the error?',
      options: [
        'Because most "missing file" symptoms are really the shell standing in the wrong folder, and location is the cheapest fact to check.',
        'Because Get-Location repairs the file system.',
        'Because the prompt is always wrong and must be replaced.',
        'Because errors never mention locations.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Wrong-folder is the most common cause of "the files are missing," and one read-only command rules it in or out.',
        'Wrong. Get-Location only reports; it changes nothing. Review Lesson 2 — Navigate Folders with PowerShell.',
        'Wrong. The prompt reliably shows the current folder; Get-Location simply prints the same fact explicitly. Review Lesson 1 — Terminal, Shell, and Prompt and Lesson 2 — Navigate Folders with PowerShell.',
        'Wrong. Whether or not an error mentions a location, checking your own location is still step two of the routine. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm4-l5',
      reviewLessonIdsByOption: [[], ['m4-l2'], ['m4-l1', 'm4-l2'], ['m4-l5']],
    },
  ],
}
