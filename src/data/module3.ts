import type { Assessment, Lesson } from '@/types/learning'

// Module 3 — Files, Folders, and Paths.
// Drafted against the shared full-course prompt; sources verified October 2026.
// Do not renumber IDs. All scenarios are labeled simulated.

export const lessons: Lesson[] = [
  {
    id: 'm3-l1',
    number: 1,
    title: 'Files, Folders, and Extensions',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator handle datasets, prompts, and result files without losing them, misreading them, or opening something dangerous.',
    goal: 'By the end of this lesson you can explain what files, folders, and extensions are, how the file system organizes them, and why showing extensions is a safety habit.',
    why: 'AI evaluation work is file work: datasets arrive as files, prompts live in files, results export to files. Nearly every "the tool cannot find my data" problem, and more than a few malware infections, trace back to not understanding the file name on the screen.',
    explanation: [
      'A file is a named container of data stored on a drive: a document, a photo, a dataset, a program. Along with its contents, a file carries metadata — facts about itself such as its size and when it was last modified. A folder (also called a directory) is a container that groups files and other folders. Folders inside folders form a tree, which is how thousands of files stay findable.',
      'The file system is the part of the operating system (Module 2) that organizes and tracks all of this: where each file physically lives, what it is named, and which folder holds it. On modern Windows the file system is NTFS; you do not need its internals, just the word and the fact that it is what makes save, open, move, and search work.',
      'A file name has two parts: the base name you choose and an optional extension after a period, like report.pdf. The extension signals the file\'s type, and Windows uses it to decide which app opens the file when you double-click it. Extensions you will meet constantly: .txt (plain text), .csv (a data table as text), .pdf (fixed-layout document), .docx (Word document), .xlsx (Excel workbook), .png and .jpg (images), .zip (compressed bundle), and .exe (a program). In AI work you will also meet .json and .jsonl — structured data formats Module 8 covers in depth.',
      'Two safety facts. First, Windows may hide extensions for known types, so a file can display as report when it is really report.pdf — turn extensions on (File Explorer → View → Show → File name extensions) so you always see the full truth. Second, the classic disguise trick is a double extension: invoice.pdf.exe is not a PDF, it is a program wearing a PDF\'s name. With extensions visible, the trick is visible too. And note: renaming a file to change its extension does not convert the file — it only changes the label.',
      'A brief file-system history. Early personal-computer file systems were far stricter than today\'s. The FAT system used with MS-DOS limited names to the 8.3 rule: at most eight characters, a period, and a three-character extension — which is why ancient files have cramped names like EVALRPT1.XLS. Microsoft\'s NTFS, introduced with Windows NT in 1993 and now the Windows default, lifted that limit with long file name support — while still storing a short 8.3 alias for old programs. The folder tree itself is older still: hierarchical file systems spread with time-sharing systems like Unix in the late 1960s and 1970s, and every device you own uses the same idea.',
    ],
    analogy:
      'A drive is a filing building. Folders are cabinets, drawers, and folders-within-folders; files are the documents; the file system (NTFS) is the building\'s card catalog and clerk, tracking exactly which drawer holds what. The extension is the document\'s cover color: blue for spreadsheets, red for photos — and the color is what the receptionist (Windows) uses to route it to the right reader. Hiding extensions is like stripping the covers off: tidy-looking, right up until someone hands you a document labeled "contract" that is actually a set of instructions to change the locks (.exe).',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: A teammate shares three files: eval-notes.txt, eval-data.csv, and eval-summary.pdf (all simulated practice files). You are asked: which opens in a text editor, which loads as a table, which is for reading only?',
        'Read the extensions: .txt is plain text, .csv is a table stored as text, .pdf is a fixed-layout document.',
        'Match to apps: the text editor opens .txt (and can open .csv too, showing raw commas); the spreadsheet app presents .csv as rows and columns; the PDF reader presents .pdf as it was exported.',
        'Predict the tool behavior: an evaluation tool asking for "a CSV dataset" wants eval-data.csv — not the .pdf summary, however similar the numbers look on screen.',
        'Notice the method: the extension told you the type before you opened anything. That is why evaluators keep extensions visible.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'Open File Explorer (taskbar folder icon, or Windows key + E) and go to Documents.',
        'Select View → Show → File name extensions, so every file shows its full name. This is a display setting; it changes nothing about your files.',
        'Look at five files and name each type from its extension, without opening them.',
        'Open Downloads the same way — downloads are where disguised files usually arrive, so practice reading full names there.',
        'On your Samsung phone: open the My Files app and notice the same two ideas — files grouped in folders, types shown by icons and extensions.',
      ],
    },
    mistakes: [
      'Leaving extensions hidden. You cannot spot a disguised file, or tell report.csv from report.pdf, when half the name is invisible.',
      'Thinking renaming changes the type. Renaming photo.png to photo.pdf makes a mislabeled image, not a PDF; conversion needs an app that exports the format.',
      'Trusting a double extension. invoice.pdf.exe is a program; the last extension is the real one.',
      'Treating the desktop or Downloads as organization. They are landing zones; folders are organization.',
      'Using "file" and "folder" interchangeably in reports. One holds data, the other holds files and folders — the difference matters when you describe where something went.',
    ],
    quickCheck: [
      {
        id: 'm3-l1-q1',
        prompt: 'What is a folder?',
        options: [
          'A single document stored on the drive.',
          'The part of Windows that tracks file contents.',
          'A container that groups files and other folders, forming the tree that keeps files findable.',
          'A program that opens documents.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. A single document is a file; a folder holds files. Review this lesson\'s Plain explanation.',
          'Wrong. That describes the file system (NTFS), which manages files and folders alike.',
          'Correct. Folders contain files and folders; nesting them builds the hierarchy.',
          'Wrong. Opening apps is the job Windows does using the extension; a folder is storage structure, not software.',
        ],
        reviewLessonId: 'm3-l1',
      },
      {
        id: 'm3-l1-q2',
        prompt: 'What does Windows use a file\'s extension for?',
        options: [
          'To decide which app opens the file when you double-click it, and to signal the file\'s type to you.',
          'To encrypt the file automatically.',
          'To compress the file to save space.',
          'To back the file up to the cloud.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Extension → type → default app. It is also your fastest honesty check on what a file really is.',
          'Wrong. Extensions are labels; they perform no encryption.',
          'Wrong. Compression is a separate action (creating a .zip, Lesson 4); an extension alone compresses nothing.',
          'Wrong. Backup is done by tools such as File History (Lesson 4), not by the extension.',
        ],
        reviewLessonId: 'm3-l1',
      },
      {
        id: 'm3-l1-q3',
        prompt: 'A downloaded file shows as invoice.pdf with extensions hidden. With extensions turned on it reads invoice.pdf.exe. What is it?',
        options: [
          'A PDF document, because the first extension says pdf.',
          'A broken file that should be repaired.',
          'A text file, because exe means editable text.',
          'A program wearing a document\'s name — the last extension is the real one, so do not open it.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. The final extension governs: .exe means executable program. This is exactly the disguise trick this lesson warns about.',
          'Wrong. Nothing is broken; the file is deliberately mislabeled, and "repairing" is not the issue — not opening it is.',
          'Wrong. .exe means executable program, not editable text (.txt).',
          'Correct. Double extensions are a classic disguise; visible extensions expose it instantly.',
        ],
        reviewLessonId: 'm3-l1',
      },
    ],
    keyTerms: [
      {
        term: 'File',
        definition: 'A named container of data on a drive, with metadata such as size and modified date.',
      },
      {
        term: 'Folder (directory)',
        definition: 'A container that groups files and other folders, forming a tree.',
      },
      {
        term: 'File system',
        definition: 'The OS component that organizes and tracks files and folders; on modern Windows it is NTFS.',
      },
      {
        term: 'Extension',
        definition: 'The part of a file name after the final period (e.g., .csv, .exe) signaling the file\'s type.',
      },
      {
        term: '8.3 file name',
        definition: 'The old MS-DOS/FAT limit: eight characters, a period, three-character extension; NTFS keeps short aliases for compatibility.',
      },
      {
        term: 'Double extension',
        definition: 'A disguise like invoice.pdf.exe where a program hides behind a document\'s name; the last extension is real.',
      },
      {
        term: 'Metadata',
        definition: 'Facts about a file rather than its contents — size, type, dates.',
      },
    ],
    recallCards: [
      {
        id: 'M3L1-RC1',
        front: 'What is the difference between a file and a folder?',
        back: 'A file is a named container of data; a folder is a container that groups files and other folders into a tree.',
      },
      {
        id: 'M3L1-RC2',
        front: 'What does a file extension do?',
        back: 'It signals the file\'s type, and Windows uses it to choose which app opens the file.',
      },
      {
        id: 'M3L1-RC3',
        front: 'How do you make Windows show full file extensions, and why?',
        back: 'File Explorer → View → Show → File name extensions; so disguised names (invoice.pdf.exe) and look-alike types are visible.',
      },
      {
        id: 'M3L1-RC4',
        front: 'Does renaming photo.png to photo.pdf convert it? Explain.',
        back: 'No. Renaming changes the label, not the contents; conversion requires an app that exports the target format.',
      },
      {
        id: 'M3L1-RC5',
        front: 'What was the 8.3 rule, and what changed it?',
        back: 'MS-DOS/FAT limited names to 8 characters plus a 3-character extension; NTFS (Windows NT, 1993) added long file names while keeping 8.3 aliases for old programs.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Common file name extensions in Windows" — supports extension meanings (.txt, .csv, .pdf, .docx, .xlsx, .png/.jpg, .zip, .exe) and Windows using extensions to choose an app',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows',
      },
      {
        title:
          'Microsoft Support, "File Explorer in Windows" — supports the View → Show → File name extensions setting',
        url: 'https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows',
      },
      {
        title:
          'Microsoft Learn, "NTFS overview" — supports NTFS as the default file system of modern Windows and its long file names with stored 8.3 aliases for compatibility with the 8.3-limit era',
        url: 'https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-overview',
      },
      {
        title:
          'IBM Think, "What is an Operating System?" — supports hierarchical file systems spreading from time-sharing systems such as Unix',
        url: 'https://www.ibm.com/think/topics/operating-systems',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The View → Show → File name extensions path is current for Windows 11 as of October 2026; menu layouts can move between versions. The concepts (files, folders, extensions, 8.3 history) are stable.',
    ],
    verifyItems: [
      'Confirm the Microsoft extension list still includes the extensions cited (.txt, .csv, .pdf, .docx, .xlsx, .png, .jpg, .zip, .exe). (Support tables are revised occasionally.)',
      'Confirm the File Explorer page still documents View → Show → File name extensions on current Windows 11.',
      'Confirm the NTFS overview still states NTFS is the default Windows file system and documents 8.3 aliases.',
      'Verify the historical statement that NTFS was introduced with Windows NT in 1993 against a historical source before reusing it elsewhere; the cited NTFS overview supports the current file-system facts, not that date.',
    ],
  },
  {
    id: 'm3-l2',
    number: 2,
    title: 'File Explorer and Windows Paths',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator read and copy exact file locations, so "file not found" errors in AI tools become fixable in seconds.',
    goal: 'By the end of this lesson you can navigate File Explorer confidently and read, write, and copy a Windows path like C:\\Users\\Amina\\Documents\\eval\\results.csv.',
    why: 'AI tools routinely ask for a file location and fail with "file not found" when the location is wrong. An evaluator who can read a path — and copy the true path of a real file — turns a blocking error into a ten-second fix.',
    explanation: [
      'File Explorer is Windows\' built-in file management app. Open it from the taskbar folder icon or with Windows key + E. Its navigation pane (left side) offers Home (recent and pinned items, called Quick access in some versions), and This PC, which lists your drives. Double-click to move into folders; use the Back arrow or the address bar to move out.',
      'Each drive gets a letter followed by a colon; the main internal drive is almost always C:. The top of a drive is called its root, written C:\\ (drive letter, colon, backslash). Your personal folders — Documents, Downloads, Pictures, Desktop — live under C:\\Users\\ followed by your account name.',
      'A path is a file\'s full address: the drive, then each folder in order, then the file, separated by backslashes. Read C:\\Users\\Amina\\Documents\\eval\\results.csv left to right: on drive C:, in the Users folder, in Amina, in Documents, in eval, the file results.csv. A path is simply the tree from Lesson 1 written as text — every folder boundary is one backslash.',
      'File Explorer\'s address bar shows where you are as clickable breadcrumbs. Click an empty part of the address bar and the breadcrumbs become the path as plain text, which you can copy and paste into a tool\'s settings or an incident report. This single habit — paste the real path instead of typing it from memory — eliminates the most common "file not found" cause: typos and wrong folder guesses.',
      'Two clarifications evaluators need. First, Desktop and Downloads are real folders with real paths (like C:\\Users\\Amina\\Downloads), not special zones. Second, some tools want a folder path (ending at a folder) and some want a full file path (ending at the file); read what the tool asks for.',
    ],
    analogy:
      'A path is a postal address read the same way every time. C: is the city, each folder is a narrower district and street, and the file is the house. C:\\Users\\Amina\\Documents\\eval\\results.csv reads exactly like "City C, Users district, Amina street, Documents block, building eval, house results.csv." The address bar\'s click-to-copy is the difference between dictating an address from memory and handing over the printed envelope — one of those produces "addressee not found."',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation (labeled simulated): A practice tool "PromptPad" asks for the dataset location and you type, from memory, C:\\Users\\Amina\\Documents\\eval-data.csv. The tool reports: file not found.',
        'Open File Explorer and navigate to where the file actually is: This PC → C: → Users → Amina → Documents → eval.',
        'See the file: it is inside the eval folder, and its name is eval-data-v2.csv — two memory errors revealed at once (missing folder, wrong versioned name).',
        'Click the address bar to convert breadcrumbs to text: C:\\Users\\Amina\\Documents\\eval. Copy it, add the file name, and paste the full path into the tool: C:\\Users\\Amina\\Documents\\eval\\eval-data-v2.csv.',
        'Retest: the tool loads. The error was never the tool or the file — it was an incorrect address.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Press Windows key + E to open File Explorer. In the navigation pane, select This PC and open drive C:.',
        'Navigate to Users, then the folder with your account name, then Documents. Watch the address bar breadcrumbs grow at each level.',
        'Click an empty area of the address bar: the breadcrumbs switch to the plain-text path. Copy it with Ctrl + C and paste it into Notepad with Ctrl + V.',
        'Navigate to Downloads and repeat: copy its full path. Say out loud what each backslash-separated part means.',
        'Optional: in any folder, click one level of the address-bar breadcrumb to jump straight back up. Navigation both directions is the skill.',
      ],
    },
    mistakes: [
      'Typing paths from memory. Folder names and versioned file names drift from what you remember; copy the real path from the address bar instead.',
      'Confusing the file name with the path. results.csv is a name; C:\\Users\\Amina\\Documents\\eval\\results.csv is an address. Tools that say "not found" usually have the wrong address, not the wrong name.',
      'Assuming Downloads or Desktop are outside the folder tree. They are ordinary folders under C:\\Users\\<you> with ordinary paths.',
      'Mixing up slashes. Windows paths use the backslash (\\); the forward slash (/) is what web addresses use — Module 6 returns to this.',
      'Editing the breadcrumb address bar by hand and guessing. One wrong character is a wrong address; click through folders and let Explorer write the path.',
    ],
    quickCheck: [
      {
        id: 'm3-l2-q1',
        prompt: 'In the path C:\\Users\\Amina\\Documents\\eval\\results.csv, what is "eval"?',
        options: [
          'The drive letter.',
          'A folder inside Documents, which contains the file results.csv.',
          'The file\'s extension.',
          'The user account name.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The drive is C: — the first component. Review this lesson\'s Plain explanation of path parts.',
          'Correct. Reading left to right: C: → Users → Amina → Documents → eval → results.csv; every middle component is a folder.',
          'Wrong. The extension is .csv, after the final period in the file name.',
          'Wrong. The account name is Amina, the folder before Documents.',
        ],
        reviewLessonId: 'm3-l2',
      },
      {
        id: 'm3-l2-q2',
        prompt: 'A tool reports "file not found." What is the fastest reliable fix path?',
        options: [
          'Reinstall the tool.',
          'Turn the laptop off and on twice.',
          'Rename the file to something shorter and hope.',
          'Navigate to the file in File Explorer, click the address bar to reveal the true text path, copy it, and paste that exact path into the tool.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Reinstallation changes nothing about the address you gave the tool.',
          'Wrong. Restarts do not fix a mistyped or misremembered path.',
          'Wrong. Renaming guesses at the problem and can break other references; the path, not the name length, is the usual error.',
          'Correct. Copying the real path removes typos and wrong-folder guesses — the two main causes of "not found."',
        ],
        reviewLessonId: 'm3-l2',
      },
      {
        id: 'm3-l2-q3',
        prompt: 'Where do your Documents and Downloads folders physically live?',
        options: [
          'Under C:\\Users\\ followed by your account name.',
          'Directly at C:\\, outside any folder.',
          'Inside the Windows system folder.',
          'On the internet, which is why they need a browser.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. They are ordinary folders with ordinary paths, e.g. C:\\Users\\Amina\\Downloads.',
          'Wrong. The root of C: holds system-level folders, not your personal libraries.',
          'Wrong. The Windows folder belongs to the OS; your files live under your user profile.',
          'Wrong. These are local folders on your own drive; no network is involved.',
        ],
        reviewLessonId: 'm3-l2',
      },
    ],
    keyTerms: [
      {
        term: 'File Explorer',
        definition: 'Windows\' built-in app for navigating, opening, and managing files and folders (Windows key + E).',
      },
      {
        term: 'This PC',
        definition: 'The File Explorer view listing the computer\'s drives.',
      },
      {
        term: 'Drive letter',
        definition: 'The letter identifying a drive, such as C: for the main internal drive.',
      },
      {
        term: 'Path',
        definition: 'A file\'s full address: drive, then each folder in order, then the file, separated by backslashes.',
      },
      {
        term: 'Root',
        definition: 'The top of a drive, written C:\\; every path on that drive starts there.',
      },
      {
        term: 'Address bar',
        definition: 'The File Explorer bar showing the current location; click it to turn breadcrumbs into a copyable text path.',
      },
      {
        term: 'Backslash (\\)',
        definition: 'The character separating the parts of a Windows path; not the forward slash used in web addresses.',
      },
    ],
    recallCards: [
      {
        id: 'M3L2-RC1',
        front: 'How do you open File Explorer, and what is This PC?',
        back: 'Taskbar folder icon or Windows key + E; This PC is the view listing the computer\'s drives.',
      },
      {
        id: 'M3L2-RC2',
        front: 'Break down C:\\Users\\Amina\\Documents\\eval\\results.csv.',
        back: 'Drive C: → folder Users → folder Amina → folder Documents → folder eval → file results.csv.',
      },
      {
        id: 'M3L2-RC3',
        front: 'How do you get a copyable text path in File Explorer?',
        back: 'Click an empty area of the address bar to turn breadcrumbs into the plain-text path, then copy it.',
      },
      {
        id: 'M3L2-RC4',
        front: 'A tool says "file not found." What is the most common cause and fix?',
        back: 'A wrong or mistyped path; navigate to the real file in Explorer and paste its exact copied path into the tool.',
      },
      {
        id: 'M3L2-RC5',
        front: 'Where are Documents and Downloads located?',
        back: 'Under C:\\Users\\<your account name>, as ordinary folders with ordinary paths.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "File Explorer in Windows" — supports opening Explorer (taskbar or Windows key + E), Home/Quick access, This PC, and navigation basics',
        url: 'https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows',
      },
      {
        title:
          'Microsoft Learn, "Naming Files, Paths, and Namespaces" — supports backslash-separated path components, drive letters like C:\\, and the path as the string form of the folder hierarchy',
        url: 'https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file',
      },
      {
        title:
          'Microsoft Support, "Find your files and apps in Windows" — supports searching from Home, a folder like Downloads, or This PC for a slower in-depth search',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: File Explorer\'s look and the Home/Quick access naming change between Windows versions; verify on the device in front of you. Path structure (drive letter, backslashes, folder order) is stable.',
    ],
    verifyItems: [
      'Confirm Windows key + E and the address-bar click-to-text behavior on current Windows 11. (UI details can change.)',
      'Confirm the Microsoft Learn naming page still documents backslash separators and drive-letter paths.',
      'Confirm the Find-your-files page still distinguishes folder search from This PC search.',
    ],
  },
  {
    id: 'm3-l3',
    number: 3,
    title: 'Create, Rename, Move, Copy, and Search',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator organize evaluation materials deliberately and re-find anything in seconds instead of re-downloading or re-creating it.',
    goal: 'By the end of this lesson you can create folders, rename files without breaking them, move versus copy correctly, and search Windows effectively when something is not where you expected.',
    why: 'Evaluation projects generate dozens of files per week. The five verbs in this lesson are the entire difference between a colleague opening your project folder and understanding it, and a scavenger hunt ending in "I\'ll just re-download everything."',
    explanation: [
      'Create: in File Explorer, right-click empty space in a folder → New → Folder (or Text Document) and type the name. Name rules from Microsoft: a name cannot contain < > : " / \\ | ? * and must not end with a space or a period. Beyond the rules, build the habit of descriptive names: eval-set-v2.csv tells the future you what it is; final2.csv does not.',
      'Rename: right-click → Rename (or select and press F2). With extensions visible (Lesson 1), rename only the part before the final period. If you change the extension, Windows warns that the file might become unusable — that warning is the operating system saying "this changes the label, not the contents" (Lesson 1).',
      'Move versus copy — the distinction that bites: Copy (Ctrl + C) then Paste (Ctrl + V) duplicates the file; the original stays. Cut (Ctrl + X) then Paste moves it; the original leaves. Use move when you are organizing; use copy when you need the original to remain — for example, keeping the untouched raw dataset while editing a working copy. Delete sends items to the Recycle Bin, where they stay recoverable until the bin is emptied; Lesson 4 covers what happens next.',
      'Search: two doors, same engine. The taskbar Search box finds files, apps, and settings by name or keyword. In File Explorer, the search box searches the folder you are in plus everything beneath it — so search from Documents to hunt inside your work, or from This PC for a slower but thorough whole-computer search. Searching the right starting folder is the skill: narrow when you know the neighborhood, wide when you do not.',
      'The organizing habit that ties it together: before a project starts, create one project folder; as files arrive, move them from landing zones (Downloads, Desktop) into it; rename anything cryptic the day it arrives. Ten seconds of filing beats ten minutes of searching.',
    ],
    analogy:
      'Think of a community theater\'s costume loft. New folder = a labeled rack for this season\'s play. Rename = fixing a mislabeled hanger tag — the costume (contents) does not change, and changing the tag does not turn a cape into a crown. Copy = using the photocopier: the original pattern stays in the drawer. Move = carrying the garment bag to the other rack: it is gone from here. Search = asking the loft\'s librarian, who finds things fastest when you name the right floor. And the Recycle Bin is the donation bin by the door: retrievable until the truck comes.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation (labeled simulated): Your team starts "Project Heron." Deliverables will include a raw dataset, your working copies, and weekly result exports.',
        'Create: in Documents, create a folder project-heron, and inside it three folders: raw, working, results.',
        'Populate: the dataset arrives in Downloads as dataset-final(2).csv. Rename the downloaded copy\'s name is fine — but first move it: Cut from Downloads, Paste into raw, then Rename to heron-dataset-v1.csv.',
        'Work safely: Copy heron-dataset-v1.csv from raw into working, and edit only the copy. The original stays untouched — if an edit goes wrong, re-copy from raw.',
        'Re-find test: a week later you cannot remember where results went. Open File Explorer at project-heron (the right neighborhood) and search "results" — everything beneath appears. If that failed, search from This PC (the wide net).',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 5 minutes — full create-to-search cycle',
      steps: [
        'In Documents, create a folder named eval-practice (right-click → New → Folder).',
        'Inside it, create a text file (New → Text Document) and name it notes.txt. Type one line and save.',
        'Rename notes.txt to day1-notes.txt, changing only the part before the period. Then try renaming it to day1-notes — accept the warning dialog to see it, and re-add .txt afterward.',
        'Copy day1-notes.txt (Ctrl + C, Ctrl + V) so a copy appears; then Cut the copy and Paste it into a new subfolder archive. Confirm the copy is gone from eval-practice and present in archive.',
        'Press Windows key + E, go to Documents, and use the search box to find day1-notes. Then go up to This PC and run the same search — notice it takes longer but covers everything.',
      ],
    },
    mistakes: [
      'Using Cut when you meant Copy. A moved original is gone from its old location; if you needed it there, that is data loss by tidiness.',
      'Overwriting the raw original. Work on copies; the raw dataset is your evidence and your undo button.',
      'Accidentally deleting or changing the extension while renaming. Windows\' warning dialog is a stop sign; read it.',
      'Searching from the wrong starting folder and concluding "the file is gone." Search narrow if you know the neighborhood, from This PC if you do not.',
      'Names like final.csv, final2.csv, final-REAL.csv. Version with numbers or dates (v1, v2, 2026-10-15) so the newest is never ambiguous.',
      'Using forbidden characters in names. < > : " / \\ | ? * are rejected by Windows; names also cannot end in a space or period.',
    ],
    quickCheck: [
      {
        id: 'm3-l3-q1',
        prompt: 'You need to edit a dataset while keeping the original untouched in raw. Which actions are correct?',
        options: [
          'Copy the file from raw into working, and edit the copy; the original stays in raw.',
          'Cut the file from raw into working, and edit it there.',
          'Rename the raw file so it looks edited.',
          'Edit the raw file directly; the Recycle Bin keeps the old version.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Copy duplicates; the untouched original remains as evidence and undo.',
          'Wrong. Cut moves the only original into working, leaving nothing pristine in raw. Review this lesson\'s move-versus-copy explanation.',
          'Wrong. Renaming changes the label, not the contents — it protects nothing.',
          'Wrong. Editing overwrites the file in place; the Recycle Bin only holds deleted items, not previous versions. (Previous versions come from backups — Lesson 4.)',
        ],
        reviewLessonId: 'm3-l3',
      },
      {
        id: 'm3-l3-q2',
        prompt: 'While renaming report.csv you delete the .csv part and Windows warns the file might become unusable. What happened?',
        options: [
          'The file\'s contents were converted to another format.',
          'Nothing; the warning is decorative.',
          'You changed the type label Windows uses to pick an opening app; the contents are unchanged but double-clicking may open the wrong app or none.',
          'The file was moved to the Recycle Bin.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Renaming never converts contents; that is the Lesson 1 rule.',
          'Wrong. The warning is the OS flagging a real consequence: a missing or wrong extension breaks the type-to-app link.',
          'Correct. Re-adding .csv restores the correct label; the data was never touched.',
          'Wrong. Renaming is not deleting; nothing was moved anywhere.',
        ],
        reviewLessonId: 'm3-l3',
      },
      {
        id: 'm3-l3-q3',
        prompt: 'You know a file is somewhere inside your project folder, but not which subfolder. What is the best search?',
        options: [
          'Search from This PC, because wider is always better.',
          'Re-download the file; searching never works.',
          'Empty the Recycle Bin first to shrink the search space.',
          'Open the project folder in File Explorer and search there; the search covers that folder and everything beneath it.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. This PC search is the thorough-but-slow wide net, appropriate only when you do not know the neighborhood. Review this lesson\'s search guidance.',
          'Wrong. Searching is the skill this lesson teaches; re-downloading loses track of versions and wastes the file you already have.',
          'Wrong. The Recycle Bin has no effect on search scope; emptying it only destroys recoverable files (Lesson 4).',
          'Correct. Narrow search from the right neighborhood is fast and complete for everything below it.',
        ],
        reviewLessonId: 'm3-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Move (Cut + Paste)',
        definition: 'Relocating a file or folder so it leaves its old location.',
      },
      {
        term: 'Copy (Copy + Paste)',
        definition: 'Duplicating a file or folder so the original stays in place.',
      },
      {
        term: 'Rename',
        definition: 'Changing a file\'s name (F2 or right-click → Rename); changes the label, never the contents.',
      },
      {
        term: 'Recycle Bin',
        definition: 'Windows\' holding area for deleted items; recoverable until emptied.',
      },
      {
        term: 'Search scope',
        definition: 'Where a search starts: a folder searches that folder and below; This PC searches everything, more slowly.',
      },
      {
        term: 'Reserved characters',
        definition: 'Characters Windows forbids in file names: < > : " / \\ | ? *; names also cannot end in a space or period.',
      },
      {
        term: 'Versioned name',
        definition: 'A naming habit (v1, v2, or dates) that keeps the newest file unambiguous.',
      },
    ],
    recallCards: [
      {
        id: 'M3L3-RC1',
        front: 'What is the difference between Move and Copy?',
        back: 'Move (Cut + Paste) relocates the original; Copy (Copy + Paste) duplicates and keeps the original.',
      },
      {
        id: 'M3L3-RC2',
        front: 'Why edit a copy instead of the raw dataset?',
        back: 'The raw original is evidence and undo; work on a copy so a bad edit never destroys it.',
      },
      {
        id: 'M3L3-RC3',
        front: 'Which characters are forbidden in Windows file names?',
        back: '< > : " / \\ | ? * — and names must not end with a space or a period.',
      },
      {
        id: 'M3L3-RC4',
        front: 'What does the Recycle Bin do and not do?',
        back: 'It holds deleted items recoverably until emptied; it does not store previous versions of edited files.',
      },
      {
        id: 'M3L3-RC5',
        front: 'Where should you start a File Explorer search?',
        back: 'At the narrowest folder you are confident contains the file (it searches that folder and below); use This PC only when the neighborhood is unknown.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "File Explorer in Windows" — supports cut/paste move operations, views, and Explorer basics',
        url: 'https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows',
      },
      {
        title:
          'Microsoft Learn, "Naming Files, Paths, and Namespaces" — supports the reserved characters, the no-trailing-space-or-period rule, and case-insensitive names',
        url: 'https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file',
      },
      {
        title:
          'Microsoft Support, "Find your files and apps in Windows" — supports taskbar Search, searching from a folder like Downloads, and This PC as the slower in-depth search',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Context-menu layouts and search features evolve between Windows versions; verify click-paths on the device in front of you. Move/copy semantics, name rules, and search scope are stable concepts.',
    ],
    verifyItems: [
      'Confirm the reserved-character list on the Microsoft Learn naming page matches this lesson. (Stable, but re-check after edits.)',
      'Confirm right-click → New → Folder and F2 rename behavior on current Windows 11. (UI details can change.)',
      'Confirm the Find-your-files page still describes folder-scoped versus This PC search.',
    ],
  },
  {
    id: 'm3-l4',
    number: 4,
    title: 'Downloads, Archives, Backups, and Dataset Organization',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator receive vendor datasets safely, unpack them correctly, organize them so colleagues can follow, and survive an accidental delete.',
    goal: 'By the end of this lesson you can manage the Downloads folder, zip and unzip archives, explain and check a backup, and lay out a project folder a colleague can navigate.',
    why: 'Datasets for AI evaluation usually arrive as downloads bundled in archives, and the day something is deleted by accident is the wrong day to learn how backups work. This lesson is the receiving, unpacking, filing, and insurance routine in one.',
    explanation: [
      'Downloads is the folder where browsers save files by default: C:\\Users\\<you>\\Downloads. Treat it as a lobby, not a filing cabinet: receive there, then move (Lesson 3) items into their project folder the same day. "I downloaded it last week" plus a messy Downloads folder is how datasets get lost and how duplicates with names like data(1).csv and data(2).csv breed.',
      'An archive is a bundle: one file that packs many files and folders, usually compressed to be smaller. The common Windows format is .zip. To create one: right-click the file or folder → Compress to ZIP file (on some Windows 11 versions: Show more options → Send to → Compressed (zipped) folder). To unpack: right-click the .zip → Extract All and choose a destination (or drag items out). Current Windows also opens other archive types such as RAR, 7z, and TAR. The critical habit: extract before you work. Editing files from inside an archive window, or pointing an AI tool at a path inside a .zip, causes confusing errors — extract to a real folder first.',
      'Backups are the insurance. First line: the Recycle Bin (Lesson 3) catches deletes until emptied. Second line: File History — Windows can automatically keep copies of your libraries (Documents, Pictures, and more) on an external drive, and you can then restore a deleted file or an earlier version via the folder\'s "Restore previous versions." It is configured from Control Panel → System and Security → File History with an external drive connected. If a file is gone from the Recycle Bin and no backup exists, Microsoft\'s Windows File Recovery app is the last resort — a command-line tool whose commands belong to Module 4\'s skills; for now, know it exists and that acting quickly matters. The honest rule: no backup configured means a delete can be permanent, so check before you need it.',
      'Dataset organization for evaluation work — a convention, not a law: one folder per project; inside it raw (originals, never edited), working (your copies and scratch), and results (exports and reports). Keep the vendor\'s original archive untouched in raw as received. Use versioned names (Lesson 3). Six months later, or when a colleague picks up your project, this structure explains itself.',
    ],
    analogy:
      'Think of a mail room and an archive vault. Downloads is the mail room counter: parcels land there, but nothing should live there. A .zip is a shipping crate: cheaper to move, but you unpack it onto the shelf before using the contents — nobody reads a book still nailed inside the crate. File History is the vault\'s photocopier, quietly copying every shelf to off-site storage on a schedule; the Recycle Bin is the "returns" tray by the counter. And the raw folder is the evidence locker: sealed originals, signed in, never edited.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation (labeled simulated): A vendor emails a link; you download kingfisher-data-pack.zip (simulated) for Project Kingfisher. It contains the raw dataset and a README.',
        'Receive: the file lands in Downloads. Note its full name and size before doing anything — that is your record of what arrived.',
        'File: create Documents\\project-kingfisher with raw, working, results inside (Lesson 3).',
        'Extract: right-click the .zip → Extract All → choose project-kingfisher\\raw as the destination. Now the real files exist at real paths an AI tool can read.',
        'Verify and protect: open one extracted file to confirm it is intact; leave the original .zip untouched in raw as the as-received copy. Then check insurance: is File History on? If yes, project folders under Documents are covered; if no, that gap goes in today\'s notes, not next quarter\'s.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 5 minutes — archive and backup check',
      steps: [
        'Open Downloads (File Explorer → Downloads). Find the five most recent items. For each, decide: file it into a project folder, or leave it. Move at least one item using Cut + Paste.',
        'Right-click the eval-practice folder from Lesson 3 → Compress to ZIP file (on some Windows 11 versions: Show more options → Send to → Compressed (zipped) folder). A new .zip appears beside it.',
        'Right-click the new .zip → Extract All → choose a new destination folder and extract. Open the extracted copy and confirm day1-notes.txt survived the round trip.',
        'Check your insurance (look, do not change): open Control Panel → System and Security → File History and note whether it is on and which drive it uses. If it is off, note that as a finding — deciding to enable it is a household decision, but knowing the status is your job.',
        'Optional: open the Recycle Bin, find an item you deleted earlier, and right-click → Restore to watch it return to its original folder.',
      ],
    },
    mistakes: [
      'Working from inside the archive. Files in a .zip window are not at real paths; extract first, then point tools at the extracted folder.',
      'Treating Downloads as storage. Move arrivals into project folders; duplicates like data(2).csv are a symptom of skipped filing.',
      'Editing the raw original. Extract into raw, then copy into working; the vendor\'s as-received files stay untouched.',
      'Discovering backups are off on the day you need one. Check File History status before the accident; no configured backup means a delete can be permanent.',
      'Assuming the Recycle Bin catches everything. Very large files, some locations, and an emptied bin bypass it; it is the first line, not the only one.',
      'Renaming the archive to remember what is inside. Extract and file the contents; the .zip stays as the as-received original.',
    ],
    quickCheck: [
      {
        id: 'm3-l4-q1',
        prompt: 'A vendor dataset arrives as project-data.zip in Downloads. What is the correct sequence?',
        options: [
          'Open the zip, edit files directly inside the archive window, and point the AI tool at paths inside the zip.',
          'Delete the zip after reading the file list to save space.',
          'Move the zip into the project folder, then delete the extracted copies to avoid duplicates.',
          'Create the project folder, extract the archive into raw with Extract All, work from the extracted files, and keep the original zip untouched as the as-received copy.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Files inside an archive are not at real, stable paths; tools fail and edits misbehave. Extract first. Review this lesson\'s archive section.',
          'Wrong. The zip is your as-received original and your recovery if extraction or edits go wrong; keep it.',
          'Wrong. This inverts the practice: extracted files are what you use; the archive is what you keep.',
          'Correct. Receive, file, extract to a real folder, work from the extraction, preserve the original.',
        ],
        reviewLessonId: 'm3-l4',
      },
      {
        id: 'm3-l4-q2',
        prompt: 'You deleted results.csv yesterday and the Recycle Bin has been emptied. File History has been backing up Documents to an external drive. What can you do?',
        options: [
          'Nothing; emptied means gone, always.',
          'Restore the file (or the folder\'s earlier state) from File History — for example via the folder\'s Restore previous versions.',
          'Rename another file to results.csv.',
          'Re-run the whole evaluation from scratch without checking anything.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A configured backup is exactly the second line of defense for this situation. Review this lesson\'s backup section.',
          'Correct. File History keeps copies and previous versions; restore the file or roll the folder back to before the delete.',
          'Wrong. A renamed decoy has none of the data; this is fabrication, not recovery.',
          'Wrong. Checking the backup takes minutes; re-running is the fallback after recovery options fail, not the first move.',
        ],
        reviewLessonId: 'm3-l4',
      },
      {
        id: 'm3-l4-q3',
        prompt: 'Why does the project convention keep a raw folder separate from working?',
        options: [
          'Because raw files load faster.',
          'Because Windows requires a folder named raw.',
          'Because the untouched originals are your evidence and your undo: if an edit corrupts a working copy, you re-copy from raw; if a result is questioned, you can trace it to the as-received data.',
          'Because zipped files can only extract into a folder named raw.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Folder names have no effect on speed. Review this lesson\'s organization section.',
          'Wrong. The names are a convention for humans; Windows imposes no such requirement.',
          'Correct. Pristine originals make mistakes reversible and results defensible.',
          'Wrong. Archives extract to any destination you choose; the convention is about preserving originals, not a technical constraint.',
        ],
        reviewLessonId: 'm3-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Downloads folder',
        definition: 'The default landing folder for browser downloads (C:\\Users\\<you>\\Downloads); a lobby, not storage.',
      },
      {
        term: 'Archive (.zip)',
        definition: 'A single file bundling many files and folders, usually compressed; must be extracted before real use.',
      },
      {
        term: 'Extract',
        definition: 'Unpacking an archive\'s contents to a real folder (Extract All or drag out).',
      },
      {
        term: 'Backup',
        definition: 'A separate copy of files kept for recovery after deletion, damage, or loss.',
      },
      {
        term: 'File History',
        definition: 'Windows\' automatic backup of libraries to an external drive, supporting restore of deleted files and previous versions.',
      },
      {
        term: 'Restore previous versions',
        definition: 'Recovering an earlier state of a file or folder from File History.',
      },
      {
        term: 'raw / working / results',
        definition: 'A project-folder convention: untouched originals, editable copies, and outputs, kept separate.',
      },
    ],
    recallCards: [
      {
        id: 'M3L4-RC1',
        front: 'What should happen to a file after it lands in Downloads?',
        back: 'Move it into its project folder the same day; Downloads is a lobby, not a filing cabinet.',
      },
      {
        id: 'M3L4-RC2',
        front: 'How do you create and unpack a .zip in Windows?',
        back: 'Create: right-click → Compress to ZIP file (or Show more options → Send to → Compressed (zipped) folder on some Windows 11 versions). Unpack: right-click the .zip → Extract All to a chosen folder.',
      },
      {
        id: 'M3L4-RC3',
        front: 'Why must you extract an archive before pointing an AI tool at its files?',
        back: 'Files inside a .zip are not at real, stable paths; tools and edits misbehave until contents are extracted to a real folder.',
      },
      {
        id: 'M3L4-RC4',
        front: 'What are the three lines of defense against accidental deletion?',
        back: 'Recycle Bin (first), File History backups with previous versions (second), Windows File Recovery as last resort — and nothing helps if no backup was configured.',
      },
      {
        id: 'M3L4-RC5',
        front: 'What goes in raw, working, and results?',
        back: 'raw: untouched as-received originals; working: your editable copies; results: exports and reports.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Zip and unzip files" — supports ZIP creation, Extract All, drag-out extraction, and current Windows support for RAR, 7z, and TAR',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files',
      },
      {
        title:
          'Microsoft Support, "Backup and restore with File History" — supports File History setup (Control Panel → System and Security), automatic copies of libraries to an external drive, and Restore previous versions',
        url: 'https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history',
      },
      {
        title:
          'Microsoft Support, "Windows File Recovery" — supports the last-resort recovery app for files not in the Recycle Bin and the act-quickly guidance',
        url: 'https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Supported archive formats expanded recently (Windows 11 version 24H2 added RAR, 7z, TAR), and ZIP creation commands can appear in different context-menu locations between Windows 11 versions; verify the current list and click-path on the Microsoft page and your device. Extraction, Recycle Bin, and File History concepts are stable.',
      'Freshness note: Backup feature naming and placement in Windows have shifted over the years; the File History page and Control Panel path were verified October 2026.',
    ],
    verifyItems: [
      'Confirm the Zip-and-unzip page still lists the ZIP creation path taught here and extraction via Extract All, and check its current supported-format list. (Menu paths and format support can change.)',
      'Confirm the File History page still documents Control Panel → System and Security → File History and Restore previous versions.',
      'Confirm the raw/working/results convention in this lesson is presented as a convention, not a Windows requirement.',
    ],
  },
  {
    id: 'm3-l5',
    number: 5,
    title: 'Case Study: The Evaluation Dataset Is Missing',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the file emergency evaluators actually face — "the dataset is gone and the run is tomorrow" — with a search routine instead of panic.',
    goal: 'By the end of this lesson you can run the full missing-file routine — search, Recycle Bin, Downloads and archives, backup restore — and report what happened with evidence and prevention.',
    why: 'A missing dataset the day before an evaluation run is a career-defining small moment. The evaluator who methodically searches, checks the Recycle Bin, and re-extracts the vendor\'s original archive solves it in twenty minutes; the one who renames a look-alike file from Downloads poisons tomorrow\'s results instead.',
    explanation: [
      'Note: All names, paths, files, and archives in this lesson are a clearly labeled simulation created for practice. They are not real projects or datasets.',
      'Files rarely vanish; they get misplaced, misnamed, left inside archives, or — more rarely — deleted. So the routine checks the likely places before the dramatic ones, and every check is evidence you will write down.',
      'Step one — search wide: from This PC, search the exact file name; if that fails, search the extension (for example *.csv) to catch a rename. A file that was moved is found here (Lesson 3).',
      'Step two — check the Recycle Bin: a deleted file usually sits there, one right-click → Restore from solved (Lesson 4). While you are there, note whether the bin was recently emptied — that changes the next steps.',
      'Step three — check the landing zones and archives: was the file ever moved out of Downloads? Is it still inside the vendor\'s .zip, never extracted? "Missing" often means "still in the crate" (Lesson 4).',
      'Step four — restore from backup: if File History covers the folder, restore the file or the folder\'s earlier state via Restore previous versions (Lesson 4).',
      'Step five — escalate with evidence: if all of the above fail, the last resort is a recovery tool such as Windows File Recovery (act quickly; it is a command-line tool, a Module 4 skill) or a re-request from the vendor — reported with everything you already ruled out.',
      'The report closes the loop: what was missing, where it was found (or what was ruled out), how it was restored and verified, and one prevention change — backups configured, files moved out of Downloads the day they arrive, originals kept in raw.',
    ],
    analogy:
      'A library reports a book missing before an exhibition. The librarian does not first accuse a thief or reprint the book. They check the returns cart (Recycle Bin), search the catalog across every floor (This PC search), check the unopened delivery crates in the mail room (Downloads and archives), and only then consult the off-site duplicates (File History). And when the book turns up still inside its crate, the incident report says exactly that — plus the new rule that crates get unpacked on arrival day.',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "eval_dataset_v3.csv is missing from Documents\\project-falcon\\raw. The evaluation run is tomorrow. A teammate offers to rename data(2).csv from Downloads to replace it."',
        'Search wide: This PC search for eval_dataset_v3.csv — no result. Search *.csv — finds data(2).csv and last quarter\'s data, but not the file. Evidence: the file is not sitting under another project name on this PC.',
        'Recycle Bin: empty, and it was emptied two days ago. Evidence: a recent delete would not be recoverable here.',
        'Landing zones and archives: Downloads contains falcon-pack.zip (simulated), the vendor archive downloaded last week, size 4.2 MB. Opening it shows eval_dataset_v3.csv inside — the dataset was never extracted; someone had been working from inside the archive window.',
        'Restore: Extract All from falcon-pack.zip into project-falcon\\raw, open the file, and verify it (row count matches the vendor README, simulated). Decline the rename plan: data(2).csv is an unknown duplicate and would have silently corrupted the evaluation.',
        'Report and prevention: "File was never extracted from the vendor archive; restored via Extract All into raw and verified against the README. Prevention: extract-on-arrival rule, File History enabled for Documents, and raw originals kept sealed."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated missing-file drill, about 5 minutes',
      steps: [
        'Re-read the ticket in the Worked example and hide the analysis.',
        'Write your own five steps in order before comparing: where do you look first, second, third?',
        'Simulated branch: your This PC search finds eval_dataset_v3.csv — inside Documents\\old-stuff instead. Write the one-line finding and the fix (move, not copy? or copy then tidy?).',
        'Simulated branch: searches fail, Recycle Bin is empty, and no archive exists, but File History covers Documents. Write the restore step you would use.',
        'Draft the final two-sentence incident report: finding with evidence, plus one prevention rule. Compare with the Worked example.',
      ],
    },
    mistakes: [
      'Renaming a look-alike file as a "replacement." A duplicate like data(2).csv is unverified data; substituting it fabricates evidence and can invalidate the evaluation.',
      'Concluding "deleted" before searching. Moved and never-extracted files are more common than deleted ones; search first.',
      'Working from inside archives. If the daily workflow reads files through the .zip window, the "missing" bug is guaranteed to recur.',
      'Re-requesting from the vendor as a first step. It is a valid last resort, but it wastes a day when the file was in Downloads all along — and the ticket will say so.',
      'Reporting without prevention. "Found it" closes today; the extraction or backup rule closes the whole class of problem.',
    ],
    quickCheck: [
      {
        id: 'm3-l5-q1',
        prompt: 'A teammate reports a dataset file "gone" from its project folder. What is the correct first move?',
        options: [
          'Re-download the dataset immediately.',
          'Empty the Recycle Bin so recovery tools run faster.',
          'Search from This PC for the exact file name (then the extension if needed), and check the Recycle Bin.',
          'Conclude the drive is failing and stop all work.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Re-downloading before searching may create yet another duplicate and proves nothing about what happened. Review Lesson 3 — Create, Rename, Move, Copy, and Search on search scope.',
          'Wrong. Emptying the Recycle Bin destroys the cheapest recovery path — the opposite of this routine. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
          'Correct. Misplaced beats deleted in probability; the wide search and the Recycle Bin settle most cases in minutes.',
          'Wrong. Nothing in "one missing file" implicates hardware; location questions come first. Review Lesson 5 — Case Study: The Evaluation Dataset Is Missing, diagnostic routine.',
        ],
        reviewLessonId: 'm3-l5',
        reviewLessonIdsByOption: [['m3-l3'], ['m3-l4'], [], ['m3-l5']],
      },
      {
        id: 'm3-l5-q2',
        prompt: 'Searches find nothing and the Recycle Bin is empty. The dataset originally arrived last week as a vendor archive. What is the next check?',
        options: [
          'Give up and re-run last quarter\'s data instead.',
          'Check Downloads for the original archive; if the dataset is still inside it, extract it into raw and verify it.',
          'Run Windows File Recovery immediately, before any other check.',
          'Rename the largest CSV in Downloads to the missing file\'s name.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Substituting last quarter\'s data fabricates results; the archive check takes minutes. Review Lesson 5 — Case Study: The Evaluation Dataset Is Missing, diagnostic routine.',
          'Correct. "Missing" often means "never extracted"; the as-received archive is the authoritative source, and verification (like a row count) confirms it.',
          'Wrong. File Recovery is the last resort after search, Recycle Bin, archives, and backups; it is also slower and needs care. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
          'Wrong. A renamed duplicate is unverified data presented as the original — fabrication, not recovery. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization on preserving originals.',
        ],
        reviewLessonId: 'm3-l5',
        reviewLessonIdsByOption: [['m3-l5'], [], ['m3-l4'], ['m3-l4']],
      },
      {
        id: 'm3-l5-q3',
        prompt: 'Which missing-file report is written correctly?',
        options: [
          '"eval_dataset_v3.csv (simulated) was never extracted from the vendor archive falcon-pack.zip (simulated). Evidence: This PC search and Recycle Bin empty; archive found in Downloads containing the file. Restored via Extract All into raw and verified against the README row count. Prevention: extract-on-arrival rule and File History enabled for Documents."',
          '"The file was deleted by Windows."',
          '"Someone moved it; not my responsibility to find it."',
          '"Missing. Replaced it with data(2).csv from Downloads, renamed to match."',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Finding, evidence in the order checked, restoration, verification, and prevention — the complete shape.',
          'Wrong. Blame on the OS with zero evidence, and factually unjustified by anything gathered. Review Lesson 5 — Case Study: The Evaluation Dataset Is Missing, Worked example.',
          'Wrong. An accusation is not evidence, and the search routine is precisely the evaluator\'s job. Review Lesson 5 — Case Study: The Evaluation Dataset Is Missing, diagnostic routine.',
          'Wrong. A renamed duplicate is unverified data standing in for the original; results built on it are invalid. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        ],
        reviewLessonId: 'm3-l5',
        reviewLessonIdsByOption: [[], ['m3-l5'], ['m3-l5'], ['m3-l4']],
      },
    ],
    keyTerms: [
      {
        term: 'Missing-file routine',
        definition: 'The ordered checks — wide search, Recycle Bin, landing zones and archives, backup restore, then escalate — for a file that is not where it should be.',
      },
      {
        term: 'As-received copy',
        definition: 'The untouched original download or archive, preserved so any working file can be traced or rebuilt.',
      },
      {
        term: 'Restore (Recycle Bin)',
        definition: 'Right-click → Restore returns a deleted item to its original folder.',
      },
      {
        term: 'Restore previous versions',
        definition: 'File History\'s way to recover a deleted file or roll a folder back to an earlier state.',
      },
      {
        term: 'Verification',
        definition: 'Confirming a restored or extracted file is the right one — for example, matching a documented row count.',
      },
      {
        term: 'Prevention rule',
        definition: 'The process change in a report (extract-on-arrival, backups on) that stops the incident class from recurring.',
      },
    ],
    recallCards: [
      {
        id: 'M3L5-RC1',
        front: 'Recite the missing-file routine in order.',
        back: 'Search wide (This PC, exact name then extension) → Recycle Bin → landing zones and archives (Downloads, .zip) → backup restore (File History) → escalate with evidence (recovery tool or vendor re-request).',
      },
      {
        id: 'M3L5-RC2',
        front: 'Why are Downloads and the vendor archive checked before recovery tools?',
        back: '"Missing" more often means misplaced or never extracted; those checks are minutes, while recovery tools are the slow last resort.',
      },
      {
        id: 'M3L5-RC3',
        front: 'Why is renaming data(2).csv to replace a missing dataset never acceptable?',
        back: 'It is unverified data presented as the original — fabrication that silently invalidates evaluation results.',
      },
      {
        id: 'M3L5-RC4',
        front: 'What five elements close a missing-file incident?',
        back: 'Finding, evidence in the order checked, restoration method, verification, and one prevention rule.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "Find your files and apps in Windows" — supports searching from a folder versus a slow in-depth This PC search',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows',
      },
      {
        title:
          'Microsoft Support, "Backup and restore with File History" — supports Restore previous versions for deleted files and folders',
        url: 'https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history',
      },
      {
        title:
          'Microsoft Support, "Zip and unzip files" — supports Extract All for recovering never-extracted archive contents',
        url: 'https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files',
      },
      {
        title:
          'Microsoft Support, "Windows File Recovery" — supports the last-resort tool and the act-quickly guidance after other checks fail',
        url: 'https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Search features and recovery tools evolve between Windows versions; the check order (search → Recycle Bin → archives → backup → escalate) is the durable lesson. All file names, paths, and archives in this lesson are simulated.',
    ],
    verifyItems: [
      'Confirm all project, file, and archive names in this lesson remain clearly labeled as simulated.',
      'Confirm the Find-your-files page still documents folder-scoped and This PC search.',
      'Confirm the File History page still documents Restore previous versions.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm3-capstone',
  title: 'Capstone: Receive and Organize an Evaluation Dataset',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. A vendor has just delivered the data for a new project (full scenario below).',
    'Your assignment: complete the five tasks below to receive, unpack, organize, and protect the delivery. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all projects, vendors, files, and paths below are invented for this exercise and are not real',
    title: 'Project Kingfisher delivery (simulated)',
    facts: [
      { label: 'Project (simulated)', value: 'Project Kingfisher: evaluate a vendor AI tool against a 5,000-row prompt set' },
      {
        label: 'Delivery (simulated)',
        value: 'kingfisher-pack.zip, downloaded yesterday by your browser, containing kf-prompts.csv, README.txt, and rubric.docx',
      },
      {
        label: 'Your account (simulated)',
        value: 'Windows account name "samira"; personal folders under C:\\Users\\samira',
      },
      { label: 'Existing structure (simulated)', value: 'None yet — no project folder has been created' },
      {
        label: 'Backup status (simulated)',
        value: 'File History is not configured; an empty external USB drive is available',
      },
      {
        label: 'Constraint (simulated)',
        value: 'The vendor README lists the expected row count for kf-prompts.csv; the run is in three days',
      },
    ],
  },
  questions: [
    {
      id: 'm3-capstone-t1',
      prompt: 'Task 1 (20%) — Locate the delivery. Where do you expect to find kingfisher-pack.zip, and what is its full path?',
      options: [
        'In Documents, because downloads always go to Documents.',
        'In Downloads, at C:\\Users\\samira\\Downloads\\kingfisher-pack.zip, because browsers save to the account\'s Downloads folder by default.',
        'At the root C:\\kingfisher-pack.zip.',
        'On the vendor\'s website; nothing was saved locally.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Documents and Downloads are different folders under the user profile; browsers save to Downloads by default. Review Lesson 2 — File Explorer and Windows Paths.',
        'Correct. Personal folders live under C:\\Users\\<account>, and Downloads is the default landing zone.',
        'Wrong. Browsers do not save to the drive root; the path follows the user profile structure. Review Lesson 2 — File Explorer and Windows Paths.',
        'Wrong. The scenario states the file was downloaded yesterday; it exists locally. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization on the Downloads lobby.',
      ],
      reviewLessonId: 'm3-l2',
      reviewLessonIdsByOption: [['m3-l2'], [], ['m3-l2'], ['m3-l4']],
    },
    {
      id: 'm3-capstone-t2',
      prompt: 'Task 2 (20%) — Unpack correctly. Which sequence is right?',
      options: [
        'Open the zip window, drag kf-prompts.csv onto the Desktop, and point the tool at the Desktop.',
        'Rename the zip to kingfisher.csv so the tool can read it directly.',
        'Delete the zip after reading the README from inside it, since the contents are listed.',
        'Create Documents\\project-kingfisher with raw, working, and results inside; Extract All the archive into raw; keep the original zip untouched as the as-received copy.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Dragging one file out scatters the delivery, and the Desktop is a landing zone, not organization; extract everything to a real project folder. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Renaming never converts; a renamed zip is still an archive the tool cannot read as CSV. Review Lesson 1 — Files, Folders, and Extensions.',
        'Wrong. The archive is the as-received original and your recovery if anything goes wrong; deleting it destroys evidence. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Correct. Structure first, Extract All into raw, original preserved — the receiving routine.',
      ],
      reviewLessonId: 'm3-l4',
      reviewLessonIdsByOption: [['m3-l4'], ['m3-l1'], ['m3-l4'], []],
    },
    {
      id: 'm3-capstone-t3',
      prompt: 'Task 3 (20%) — Name the working copy. You need an editable copy of kf-prompts.csv in working. Which action is correct?',
      options: [
        'Copy kf-prompts.csv from raw into working and rename the copy kf-prompts-working-v1.csv, keeping the .csv extension intact.',
        'Cut kf-prompts.csv from raw into working and rename it kf-prompts<final>.csv.',
        'Rename the file in raw to kf-prompts (dropping the extension) and edit it there.',
        'Edit the file inside raw directly; backups make copies unnecessary.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Copy preserves the pristine original; the versioned working name keeps the extension so Windows still knows the type.',
        'Wrong. Cut removes the only pristine copy from raw, and the < > characters are forbidden in Windows file names. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Wrong. Dropping the extension breaks the type-to-app link, and editing in raw destroys the as-received original. Review Lesson 1 — Files, Folders, and Extensions and Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Wrong. Editing the original is exactly what raw exists to prevent; a backup is not a license to skip the working copy. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l3',
      reviewLessonIdsByOption: [[], ['m3-l3'], ['m3-l1', 'm3-l3'], ['m3-l4']],
    },
    {
      id: 'm3-capstone-t4',
      prompt: 'Task 4 (20%) — Protect the delivery. File History is off and an external drive is available. What do you do?',
      options: [
        'Nothing; the Recycle Bin is a complete backup system.',
        'Copy the project folder to the Desktop as a backup.',
        'Connect the external drive and enable File History (Control Panel → System and Security → File History) so Documents — including the new project folder — is backed up automatically, then record the change in the project notes.',
        'Zip the project folder; archives cannot lose files.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The Recycle Bin holds recent deletes until emptied; it is not versioned backup and catches nothing once emptied. Review Lesson 3 — Create, Rename, Move, Copy, and Search and Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. A one-time copy on the same drive protects against neither device loss nor later edits; backup means automatic, separate, and repeatable. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Correct. Enable the documented backup before you need it, and write down what changed — insurance plus an audit trail.',
        'Wrong. An archive is packaging, not a backup; a zip on the same drive shares every risk the original has. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l4',
      reviewLessonIdsByOption: [['m3-l3', 'm3-l4'], ['m3-l4'], [], ['m3-l4']],
    },
    {
      id: 'm3-capstone-t5',
      prompt: 'Task 5 (20%) — Verify and hand over. Before declaring setup complete, which closing routine is right?',
      options: [
        'Open kf-prompts.csv from raw, confirm the row count matches the README, write the project structure and the File History change into the project notes, and confirm a teammate could navigate the folder without you.',
        'Skip verification; the extraction completed without an error message.',
        'Move everything onto the Desktop so the team can see it.',
        'Delete Downloads so no duplicates can ever form.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Verification against the README, written notes, and a navigable structure make the delivery defensible and the handover real.',
        'Wrong. A silent extraction says nothing about whether the right data arrived; verification against the vendor\'s documented row count is the evidence. Review Lesson 5 — Case Study on verification.',
        'Wrong. The Desktop is a landing zone, not a structure; the project folder under Documents is the navigable home. Review Lesson 2 — File Explorer and Windows Paths and Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Deleting Downloads wholesale can destroy unrelated files and the as-received archive habit; file items deliberately instead. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l5',
      reviewLessonIdsByOption: [[], ['m3-l5'], ['m3-l2', 'm3-l4'], ['m3-l4']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm3-exam',
  title: 'Files, Folders, and Paths Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm3-exam-e1',
      prompt: 'What does a file\'s extension tell Windows?',
      options: [
        'Where the file is stored.',
        'Who created the file.',
        'The file\'s type, which Windows uses to choose the app that opens it.',
        'How large the file is.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Location is the path\'s job, not the extension\'s. Review Lesson 1 — Files, Folders, and Extensions.',
        'Wrong. Authorship is not encoded in the extension. Review Lesson 1 — Files, Folders, and Extensions.',
        'Correct. Extension → type → default opening app.',
        'Wrong. Size is metadata independent of the extension. Review Lesson 1 — Files, Folders, and Extensions.',
      ],
      reviewLessonId: 'm3-l1',
      reviewLessonIdsByOption: [['m3-l1'], ['m3-l1'], [], ['m3-l1']],
    },
    {
      id: 'm3-exam-e2',
      prompt: 'Which statement about file-name history is accurate?',
      options: [
        'MS-DOS/FAT limited names to 8 characters plus a 3-character extension; NTFS added long file names while keeping short 8.3 aliases for compatibility.',
        'NTFS limits names to 8.3 and FAT allows unlimited length.',
        'Extensions were invented to compress files.',
        'Modern Windows forbids file extensions.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The 8.3 era and NTFS\'s long-name support are the documented milestones.',
        'Wrong. This is exactly backwards. Review Lesson 1 — Files, Folders, and Extensions, history section.',
        'Wrong. Extensions label type; compression is a separate mechanism (.zip archives). Review Lesson 1 — Files, Folders, and Extensions.',
        'Wrong. Extensions remain central to how Windows opens files. Review Lesson 1 — Files, Folders, and Extensions.',
      ],
      reviewLessonId: 'm3-l1',
      reviewLessonIdsByOption: [[], ['m3-l1'], ['m3-l1'], ['m3-l1']],
    },
    {
      id: 'm3-exam-e3',
      prompt: 'In the path C:\\Users\\samira\\Downloads\\kingfisher-pack.zip, which part is the file?',
      options: [
        'C:',
        'Users',
        'Downloads',
        'kingfisher-pack.zip',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. C: is the drive letter — the start of the path. Review Lesson 2 — File Explorer and Windows Paths.',
        'Wrong. Users is a folder component. Review Lesson 2 — File Explorer and Windows Paths.',
        'Wrong. Downloads is a folder component — a file\'s containing folder in this path. Review Lesson 2 — File Explorer and Windows Paths.',
        'Correct. The final component, after the last backslash, is the file; everything before it is its address.',
      ],
      reviewLessonId: 'm3-l2',
      reviewLessonIdsByOption: [['m3-l2'], ['m3-l2'], ['m3-l2'], []],
    },
    {
      id: 'm3-exam-e4',
      prompt: 'An AI tool needs a dataset\'s exact location. What is the most reliable way to supply it?',
      options: [
        'Type the path from memory.',
        'Navigate to the file in File Explorer, click the address bar to reveal the text path, copy it, and paste the full path including the file name.',
        'Give only the file name, since names are unique.',
        'Take a photo of the screen for the tool to read.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Memory drifts on folder names and versioned file names; that drift is the top cause of "file not found." Review Lesson 2 — File Explorer and Windows Paths.',
        'Correct. The copied path is the true address — no typos, no wrong-folder guesses.',
        'Wrong. Names are not unique across folders; the path is what disambiguates. Review Lesson 2 — File Explorer and Windows Paths.',
        'Wrong. A tool cannot act on a photo of a path; it needs the text itself. Review Lesson 2 — File Explorer and Windows Paths.',
      ],
      reviewLessonId: 'm3-l2',
      reviewLessonIdsByOption: [['m3-l2'], [], ['m3-l2'], ['m3-l2']],
    },
    {
      id: 'm3-exam-e5',
      prompt: 'You must edit a dataset but keep the original untouched in raw. Which is correct?',
      options: [
        'Cut the file from raw into working and edit it.',
        'Copy the file from raw into working and edit the copy, leaving the original sealed in raw.',
        'Edit it in raw, then use Cut afterward.',
        'Rename it in raw and edit it there.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Cut moves the only original; raw is left empty and nothing pristine remains. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Correct. Copy duplicates; the as-received original stays as evidence and undo.',
        'Wrong. Editing the original destroys it regardless of later moves. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Wrong. Renaming protects nothing and editing in raw destroys the original. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
      ],
      reviewLessonId: 'm3-l3',
      reviewLessonIdsByOption: [['m3-l3'], [], ['m3-l3'], ['m3-l3']],
    },
    {
      id: 'm3-exam-e6',
      prompt: 'Which of these is a valid Windows file name?',
      options: [
        'eval<final>.csv',
        'eval:results.csv',
        'eval-2026-10.csv',
        'eval|backup.csv',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. < and > are reserved characters and Windows will reject the name. Review Lesson 3 — Create, Rename, Move, Copy, and Search on naming rules.',
        'Wrong. The colon is a reserved character (it belongs to drive letters and system uses). Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
        'Correct. Letters, hyphens, digits, and one period before the extension are all fine — and the name is descriptive and versioned.',
        'Wrong. The pipe character | is reserved. Review Lesson 3 — Create, Rename, Move, Copy, and Search.',
      ],
      reviewLessonId: 'm3-l3',
      reviewLessonIdsByOption: [['m3-l3'], ['m3-l3'], [], ['m3-l3']],
    },
    {
      id: 'm3-exam-e7',
      prompt: 'Why must you Extract All a .zip before pointing an AI tool at its contents?',
      options: [
        'Files inside an archive are not at real, stable paths, so tools and edits misbehave until the contents are unpacked to a real folder.',
        'Extraction converts the files to CSV.',
        'Windows forbids opening archives.',
        'Extraction scans the files for viruses.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Extract first, then point the tool at the extracted folder\'s real path.',
        'Wrong. Extraction unpacks; it never converts formats. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Windows opens archives for browsing; the issue is that browsing is not a real working location. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Extraction is unpacking, not a security scan. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l4',
      reviewLessonIdsByOption: [[], ['m3-l4'], ['m3-l4'], ['m3-l4']],
    },
    {
      id: 'm3-exam-e8',
      prompt: 'What does File History provide once configured with an external drive?',
      options: [
        'A larger C: drive.',
        'Faster searching in File Explorer.',
        'Automatic backup copies of your libraries, letting you restore deleted files or earlier versions of files and folders.',
        'Automatic deletion of duplicate downloads.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Backups copy data to another drive; they do not enlarge storage. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Wrong. Search speed is unrelated to backup. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
        'Correct. Copies plus previous versions are exactly the recovery capability this lesson teaches.',
        'Wrong. File History never deletes; it preserves copies. Review Lesson 4 — Downloads, Archives, Backups, and Dataset Organization.',
      ],
      reviewLessonId: 'm3-l4',
      reviewLessonIdsByOption: [['m3-l4'], ['m3-l4'], [], ['m3-l4']],
    },
    {
      id: 'm3-exam-e9',
      prompt: 'A dataset file is not in its project folder. What is the correct order of checks?',
      options: [
        'Windows File Recovery → search → Recycle Bin.',
        'Search from This PC → Recycle Bin → Downloads and any vendor archives → backup restore (File History) → escalate with evidence.',
        'Re-request from the vendor → search → Recycle Bin.',
        'Rename a duplicate → verify → report.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Recovery tools are the last resort, not the first; cheap checks come first. Review Lesson 5 — Case Study.',
        'Correct. Likely and cheap before rare and slow, with every step recorded as evidence.',
        'Wrong. A vendor re-request wastes a day when the file may be sitting in Downloads; it is a last step. Review Lesson 5 — Case Study.',
        'Wrong. Substituting an unverified duplicate is fabrication, not recovery. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm3-l5',
      reviewLessonIdsByOption: [['m3-l5'], [], ['m3-l5'], ['m3-l5']],
    },
    {
      id: 'm3-exam-e10',
      prompt: 'A restored dataset file must be verified before use. What does verification mean here?',
      options: [
        'Checking the icon looks right.',
        'Renaming it to include the word verified.',
        'Asking a teammate whether it feels complete.',
        'Confirming the file matches a documented expectation — for example, the row count stated in the vendor\'s README.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Icons indicate type, not content integrity. Review Lesson 5 — Case Study on verification.',
        'Wrong. A label claiming verification is not verification. Review Lesson 5 — Case Study.',
        'Wrong. Feelings are not evidence; compare against documentation. Review Lesson 5 — Case Study.',
        'Correct. Verification means matching the restored file against an independent, documented fact about it.',
      ],
      reviewLessonId: 'm3-l5',
      reviewLessonIdsByOption: [['m3-l5'], ['m3-l5'], ['m3-l5'], []],
    },
  ],
}
