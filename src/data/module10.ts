import type { Assessment, Lesson } from '@/types/learning'

// Module 10 — Version Control Basics.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// Conceptual module: no Git installation, account, repository access, or live
// service is required. All repositories, people, commits, keys, and scenarios
// are invented and labeled simulated. No real credentials or secret-shaped
// values appear in this module.

export const lessons: Lesson[] = [
  {
    id: 'm10-l1',
    number: 1,
    title: 'Versions, Repositories, and Why Git Exists',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator work in teams that keep rubrics, prompt sets, and datasets in shared versioned folders without losing or overwriting each other\'s work.',
    goal: 'By the end of this lesson you can explain what version control is, what a repository is, the difference between centralized and distributed version control, and why Git was created.',
    why: 'Evaluation work produces files that change constantly: rubrics, prompt templates, golden datasets, scoring scripts. When a team shares these by email or a plain shared folder, versions collide and history is lost. Version control is the standard fix, and Git is the tool nearly every AI and software team uses, so an evaluator who understands the vocabulary can follow any project discussion.',
    explanation: [
      'Version control is a system that records changes to a file or set of files over time so that you can recall specific versions later. A good version control system lets you revert one file or a whole project to an earlier state, compare how files changed over time, and see who last modified something and when. It also means that if you lose or damage files, you can usually recover them.',
      'The thing a version control system manages is called a repository, often shortened to repo. A repository is the project folder plus its complete recorded history: every saved version, who saved it, when, and why. Your editable copy of the files is called the working copy or working tree.',
      'Version control came in three generations. First, local systems kept a small database of changes on one computer — an improvement over manually copying files into dated folders, which is simple but error prone. Second, centralized systems (older tools such as CVS and Subversion) put one server in charge of the single official history and everyone checked files out from it. That made collaboration possible but created a single point of failure: if the server died or its disk was corrupted without backups, the whole history could be lost. Third, distributed systems (Git, Mercurial, and others) give every user a full mirror of the repository, including its complete history. Every clone is effectively a full backup, and work can continue even when the server is unreachable.',
      'Git is the dominant distributed version control system today. One vocabulary warning you will hear constantly: Git is the tool that runs on your computer; GitHub is a website that hosts Git repositories and adds collaboration features. Lesson 3 of this module covers GitHub; this lesson is about the underlying tool.',
      'A brief version-control history. Through the 1990s the Linux kernel — one of the largest open-source projects — passed changes around as patches and archived files. In 2002 the project adopted a proprietary distributed tool called BitKeeper. In 2005 the relationship between the kernel community and BitKeeper\'s maker broke down and the tool\'s free-of-charge status was revoked. Linus Torvalds, the creator of Linux, and the kernel community responded by building their own tool, Git, with clear design goals: speed, a simple design, strong support for non-linear development (thousands of parallel branches, covered in Lesson 2), a fully distributed model, and the ability to handle very large projects efficiently. Those goals explain why Git behaves the way it does today.',
    ],
    analogy:
      'Think of three people editing a shared report by emailing attachments named report-final.docx, report-final2.docx, and report-final-USE-THIS-ONE.docx. Nobody knows which is newest, two edits overwrite each other, and last Tuesday\'s good version is gone. A centralized system is a single library with one master copy and a strict librarian: orderly, but if the library burns down, everything is gone. A distributed system like Git gives every editor their own complete library, including the full archive of every draft ever submitted, plus a reliable way to merge libraries back together. Any one library can be lost and rebuilt from any other.',
    workedExample: {
      title: 'Step by step — a simulated evaluation team without version control',
      steps: [
        'Situation (simulated, invented for practice): Three evaluators share a rubric file by email. Ana adds a criterion, Bo fixes the passing threshold, and Cam renames the file. A week later the team cannot say which copy is current or who changed the threshold.',
        'Identify the failure mode: manual file copies create colliding versions and no recorded history. This is exactly the problem version control exists to solve.',
        'Map the fix: put the rubric in a repository. Every change becomes a recorded version with an author, a date, and a short message — so "who changed the threshold and when" becomes a lookup, not an argument.',
        'Choose the model: a distributed system means Ana, Bo, and Cam each hold the full history, so a lost laptop or an unreachable server does not erase the project.',
        'Conclusion: the team\'s problem is not carelessness; it is a missing tool. Version control, and specifically a distributed one like Git, is the standard answer.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — feel the problem a repository solves',
      steps: [
        'Create a new folder called version-practice (this is a practice sandbox; nothing here is tracked by any real system).',
        'Inside it, create a text file rubric-draft.txt with three short lines, for example: "Accuracy: check facts", "Clarity: plain language", "Passing threshold: 3.5". Save it.',
        'Now simulate a teammate: make a copy named rubric-draft-v2.txt, change the threshold to 3.0, and save.',
        'Make a third copy named rubric-draft-FINAL.txt and change one other line.',
        'Close everything, wait a minute, then try to answer from memory: which file is current, and what was the original threshold? Notice how quickly this gets unreliable — that feeling is why repositories exist.',
        'You do not need to install Git for this course; this module is conceptual and uses clearly labeled simulations. When you later meet a real repository, you will already know what it is for.',
        'There is nothing to submit. Recognizing the failure mode is the skill.',
      ],
    },
    mistakes: [
      'Thinking version control is only for programmers. Rubrics, prompt sets, datasets, and documents all benefit; the system works with nearly any type of file.',
      'Believing "final" filenames are a versioning system. Dated copies have no recorded author, message, or reliable ordering, and they silently overwrite context.',
      'Confusing Git with GitHub. Git is the tool; GitHub is one hosting website for Git repositories. Others exist, and Git works with no website at all.',
      'Assuming a distributed copy is "just a download." A clone carries the complete history, not only the latest files.',
      'Expecting version control to prevent all mistakes. It records history so you can recover; it does not stop someone from recording a bad change.',
    ],
    quickCheck: [
      {
        id: 'm10-l1-q1',
        prompt: 'What is version control, in one sentence?',
        options: [
          'A system that records changes to files over time so you can recall specific versions later.',
          'A backup service that copies your files to the cloud every night.',
          'A tool that automatically improves the quality of documents.',
          'A way to compress old files so they take less storage.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Recording changes over time so specific versions can be recalled is the definition used in the official Pro Git book.',
          'Wrong. Backup and version control overlap (history can help you recover), but version control also records who changed what, when, and why, and supports comparison and merging. Review this lesson\'s Plain explanation.',
          'Wrong. Version control records and organizes changes; it never judges or improves content. Review this lesson\'s Plain explanation.',
          'Wrong. Version control is about history and collaboration, not compression. Review this lesson\'s Plain explanation.',
        ],
        reviewLessonId: 'm10-l1',
      },
      {
        id: 'm10-l1-q2',
        prompt: 'What is the key difference between a distributed version control system like Git and a centralized one?',
        options: [
          'Distributed systems only work without any internet connection at all times.',
          'Centralized systems are always faster for large projects.',
          'There is no difference; the words are two names for the same design.',
          'In a distributed system every user holds a full mirror of the repository including its complete history, instead of depending on one central server.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Distributed systems use networks to share work; the point is that no single server is required to read the history or keep working. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. Speed for large projects was one of Git\'s design goals, but that is not the structural difference; the difference is where the history lives. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. The words describe genuinely different designs: one central store of history versus full copies everywhere. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. Full mirrors mean every clone is effectively a backup and no single server failure can erase the project.',
        ],
        reviewLessonId: 'm10-l1',
      },
      {
        id: 'm10-l1-q3',
        prompt: 'Why was Git created in 2005?',
        options: [
          'Microsoft commissioned it as a Windows feature.',
          'It was invented to host websites.',
          'The Linux kernel community lost free use of the proprietary BitKeeper tool, so Linus Torvalds and the community built their own distributed system with goals of speed, simple design, strong branching, and handling large projects.',
          'It was the first version control system ever made.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Git came from the Linux kernel community, not from a Windows product team. Review this lesson\'s history paragraph.',
          'Wrong. Git tracks project history; hosting websites is a separate idea (and hosting is what sites like GitHub add later). Review this lesson\'s history paragraph.',
          'Correct. The Pro Git history records the 2005 BitKeeper split and Git\'s stated design goals.',
          'Wrong. Local and centralized systems such as RCS, CVS, and Subversion existed years earlier. Review this lesson\'s history paragraph.',
        ],
        reviewLessonId: 'm10-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Version control',
        definition: 'A system that records changes to files over time so specific versions can be recalled later.',
      },
      {
        term: 'Repository (repo)',
        definition: 'A project folder plus its complete recorded history: every saved version, its author, date, and message.',
      },
      {
        term: 'Working copy / working tree',
        definition: 'Your editable copy of the repository\'s files on your own computer.',
      },
      {
        term: 'Centralized version control (CVCS)',
        definition: 'One server holds the single official history and everyone checks files out from it; the server is a single point of failure.',
      },
      {
        term: 'Distributed version control (DVCS)',
        definition: 'Every user holds a full mirror of the repository including its complete history; every clone is effectively a backup.',
      },
      {
        term: 'Git',
        definition: 'The dominant distributed version control tool, created in 2005 by Linus Torvalds and the Linux kernel community.',
      },
      {
        term: 'GitHub',
        definition: 'A website that hosts Git repositories and adds collaboration features; not the same thing as Git itself.',
      },
    ],
    recallCards: [
      {
        id: 'M10L1-RC1',
        front: 'Define version control in one sentence.',
        back: 'A system that records changes to files over time so you can recall specific versions later.',
      },
      {
        id: 'M10L1-RC2',
        front: 'What is a repository?',
        back: 'The project plus its complete recorded history: every version, author, date, and message.',
      },
      {
        id: 'M10L1-RC3',
        front: 'What is the structural difference between centralized and distributed version control?',
        back: 'Centralized: one server holds the single official history. Distributed: every user holds a full mirror including the complete history.',
      },
      {
        id: 'M10L1-RC4',
        front: 'Why was Git created in 2005, and by whom?',
        back: 'The Linux kernel community lost free use of BitKeeper, so Linus Torvalds and the community built their own tool, aiming for speed, simple design, strong branching, full distribution, and large-project efficiency.',
      },
      {
        id: 'M10L1-RC5',
        front: 'What is the difference between Git and GitHub?',
        back: 'Git is the distributed version control tool; GitHub is a website that hosts Git repositories and adds collaboration features.',
      },
    ],
    sources: [
      {
        title:
          'Pro Git (official Git book), "About Version Control" — supports the definition of version control and the local / centralized / distributed generations, including the single point of failure of centralized systems and every clone being a full backup',
        url: 'https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control',
      },
      {
        title:
          'Pro Git (official Git book), "A Short History of Git" — supports 1991–2002 patch workflows, BitKeeper adoption in 2002, the 2005 split, Linus Torvalds, and Git\'s design goals',
        url: 'https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The history and definitions in this lesson are stable facts. Tool market share and hosting services change over time; the durable skill is the vocabulary, not which website is popular this year.',
    ],
    verifyItems: [
      'Confirm the Pro Git "About Version Control" chapter still defines version control and the three generations as quoted. (Stable book text, low risk.)',
      'Confirm the Pro Git "A Short History of Git" chapter still gives the 2002 BitKeeper adoption, the 2005 split, and the five design goals. (Stable book text, low risk.)',
    ],
  },
  {
    id: 'm10-l2',
    number: 2,
    title: 'Commits, Diffs, Branches, and Merges',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator read a project\'s recorded history — who changed a rubric line, what exactly changed, and how a proposed change gets merged — instead of guessing from filenames.',
    goal: 'By the end of this lesson you can explain what a commit is, read a simple diff, and describe what branches and merges do in plain language.',
    why: 'When someone on an evaluation team says "check the diff" or "that change is on a branch, not merged yet," an evaluator needs to follow along. These four ideas — commit, diff, branch, merge — are the entire daily vocabulary of version control.',
    explanation: [
      'A commit is a recorded snapshot of your project at a moment in time. Each commit stores a snapshot of the content you chose to include, plus metadata: the author, the date, and a commit message — a short human-written explanation of what changed and why. Each commit also gets a unique ID (a long checksum; tools usually show a short version of it). Commits link to the commit that came before them, forming a chain you can walk back through.',
      'Git separates choosing changes from recording them. A file in your working copy is either untracked (Git does not know about it yet) or tracked. Tracked files can be unmodified, modified, or staged. Staging means marking exactly which changes go into the next commit; committing records the staged snapshot. This two-step design lets you group related edits into one tidy commit instead of recording everything by accident. The command git status reports which files are in which state; this module stays conceptual, but knowing the name helps you read team discussions.',
      'A diff is a line-by-line comparison showing exactly what changed between two versions. In the common display, removed lines are marked with a minus sign and added lines with a plus sign, with a few unchanged lines around them for context. Reading a diff is how reviewers answer "what did this change actually do?" without trusting anyone\'s summary. The commit history view (git log) lists commits newest first with author, date, and message, and can show each commit\'s diff.',
      'A branch in Git is simply a lightweight movable pointer to one commit. The default branch is the main line of the project (commonly named main today; older material may say master — GitHub changed its default to main in 2020). Creating a branch costs almost nothing and lets you prepare changes without disturbing the main line. A special pointer called HEAD tracks which branch you are currently working on.',
      'A merge combines the work of one branch back into another. If the target branch has not moved since you branched off, Git simply slides the pointer forward (a fast-forward). If both sides have moved, Git creates a merge commit that joins the two lines of history. Sometimes both sides changed the same lines differently; Git cannot decide who is right, so it stops and reports a merge conflict, which a person must resolve by editing the file and committing the resolution.',
      'Why evaluators care: a rubric change made on a branch and proposed for review is visible as a diff before it ever affects the main line. That means "show me the change" is always a precise, answerable request.',
    ],
    analogy:
      'A commit is a dated, signed photograph of the whole project wall. The commit message is the caption the photographer writes: what changed and why. A diff is placing two photographs side by side with the differences highlighted in red and green — nobody has to trust a verbal summary. A branch is a side room off the main gallery where you can rearrange the wall as experimentally as you like; the main gallery is untouched. Merging is moving the side room\'s arrangement into the main gallery. A merge conflict is two curators who both moved the same painting to different places — the system politely refuses to guess and asks a human to decide.',
    workedExample: {
      title: 'Step by step — reading a simulated rubric change',
      steps: [
        'Situation (simulated, invented for practice): A teammate says they "tweaked the rubric" on a branch called pilot-threshold and ask you to review before it merges into main.',
        'Ask for the diff rather than a summary. The simulated diff shows: one line removed — "Passing threshold: 3.5" — and one line added — "Passing threshold: 3.0" — plus an unchanged surrounding line for context.',
        'State what changed precisely: the passing threshold was lowered by 0.5; nothing else changed. That precision is the whole point of a diff.',
        'Check the commit metadata: the commit message reads "Lower threshold for pilot group only" and names the author and date. The message explains intent; the diff shows fact.',
        'Decide: the change is on a branch and not merged, so main is still at 3.5. You can approve, ask questions, or request changes before anything reaches the shared version.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — write a diff by hand',
      steps: [
        'In your version-practice folder from Lesson 1, open rubric-draft.txt and rubric-draft-v2.txt side by side in Notepad.',
        'On paper, write the diff yourself in the standard style: copy any unchanged line as is; write a minus sign before each line that disappeared; write a plus sign before each line that appeared.',
        'Underneath, write a one-line commit message that would explain the change to a teammate, for example: "Lower passing threshold from 3.5 to 3.0 for the pilot group."',
        'Now imagine three teammates each hand you such a diff daily. Notice how much easier it is to review than re-reading whole files — that is why teams live in diffs.',
        'Nothing to submit; no software to install. Hand-writing one diff is the skill.',
      ],
    },
    mistakes: [
      'Committing without a meaningful message. "stuff" or "updates" forces the next person to reverse-engineer the diff; write what changed and why.',
      'Reading only the commit message. Messages state intent; the diff states fact. Review both.',
      'Thinking a branch copies the whole project. A Git branch is a lightweight pointer to a commit — cheap to create and switch.',
      'Panicking at a merge conflict. A conflict is Git refusing to guess between two edits to the same lines; a person resolves it by choosing the right content and committing.',
      'Believing an unmerged branch has changed the main line. Until a merge (or an accepted pull request, Lesson 3), main is untouched.',
    ],
    quickCheck: [
      {
        id: 'm10-l2-q1',
        prompt: 'What does a commit contain?',
        options: [
          'Only the lines that changed, with no record of who changed them.',
          'A snapshot of the chosen content plus metadata: author, date, a commit message, and a unique ID, linked to the previous commit.',
          'A compressed backup of the whole hard drive.',
          'A permanent record that can never be compared to earlier versions.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A commit records a snapshot of the staged content (not just changed lines) and always carries author and date metadata. Review this lesson\'s Plain explanation, paragraph 1.',
          'Correct. Snapshot plus author, date, message, and a unique checksum ID, chained to its parent commit.',
          'Wrong. A commit covers the project\'s tracked files, not the whole drive. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Comparison is a core feature: diffs exist precisely to compare versions. Review this lesson\'s Plain explanation, paragraph 3.',
        ],
        reviewLessonId: 'm10-l2',
      },
      {
        id: 'm10-l2-q2',
        prompt: 'In a typical diff display, what do lines starting with a minus sign and a plus sign mean?',
        options: [
          'Minus marks lines the author disliked; plus marks lines the author liked.',
          'Minus marks comments; plus marks important lines.',
          'Minus marks lines removed from the older version; plus marks lines added in the newer version.',
          'Minus and plus mark spelling corrections only.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Diff markers describe mechanical changes between versions, not opinions. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. The markers show removals and additions, regardless of importance. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. Minus = present in the old version and removed; plus = added in the new version, with context lines around them.',
          'Wrong. Any line-level change appears, not just spelling. Review this lesson\'s Plain explanation, paragraph 3.',
        ],
        reviewLessonId: 'm10-l2',
      },
      {
        id: 'm10-l2-q3',
        prompt: 'Two teammates each change the same line of the same file on different branches, and the branches are merged. What happens?',
        options: [
          'Git silently keeps whichever edit was made last.',
          'Git reports a merge conflict and stops, so a person must resolve it by choosing the right content and committing.',
          'Git deletes both edits to be safe.',
          'The repository is corrupted and must be recreated.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Git does not guess between conflicting edits; silently picking one would hide a real disagreement. Review this lesson\'s Plain explanation, paragraph 5.',
          'Correct. A merge conflict is a request for human judgment, not an error or a disaster.',
          'Wrong. Git never discards conflicting edits; it marks the conflict and waits for a person. Review this lesson\'s Plain explanation, paragraph 5.',
          'Wrong. Conflicts are routine and resolvable; the repository is fine. Review this lesson\'s Plain explanation, paragraph 5.',
        ],
        reviewLessonId: 'm10-l2',
      },
    ],
    keyTerms: [
      {
        term: 'Commit',
        definition: 'A recorded snapshot of chosen content plus author, date, message, and unique ID, linked to the previous commit.',
      },
      {
        term: 'Commit message',
        definition: 'The short human-written explanation attached to a commit saying what changed and why.',
      },
      {
        term: 'Staging (staging area)',
        definition: 'Marking exactly which changes will go into the next commit, before recording it.',
      },
      {
        term: 'Diff',
        definition: 'A line-by-line comparison of two versions; minus marks removed lines, plus marks added lines.',
      },
      {
        term: 'Branch',
        definition: 'A lightweight movable pointer to a commit, letting you prepare changes without disturbing the main line.',
      },
      {
        term: 'Merge',
        definition: 'Combining the work of one branch into another; may be a simple pointer move (fast-forward) or a new merge commit.',
      },
      {
        term: 'Merge conflict',
        definition: 'A stop-and-ask state when both sides changed the same lines differently; a person must resolve it.',
      },
    ],
    recallCards: [
      {
        id: 'M10L2-RC1',
        front: 'What is a commit?',
        back: 'A recorded snapshot of chosen content plus author, date, a message, and a unique ID, linked to the previous commit.',
      },
      {
        id: 'M10L2-RC2',
        front: 'What is staging, and why does Git separate it from committing?',
        back: 'Staging selects exactly which changes enter the next commit, so related edits form one tidy commit instead of recording everything by accident.',
      },
      {
        id: 'M10L2-RC3',
        front: 'How do you read the minus and plus lines in a diff?',
        back: 'Minus = line removed from the older version; plus = line added in the newer version; unmarked lines are context.',
      },
      {
        id: 'M10L2-RC4',
        front: 'What is a branch in Git, physically?',
        back: 'A lightweight movable pointer to a commit — cheap to create and switch, not a copy of the project.',
      },
      {
        id: 'M10L2-RC5',
        front: 'What is a merge conflict and who resolves it?',
        back: 'When both sides changed the same lines differently, Git stops and reports a conflict; a person resolves it by editing the file and committing.',
      },
    ],
    sources: [
      {
        title:
          'Pro Git (official Git book), "Recording Changes to the Repository" — supports the tracked/untracked file lifecycle, staging, git status, diffs showing exact added and removed lines, and commit metadata including the checksum ID',
        url: 'https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository',
      },
      {
        title:
          'Pro Git (official Git book), "Branches in a Nutshell" — supports commits as snapshots chained to parents, a branch as a lightweight movable pointer, and HEAD as the current-branch pointer',
        url: 'https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell',
      },
      {
        title:
          'Pro Git (official Git book), "Basic Branching and Merging" — supports fast-forward merges, merge commits joining diverged lines, and merge conflicts requiring human resolution',
        url: 'https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: These Git concepts are stable. One naming detail changes with time and tools: the default branch name (main on GitHub since 2020; master in older material). Check a repository\'s actual default branch name rather than assuming.',
    ],
    verifyItems: [
      'Confirm the three Pro Git chapters still support the lifecycle, snapshot, branch-pointer, and merge-conflict descriptions. (Stable book text, low risk.)',
      'Confirm this lesson still avoids presenting commands as required learner actions; the module is conceptual per the plan.',
    ],
  },
  {
    id: 'm10-l3',
    number: 3,
    title: 'GitHub Concepts: Remotes, Issues, and Pull Requests',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator follow how a team\'s shared repository is updated and reviewed — where proposed rubric changes are discussed before they become official.',
    goal: 'By the end of this lesson you can explain what a remote is, what cloning, pushing, and pulling do, and what issues and pull requests are for on GitHub.',
    why: 'Most professional Git work happens through a hosting site, and GitHub is the most common. An evaluator does not need an account to benefit from this lesson: the goal is to understand the vocabulary and workflow well enough to read a project page, follow a discussion about a change, and know where the official version of a rubric or dataset lives.',
    explanation: [
      'A remote is Git\'s word for a copy of the repository stored somewhere else — usually a hosting site — identified by a URL. Git gives the default remote the conventional name origin. Three everyday actions connect your copy and the remote: cloning copies a repository from the remote to your computer, including every file and the full history; pushing sends your commits to the remote so others can see them; pulling brings other people\'s new commits from the remote into your copy.',
      'GitHub hosts Git repositories and adds collaboration features on top. This module never asks you to create an account or touch a real repository; everything here is conceptual so you can read and follow team workflows.',
      'An issue on GitHub is a tracked discussion item: a bug report, a task, an idea, or a request. Issues can carry labels, be assigned to people, and collect comments, so work is planned and discussed in one findable place instead of scattered across chat messages. Anyone with read access can typically create an issue on a repository where issues are enabled.',
      'A pull request (PR) is a proposal to merge one branch\'s changes into another — usually into the main branch. GitHub\'s own documentation calls it the platform\'s key collaboration feature: a place to discuss and review changes before merging them. A pull request page organizes what a reviewer needs: a conversation tab for description and comments, a commits tab, and a Files changed tab that shows the diff reviewers actually judge. A merge status area highlights blockers such as missing approvals. A draft pull request shares work in progress without formally requesting review and cannot be merged while it is a draft.',
      'The typical loop, end to end: open an issue describing what should change; create a branch and commit the change; push the branch; open a pull request that references the issue; reviewers read the diff and comment; the author adjusts; the pull request is merged; the issue is closed. Note the safety property: the change only becomes official after review, and every step leaves a record.',
      'For evaluation teams this matters directly: rubrics, prompt sets, and golden datasets increasingly live in repositories. The pull request is where "should we change the passing threshold?" gets discussed with the exact diff on the screen, and the issue is where the reasoning is preserved for the next person who wonders why.',
    ],
    analogy:
      'Think of a shared team handbook kept in a library\'s master archive (the remote). Cloning is checking out your own complete copy, including every past edition. Pushing is returning your annotated edition to the archive. Pulling is collecting everyone else\'s new editions. An issue is a card in the library\'s suggestion box: "Chapter 4\'s checklist is out of date," with discussion notes attached. A pull request is handing the head librarian your proposed rewrite of a chapter: they can read exactly which sentences you changed (the diff), discuss it with you on the proposal form, and only then merge it into the master edition. Nothing enters the official handbook silently.',
    workedExample: {
      title: 'Step by step — following a simulated pull request',
      steps: [
        'Situation (simulated, invented for practice): Your team\'s rubric lives in a GitHub repository called eval-rubrics. A teammate says: "My threshold change is in PR 14, linked from issue 9."',
        'Start at issue 9 (simulated): it reports that the pilot group\'s borderline cases cluster just below the passing threshold and proposes testing a lower threshold. This is the recorded why.',
        'Open pull request 14 (simulated): its description explains the proposal and references issue 9. Its Files changed tab shows the diff — one line removed (threshold 3.5), one line added (threshold 3.0). This is the recorded what.',
        'Check the review state (simulated): one reviewer approved after asking whether the change should apply to all groups; the author replied it is pilot-only for now. The conversation is preserved on the PR.',
        'State your finding in plain words: the change is a reviewed, intentional, pilot-only experiment, currently proposed — not merged. If it later appears in main, the PR and issue explain exactly why.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — read a pull request page',
      steps: [
        'Read this simulated pull request summary (invented for practice; no real repository exists): "PR 14 — Lower passing threshold to 3.0. Description: For pilot group only; see issue 9. Files changed: rubric.md, 1 line removed, 1 line added. Review: 1 approval. Status: not merged."',
        'Write down, on paper or in a note: (a) where you would look to see exactly which lines changed; (b) where the reason for the change is recorded; (c) whether the change is official yet.',
        'Answers: (a) the Files changed tab, which shows the diff; (b) the description plus the linked issue 9; (c) no — the status says not merged, so main still has the old threshold.',
        'Extra practice: write one review comment you would leave on this PR, for example asking how the pilot\'s end date is tracked.',
        'Nothing to submit. Being able to locate the what, the why, and the status is the skill.',
      ],
    },
    mistakes: [
      'Assuming a pull request means the change is already applied. A PR is a proposal; it affects the main line only when merged.',
      'Reviewing the title instead of the diff. The Files changed tab shows what actually changed; titles and comments are claims about it.',
      'Treating issues as bug reports only. Issues track tasks, ideas, and requests too — including "should this rubric change?"',
      'Thinking you must commit directly to main. The branch-plus-pull-request path exists so changes are reviewed before they are official.',
      'Confusing pull and pull request. Pulling brings existing commits into your copy; a pull request is a reviewable proposal to merge. Similar words, different things.',
    ],
    quickCheck: [
      {
        id: 'm10-l3-q1',
        prompt: 'What is a pull request?',
        options: [
          'A command that downloads the latest files to your computer.',
          'A request to the hosting site for permission to create an account.',
          'A proposal to merge one branch\'s changes into another, with space for discussion, the diff, and review before merging.',
          'An automatic process that merges every branch each night.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Downloading changes is pulling; a pull request is a reviewable proposal, not a download. Review this lesson\'s Plain explanation, paragraphs 1 and 4.',
          'Wrong. A pull request has nothing to do with accounts; it is about proposing changes to a branch. Review this lesson\'s Plain explanation, paragraph 4.',
          'Correct. This matches GitHub\'s own description: pull requests let a team propose, discuss, review, and then merge changes.',
          'Wrong. Nothing merges automatically; review and merge are deliberate human steps. Review this lesson\'s Plain explanation, paragraph 5.',
        ],
        reviewLessonId: 'm10-l3',
      },
      {
        id: 'm10-l3-q2',
        prompt: 'On a GitHub pull request page, where does a reviewer see exactly which lines changed?',
        options: [
          'The issue tracker.',
          'The repository\'s settings page.',
          'The author\'s profile page.',
          'The Files changed tab, which shows the diff.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Issues record the discussion of why a change is wanted; the line-level changes live with the pull request. Review this lesson\'s Plain explanation, paragraph 4.',
          'Wrong. Settings configure the repository; they do not display a proposal\'s changes. Review this lesson\'s Plain explanation, paragraph 4.',
          'Wrong. A profile page is about a person, not a specific change. Review this lesson\'s Plain explanation, paragraph 4.',
          'Correct. GitHub\'s documentation describes the Files changed tab as the diff reviewers use to understand proposed changes.',
        ],
        reviewLessonId: 'm10-l3',
      },
      {
        id: 'm10-l3-q3',
        prompt: 'Which pairing of action to meaning is correct?',
        options: [
          'Clone: copy a repository including its full history to your computer. Push: send your commits to the remote. Pull: bring others\' new commits into your copy.',
          'Clone: delete the remote copy. Push: download changes. Pull: create a review proposal.',
          'Clone: make an empty folder. Push: merge a branch. Pull: open an issue.',
          'Clone, push, and pull are three names for the same upload action.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. This matches GitHub\'s description of remotes: cloning copies everything including every version; push and pull move commits between your copy and the remote.',
          'Wrong. All three meanings are scrambled; cloning never deletes anything. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Merging and issues are separate concepts from the three remote actions. Review this lesson\'s Plain explanation, paragraphs 1, 3, and 4.',
          'Wrong. They are three distinct actions: copy down once, send up, receive down. Review this lesson\'s Plain explanation, paragraph 1.',
        ],
        reviewLessonId: 'm10-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Remote',
        definition: 'A copy of the repository stored elsewhere, identified by a URL; the default remote is conventionally named origin.',
      },
      {
        term: 'Clone',
        definition: 'Copying a repository from the remote to your computer, including all files and the full history.',
      },
      {
        term: 'Push',
        definition: 'Sending your commits from your copy to the remote so others can see them.',
      },
      {
        term: 'Pull',
        definition: 'Bringing other people\'s new commits from the remote into your copy.',
      },
      {
        term: 'Issue',
        definition: 'A tracked discussion item on GitHub for bugs, tasks, ideas, or requests, with labels, assignees, and comments.',
      },
      {
        term: 'Pull request (PR)',
        definition: 'A proposal to merge one branch\'s changes into another, with discussion, the diff, and review before merging.',
      },
      {
        term: 'Draft pull request',
        definition: 'A pull request shared as work in progress; it cannot be merged while it remains a draft.',
      },
    ],
    recallCards: [
      {
        id: 'M10L3-RC1',
        front: 'What is a remote, and what is the conventional name of the default one?',
        back: 'A copy of the repository stored elsewhere, identified by a URL; the default remote is usually called origin.',
      },
      {
        id: 'M10L3-RC2',
        front: 'Distinguish clone, push, and pull.',
        back: 'Clone = copy the repository with full history to your computer; push = send your commits to the remote; pull = bring others\' new commits into your copy.',
      },
      {
        id: 'M10L3-RC3',
        front: 'What is an issue on GitHub used for?',
        back: 'Tracking bugs, tasks, ideas, and requests, with labels, assignees, and discussion in one findable place.',
      },
      {
        id: 'M10L3-RC4',
        front: 'What is a pull request, and when does it change the main branch?',
        back: 'A proposal to merge one branch\'s changes into another with discussion and review; it changes the main branch only when merged.',
      },
      {
        id: 'M10L3-RC5',
        front: 'Which pull request tab shows the diff reviewers judge?',
        back: 'The Files changed tab.',
      },
    ],
    sources: [
      {
        title:
          'GitHub Docs, "About remote repositories" — supports remote as the URL where code is stored, origin as the conventional default name, and clone / push / pull behavior including full-history copies',
        url: 'https://docs.github.com/en/get-started/git-basics/about-remote-repositories',
      },
      {
        title:
          'GitHub Docs, "About issues" — supports issues for tracking bug reports, features, ideas, and tasks, with labels, assignees, comments, and references between issues and pull requests',
        url: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues',
      },
      {
        title:
          'GitHub Docs, "About pull requests" — supports the pull request as a proposal to merge, the conversation / commits / Files changed tabs, merge status blockers, and draft pull requests',
        url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: GitHub\'s interface layout and tab names can change. The stable ideas are the remote/clone/push/pull actions and the issue / pull request roles; verify current page layouts against GitHub Docs before quoting them.',
    ],
    verifyItems: [
      'Confirm the three GitHub Docs pages still describe remotes, issues, and pull requests as summarized here. (Docs reorganize occasionally; update deep links if moved.)',
      'Confirm the lesson still requires no account, no real repository, and no live action, per the plan for Module 10.',
    ],
  },
  {
    id: 'm10-l4',
    number: 4,
    title: 'Review Changes, Restore Safely, and Avoid Sharing Secrets',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This keeps an evaluator from accidentally publishing a password or key into a shared repository, and shows how to recover when a file is wrongly changed.',
    goal: 'By the end of this lesson you can describe a safe pre-commit review habit, explain how restoring works conceptually, and state the rules for keeping secrets out of repositories — including what to do if one gets in.',
    why: 'Repositories are built to remember everything. That is their superpower and their danger: a password committed once lives in the history even after the file is edited. Evaluators handle API keys, access tokens, and datasets; one careless commit can turn a routine task into a security incident.',
    explanation: [
      'Review before you record. The safe habit has two conceptual steps: first check which files changed (git status reports the state of every file), then read the actual line changes you are about to record (the diff). GitHub\'s own guidance adds practical tips: avoid catch-all commands that stage everything at once, add files individually, and review the staged diff before committing. The habit takes under a minute and prevents almost every "I didn\'t mean to include that" accident.',
      'Restoring is safe because history exists. If you have edited a file but not committed, the last committed snapshot is still intact, and a restore command (git restore) can put the file back to that recorded state — this deliberately discards your uncommitted edits, so it is the right tool only when you truly want to abandon them. If a wrong change was already committed, the fix is a new commit that puts the correct content back; the history then honestly shows both the mistake and its repair. You do not need to memorize commands; the concept that matters is that committed snapshots make recovery a lookup, not a rescue mission.',
      'Keep secrets out from the start. A secret is any value that grants access: a password, an API key, a token, a private key file. Rules one through three: never type a secret into a file that might be committed; keep configuration files that hold secrets out of the repository using a .gitignore file; and review the staged diff before every commit so a stray secret is caught by human eyes.',
      'A .gitignore file is a plain list of patterns (for example, a filename or a folder name) telling Git which untracked files to leave out of commits — typical contents include build output, temporary files, and local configuration that holds secrets. One critical limitation: ignoring only affects files Git is not already tracking. If a file was already committed, adding it to .gitignore does nothing to the history; it must first be untracked, and its past commits still exist.',
      'If a secret is committed anyway, the order of operations matters. GitHub\'s sensitive-data guidance is blunt: first revoke or rotate the secret with its provider so the leaked value stops working — that step alone may be sufficient. Deleting the file in a new commit does not remove the secret from history. Fully removing it requires rewriting the repository\'s history, which changes commit IDs, breaks copies other people already cloned, and needs careful coordination — which is exactly why prevention beats cleanup. As a safety net, GitHub offers secret scanning, which automatically scans repository history for known credential patterns and alerts when it finds exposed secrets.',
    ],
    analogy:
      'A repository is a newspaper archive, not a whiteboard. Once an edition is printed and distributed, editing tomorrow\'s edition does not unprint yesterday\'s. Reviewing the staged diff is the proofread before the presses roll. .gitignore is the standing instruction to the print shop: never include the staff phone list. If a secret phone number is printed anyway, step one is changing the phone number (rotating the secret) so the printed one is useless; hunting down every printed copy is slow, expensive, and sometimes impossible — which is why the proofread matters more than the recall.',
    workedExample: {
      title: 'Step by step — a simulated near-miss with an API key',
      steps: [
        'Situation (simulated, invented for practice): A teammate preparing a commit runs the review habit. The status list shows two files: rubric.md (expected) and config-local.txt (unexpected). The staged diff of config-local.txt shows a line reading: api_key = "FAKE-KEY-FOR-TRAINING-ONLY". (This is an invented placeholder, not a real credential.)',
        'Stop. The review habit did its job: an unexpected file and a secret-shaped value are both visible before anything is committed.',
        'Correct the staging: remove config-local.txt from the planned commit so only rubric.md is recorded.',
        'Prevent recurrence: add config-local.txt to the repository\'s .gitignore so it is excluded from future commits, and commit that .gitignore so every teammate gets the same protection.',
        'Check whether the secret was ever committed before: look at the history for config-local.txt. If it was committed or pushed at any point, treat the value as exposed: rotate it with the provider first, then decide with the team whether the costly history rewrite is still needed.',
        'Report the near-miss in one sentence: "Caught a local config file containing a credential-shaped value during staged-diff review; excluded via .gitignore; confirmed it was never committed; no rotation needed."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — review a staged change list',
      steps: [
        'Read this simulated list of files about to be committed (invented for practice; nothing is real): rubric.md — modified, 2 lines changed; prompts/safety.txt — modified, 5 lines changed; notes-personal.txt — new file containing meeting notes; eval-config.txt — new file containing the line endpoint_key = "TRAINING-PLACEHOLDER-NOT-REAL".',
        'For each file, decide: include in the commit, or exclude? Write your four decisions down.',
        'Expected reasoning: rubric.md and prompts/safety.txt are the intended work — include after reading their diffs. notes-personal.txt is personal material that does not belong in the shared history — exclude and consider ignoring it. eval-config.txt contains a credential-shaped value — exclude, add it to .gitignore, and check the history to make sure it was never committed before.',
        'Finish by writing the one-sentence pre-commit rule in your own words. (Reference: check which files changed, read their line changes, and never let a secret-shaped value reach a commit.)',
        'Nothing to submit. The sorting decision is the skill.',
      ],
    },
    mistakes: [
      'Staging everything with a catch-all command. Adding files individually and reviewing the staged diff is how stray files and secrets get caught.',
      'Believing deleting a file in a new commit removes its past. The old commits still contain the file; deletion only affects the next snapshot.',
      'Adding an already-committed file to .gitignore and assuming it is now excluded. Ignoring affects untracked files only; a tracked file must be untracked first, and history is unaffected.',
      'Rewriting history as a first response to a leaked secret. Rotation comes first and is often sufficient; history rewrites change commit IDs and disrupt every existing clone.',
      'Treating secret scanning as permission to be careless. Scanning is a safety net that alerts after exposure; the goal is still never committing the secret.',
    ],
    quickCheck: [
      {
        id: 'm10-l4-q1',
        prompt: 'A secret (such as an API key) was committed to a shared repository yesterday. What is the correct first response?',
        options: [
          'Delete the file in a new commit so the secret disappears.',
          'Add the file to .gitignore so it is ignored now.',
          'Revoke or rotate the secret with its provider so the leaked value stops working, then decide whether the history also needs cleaning.',
          'Nothing — repositories are private by default.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. A new commit records the next snapshot; the previous commit still contains the secret. Review this lesson\'s Plain explanation, paragraph 5.',
          'Wrong. Ignoring affects untracked files only; the secret is already in recorded history. Review this lesson\'s Plain explanation, paragraph 4.',
          'Correct. GitHub\'s sensitive-data guidance: rotate first — a revoked value cannot be misused — and only then weigh the costly history rewrite.',
          'Wrong. Repository visibility varies, and secrets have leaked from misconfigured or later-made-public repos; treat any committed secret as exposed. Review this lesson\'s Plain explanation, paragraph 3.',
        ],
        reviewLessonId: 'm10-l4',
      },
      {
        id: 'm10-l4-q2',
        prompt: 'What does a .gitignore file do?',
        options: [
          'It encrypts sensitive files so they cannot be read.',
          'It tells Git which untracked files to leave out of commits, using a plain list of name patterns.',
          'It removes a file from all previous commits automatically.',
          'It hides files from other people who clone the repository.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. .gitignore changes nothing about file contents or permissions; it is an exclusion list for version control. Review this lesson\'s Plain explanation, paragraph 4.',
          'Correct. This matches the official Git documentation: a gitignore file specifies intentionally untracked files to ignore.',
          'Wrong. It has no effect on files already tracked or on past commits. Review this lesson\'s Plain explanation, paragraph 4.',
          'Wrong. Ignored files are simply not recorded; anything already committed is visible to anyone who can clone. Review this lesson\'s Plain explanation, paragraph 4.',
        ],
        reviewLessonId: 'm10-l4',
      },
      {
        id: 'm10-l4-q3',
        prompt: 'You edited a rubric file but have not committed, and you want to abandon the edits and get the last committed version back. Which statement is accurate?',
        options: [
          'The edits are already in the history, so nothing can be done.',
          'You must ask the repository host to restore the file.',
          'The last committed snapshot still exists, and a restore action can return the file to it — discarding your uncommitted edits, which is exactly what you want here.',
          'You must delete the repository and clone it again.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Uncommitted edits are not in the history at all — that is why the committed snapshot is untouched. Review this lesson\'s Plain explanation, paragraph 2.',
          'Wrong. Restoration uses the snapshot recorded in the repository itself; no host support ticket is involved. Review this lesson\'s Plain explanation, paragraph 2.',
          'Correct. This is the documented role of git restore: return working-tree files to a recorded state; the uncommitted edits are deliberately discarded.',
          'Wrong. Re-cloning works but is a sledgehammer; restoring the file from the recorded snapshot is the designed, minimal fix. Review this lesson\'s Plain explanation, paragraph 2.',
        ],
        reviewLessonId: 'm10-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Pre-commit review',
        definition: 'The habit of checking which files changed and reading their line changes before recording a commit.',
      },
      {
        term: 'Restore (git restore)',
        definition: 'Returning files in the working tree to a recorded state, deliberately discarding uncommitted edits.',
      },
      {
        term: '.gitignore',
        definition: 'A plain list of patterns telling Git which untracked files to leave out of commits; it does not affect already-tracked files or past history.',
      },
      {
        term: 'Secret',
        definition: 'Any value that grants access — a password, API key, token, or private key file — which must never be committed.',
      },
      {
        term: 'Rotate (a credential)',
        definition: 'Revoking the exposed value and issuing a new one with the provider, so the leaked value stops working.',
      },
      {
        term: 'History rewrite',
        definition: 'Altering recorded commits to remove content; it changes commit IDs and disrupts existing clones, so it is a last resort after rotation.',
      },
      {
        term: 'Secret scanning',
        definition: 'An automatic safety net (offered by GitHub) that scans repository history for known credential patterns and alerts on exposure.',
      },
    ],
    recallCards: [
      {
        id: 'M10L4-RC1',
        front: 'What are the two steps of a safe pre-commit review?',
        back: 'Check which files changed (status), then read the actual line changes about to be recorded (the staged diff) — before committing.',
      },
      {
        id: 'M10L4-RC2',
        front: 'A secret was committed to a shared repository. What is the first response?',
        back: 'Revoke or rotate the secret with its provider so the leaked value stops working; deleting the file does not remove it from history.',
      },
      {
        id: 'M10L4-RC3',
        front: 'What does .gitignore do, and what is its key limitation?',
        back: 'It lists untracked files Git should leave out of commits; it has no effect on files already tracked or on past commits.',
      },
      {
        id: 'M10L4-RC4',
        front: 'Why is a history rewrite a last resort for leaked secrets?',
        back: 'It changes commit IDs, disrupts every existing clone, and needs careful coordination; rotation is faster and often sufficient.',
      },
      {
        id: 'M10L4-RC5',
        front: 'How do you recover a file whose uncommitted edits you want to abandon?',
        back: 'Restore it from the last committed snapshot (git restore); the edits are discarded because they were never recorded.',
      },
    ],
    sources: [
      {
        title:
          'Git reference documentation, gitignore — supports .gitignore as patterns for intentionally untracked files, and that already-tracked files are not affected',
        url: 'https://git-scm.com/docs/gitignore',
      },
      {
        title:
          'GitHub Docs, "Ignoring files" — supports committing .gitignore so all collaborators share the rules, and untracking a previously committed file before ignoring it',
        url: 'https://docs.github.com/en/get-started/git-basics/ignoring-files',
      },
      {
        title:
          'GitHub Docs, "Removing sensitive data from a repository" — supports rotate/revoke first, that a new commit does not remove the secret from history, history-rewrite side effects (changed commit hashes, clone coordination), and the prevention tips (avoid catch-all adds, review the staged diff)',
        url: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository',
      },
      {
        title:
          'GitHub Docs, "About secret scanning" — supports automatic scanning of repository history for hardcoded credentials and immediate rotation of detected secrets',
        url: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning',
      },
      {
        title:
          'Git reference documentation, git-restore — supports restoring working-tree files from a recorded source such as the last commit or the staging area',
        url: 'https://git-scm.com/docs/git-restore',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The concepts (review before commit, rotation first, ignore rules, rewrite side effects) are stable. Specific tool names, flags, and hosting features evolve; verify current official documentation before performing any real cleanup, and always involve the repository\'s owners.',
    ],
    verifyItems: [
      'Confirm GitHub\'s sensitive-data page still leads with revoke/rotate and still lists the history-rewrite side effects. (Page is updated periodically.)',
      'Confirm the secret-scanning page still describes scanning the full Git history and alerting on exposed credentials.',
      'Confirm every credential-shaped value in this lesson is an obvious invented placeholder and that none resembles a real token format.',
    ],
  },
  {
    id: 'm10-l5',
    number: 5,
    title: 'Case Study: Find Why an Evaluation Rubric Changed',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the real evaluator task of tracing a surprising change in a shared artifact to the exact commit, diff, and review discussion that explain it.',
    goal: 'By the end of this lesson you can follow a history-based investigation routine — read the file\'s commit history, read the suspect commit\'s diff, read the linked discussion, report the finding with evidence — and propose a safe fix direction.',
    why: 'When evaluation results suddenly shift, the cause is often not the model at all: a shared rubric, prompt, or dataset changed. An evaluator who can prove what changed, when, who did it, and why — from the repository\'s own records — turns a week of suspicion into a ten-minute lookup.',
    explanation: [
      'Note: All names, repositories, commits, and discussion text in this lesson are a clearly labeled simulation created for practice. No real repository, person, or product is involved.',
      'The scenario (simulated): your team scores model answers with a shared rubric stored in a Git repository hosted on GitHub, called eval-rubrics. This week, borderline answers started passing that would have failed last month. The model has not changed. Suspicion falls on the rubric.',
      'The investigation routine has four steps. Step one — name the artifact and the symptom precisely: "eval-rubrics / rubric.md; borderline answers now pass." Vague symptoms produce vague searches. Step two — read the commit history for that file. The commit history lists every commit newest first, with author, date, and message, and can be limited to the commits that touched one file. You are scanning for a commit whose message plausibly matches the symptom.',
      'Step three — read the suspect commit\'s diff. The diff shows the exact lines removed and added, which tells you what changed with certainty, independent of what anyone remembers. Step four — read the linked discussion. On GitHub, commits often arrive through a pull request that references an issue; the PR description, the review comments, and the issue hold the recorded intent: was this change deliberate, reviewed, and scoped?',
      'Only then do you report and fix. The report names the finding (which commit changed what), the evidence (the diff lines, the author and date, the PR and issue numbers), the impact (borderline answers now pass), and a fix direction. The safe fix direction for a wrong committed change is a new reviewed change that restores the correct content — for example a new pull request returning the threshold to its intended value — so the history honestly records both the mistake and the repair.',
    ],
    analogy:
      'A bank does not investigate a surprising balance by asking around the office; it reads the ledger. Each ledger line has a date, an amount, an authorizing signature, and a reference number for the paperwork that explains it. The commit history is the ledger, the diff is the exact amount of the transaction, and the pull request plus issue is the attached paperwork. Auditors never tear pages out of the ledger to fix a wrong entry; they add a correcting entry, so the record stays complete and honest.',
    workedExample: {
      title: 'Simulated case — the drifting pass rate',
      steps: [
        'Ticket (simulated): "Since mid-month, borderline model answers pass review that previously failed. Model and dataset unchanged. Rubric lives in eval-rubrics / rubric.md. Find out why."',
        'Name artifact and symptom: file rubric.md; symptom is a loosened passing standard appearing mid-month.',
        'Read the file\'s history (simulated output): commit c7, 14 Oct, by Dana — "Lower passing threshold to 3.0 (pilot group)"; commit c6, 2 Oct, by Priya — "Clarify accuracy criterion wording"; commit c5, 18 Sep — "Initial rubric v2". One message matches the symptom exactly.',
        'Read c7\'s diff (simulated): one line removed — "Passing threshold: 3.5" — and one line added — "Passing threshold: 3.0". No other lines changed. The what is now certain.',
        'Read the discussion (simulated): c7 came through PR 14, which references issue 9. Issue 9 shows the pilot group\'s borderline cases clustered just below the old threshold; PR 14\'s review approved the change for the pilot group only, with a note to revert after the pilot. The change was intentional and reviewed — but it reached the shared main line used by everyone.',
        'Report: "Finding: commit c7 (14 Oct, Dana) lowered the passing threshold from 3.5 to 3.0; evidence: the one-line diff; intent recorded in PR 14 and issue 9 as a pilot-only experiment with a planned revert. Impact: all reviewers, not just the pilot, are applying 3.0. Fix direction: open a new pull request restoring 3.5 for general use (the planned pilot revert), reference issue 9, and confirm who should be using the pilot branch meanwhile."',
        'Notice what did not appear: blame, guessing, or quietly editing the file. Every claim has a pointer to a record.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 5 minutes — run the four-step investigation yourself',
      steps: [
        'Read this simulated commit history for rubric.md (invented for practice): c9, 21 Oct, Sam — "Fix typo in clarity criterion"; c8, 15 Oct, Riley — "Add example answer to criterion 2"; c7, 14 Oct, Dana — "Lower passing threshold to 3.0 (pilot group)"; c6, 2 Oct, Priya — "Clarify accuracy criterion wording".',
        'Symptom to investigate: starting 15 Oct, borderline answers began passing. Write down which commit you would inspect first and why.',
        'Now read this simulated diff for c7: minus line "Passing threshold: 3.5", plus line "Passing threshold: 3.0", no other changes. Write down, in one sentence, exactly what changed.',
        'Finally, this simulated note is attached to PR 14, linked from issue 9: "Pilot only; revert after the pilot ends 30 Oct." Write your report in the lesson\'s shape: finding, evidence, impact, fix direction.',
        'Compare your report to the Worked example. Check that your fix direction is a new reviewed change (a pull request restoring the intended value), not a silent edit and not history surgery.',
        'Nothing to submit. Running the routine end to end on paper is the skill.',
      ],
    },
    mistakes: [
      'Blaming the newest teammate or the model first. The evidence path is history, diff, discussion — in that order — before any name is attached to a conclusion.',
      'Stopping at the commit message. The message states intent; only the diff proves what actually changed.',
      'Skipping the linked pull request and issue. A change can be deliberate and reviewed yet still wrong for the current situation; the recorded intent decides the right fix.',
      'Fixing by quietly editing the file or by rewriting history. The honest repair is a new reviewed change that restores the correct content, keeping the record complete.',
      'Reporting a verdict with no pointers. "Someone changed the rubric" is unusable; "commit c7 changed this line, per PR 14 and issue 9" is actionable.',
    ],
    quickCheck: [
      {
        id: 'm10-l5-q1',
        prompt: 'Borderline answers suddenly pass review and you suspect the shared rubric changed. What is the best first investigative step?',
        options: [
          'Ask the newest teammate whether they broke the rubric.',
          'Recreate the rubric from memory so the team has a clean copy.',
          'Open the commit history for the rubric file and look for recent commits whose messages match the symptom.',
          'Rewrite the repository history to remove the last month of commits.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Suspicion is not evidence, and the newest person is not a data source. The routine starts with the file\'s recorded history. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
          'Wrong. Rebuilding from memory destroys the very evidence you need and loses the recorded history. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
          'Correct. Step one and two of the routine: name the artifact and symptom, then scan the file\'s commit history for a matching change.',
          'Wrong. History rewrites are a disruptive last resort reserved for problems like leaked secrets, never an investigation tool. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        ],
        reviewLessonId: 'm10-l5',
        reviewLessonIdsByOption: [['m10-l5'], ['m10-l5'], [], ['m10-l4']],
      },
      {
        id: 'm10-l5-q2',
        prompt: 'The suspect commit\'s diff shows: minus line "Passing threshold: 3.5", plus line "Passing threshold: 3.0", no other lines. What exactly does this prove?',
        options: [
          'The passing threshold was raised from 3.0 to 3.5.',
          'The entire rubric was rewritten.',
          'The rubric file was deleted and recreated.',
          'The passing threshold line changed from 3.5 to 3.0 and nothing else changed in that commit.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Minus marks the old content (3.5, removed) and plus marks the new content (3.0, added); the direction is a lowering. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
          'Wrong. A diff shows exactly the lines that changed; one removed line and one added line is a one-line change, not a rewrite. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
          'Wrong. Deletion and recreation would appear as every line removed then every line added, which is not what this diff shows. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
          'Correct. The diff is the ground truth: one line, one direction, nothing else. Now the linked PR and issue can explain the intent.',
        ],
        reviewLessonId: 'm10-l5',
        reviewLessonIdsByOption: [['m10-l2'], ['m10-l2'], ['m10-l2'], []],
      },
      {
        id: 'm10-l5-q3',
        prompt: 'The diff proves the threshold changed, and PR 14 plus issue 9 show it was approved as a pilot-only experiment with a planned revert — yet it is live for everyone. What is the right fix direction?',
        options: [
          'Edit the threshold back directly on the main branch without telling anyone.',
          'Open a new pull request restoring the intended value for general use, reference issue 9, and let the team review the repair like any other change.',
          'Delete the repository and start fresh so the mistake disappears.',
          'Do nothing, because a reviewed change cannot be a problem.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Silent direct edits bypass the review step that exists to protect the shared version, and they leave no recorded reasoning for the next investigator. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
          'Correct. The repair goes through the same reviewed path as every change, references the recorded intent, and keeps the history honest.',
          'Wrong. Deleting the repository destroys the evidence and the whole project history; the routine ends in a correcting entry, not a fire. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
          'Wrong. The discussion itself says the change was scoped to the pilot with a planned revert; reviewed does not mean correct for every context. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        ],
        reviewLessonId: 'm10-l5',
        reviewLessonIdsByOption: [['m10-l3'], [], ['m10-l5'], ['m10-l3']],
      },
    ],
    keyTerms: [
      {
        term: 'Commit history',
        definition: 'The repository\'s list of commits, newest first, with author, date, and message; can be limited to commits that touched one file.',
      },
      {
        term: 'Diff review',
        definition: 'Reading a commit\'s exact removed and added lines to prove what changed, independent of anyone\'s memory.',
      },
      {
        term: 'Linked discussion',
        definition: 'The pull request and issue records attached to a change, which preserve the intent, review, and scope decisions.',
      },
      {
        term: 'Correcting change',
        definition: 'A new reviewed commit or pull request that restores the intended content, keeping history honest instead of erasing the mistake.',
      },
      {
        term: 'Evidence-based report',
        definition: 'A finding that names what changed and points to records (commit, diff, PR, issue), plus impact and a fix direction.',
      },
    ],
    recallCards: [
      {
        id: 'M10L5-RC1',
        front: 'What is the four-step routine for investigating a suspected change to a shared file?',
        back: 'Name the artifact and symptom → read the file\'s commit history → read the suspect commit\'s diff → read the linked pull request and issue for intent.',
      },
      {
        id: 'M10L5-RC2',
        front: 'Why is the diff read after the commit history, not instead of it?',
        back: 'The history finds the suspect commit (who, when, message); the diff proves exactly which lines changed. Intent needs the linked PR and issue.',
      },
      {
        id: 'M10L5-RC3',
        front: 'What is the safe fix for a wrong committed change?',
        back: 'A new reviewed change (for example a pull request) that restores the correct content, so the history records both the mistake and the repair.',
      },
      {
        id: 'M10L5-RC4',
        front: 'What belongs in an evidence-based change report?',
        back: 'The finding (which commit changed what), evidence (diff lines, author, date, PR and issue numbers), impact, and a fix direction.',
      },
    ],
    sources: [
      {
        title:
          'Pro Git (official Git book), "Viewing the Commit History" — supports history listing commits newest first with checksum, author, date, and message; limiting history to one file\'s path; and showing each commit\'s patch (diff)',
        url: 'https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History',
      },
      {
        title:
          'GitHub Docs, "About pull requests" — supports PRs as the reviewable record around a change, including description, commits, and the Files changed diff tab',
        url: 'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests',
      },
      {
        title:
          'GitHub Docs, "About issues" — supports issues as the preserved record of why work was requested, with references between issues and pull requests',
        url: 'https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The investigation routine is stable. Hosting-site page layouts and command details can change; verify against current documentation before performing a real investigation, and confirm every scenario element in this lesson remains clearly labeled simulated.',
    ],
    verifyItems: [
      'Confirm the Pro Git history chapter still documents path-limited history and per-commit patch display. (Stable book text, low risk.)',
      'Confirm the two GitHub Docs pages still support PR/issue roles as described. (Docs reorganize occasionally; update deep links if moved.)',
      'Confirm all names, commits, PRs, and issues in the lesson are invented and labeled simulated.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm10-capstone',
  title: 'Capstone: Investigate the Rubric Change',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. The team\'s shared rubric lives in a versioned repository (full simulated scenario below), and borderline answers have started passing that previously failed.',
    'Your assignment: complete the five tasks below to produce an evidence-based change report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — the repository, people, commits, pull request, issue, and key below are all invented for this exercise; nothing is real',
    title: 'Repository "eval-rubrics" and file "rubric.md" (both simulated)',
    facts: [
      { label: 'Symptom', value: 'Since 15 October, borderline model answers pass review that previously failed. The model and dataset are unchanged.' },
      {
        label: 'Commit history for rubric.md (newest first)',
        value: 'c9 · 21 Oct · Sam — "Fix typo in clarity criterion"; c8 · 15 Oct · Riley — "Add example answer to criterion 2"; c7 · 14 Oct · Dana — "Lower passing threshold to 3.0 (pilot group)"; c6 · 2 Oct · Priya — "Clarify accuracy criterion wording"',
      },
      {
        label: 'Diff of commit c7',
        value: 'One line removed: "Passing threshold: 3.5". One line added: "Passing threshold: 3.0". No other lines changed.',
      },
      {
        label: 'Pull request 14 (references issue 9)',
        value: 'Introduced commit c7. Review: approved with the note "Pilot group only; revert after the pilot ends 30 Oct."',
      },
      {
        label: 'Issue 9',
        value: 'Pilot group\'s borderline answers cluster just below the old threshold; proposes testing a lower threshold for the pilot only.',
      },
      {
        label: 'Today\'s staged change list (not yet committed)',
        value: 'rubric.md (modified, 2 lines) and eval-config.txt (new file containing endpoint_key = "TRAINING-PLACEHOLDER-NOT-REAL" — an invented value, not a real credential)',
      },
    ],
  },
  questions: [
    {
      id: 'm10-capstone-t1',
      prompt: 'Task 1 (20%) — Locate the suspect. Which commit most plausibly explains the symptom?',
      options: [
        'c9, because the newest commit is always the one that broke things.',
        'c7, because its message ("Lower passing threshold to 3.0") matches the symptom and its 14 Oct date sits right before the 15 Oct onset.',
        'c6, because the oldest listed change is usually the cause.',
        'It is impossible to tell from a commit history.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Newest is not a match criterion; c9 is a typo fix with no relationship to passing standards. The routine matches message and timing to the symptom. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Correct. Message matches the symptom, timing matches the onset, and the diff (Task 2) will confirm it.',
        'Wrong. Age is not evidence either; c6 clarifies wording and predates the symptom by two weeks. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Wrong. A repository records every version with author, date, and message precisely so this question is answerable. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
      ],
      reviewLessonId: 'm10-l5',
      reviewLessonIdsByOption: [['m10-l5'], [], ['m10-l5'], ['m10-l1']],
    },
    {
      id: 'm10-capstone-t2',
      prompt: 'Task 2 (20%) — Read the evidence. What does the diff of commit c7 prove?',
      options: [
        'The passing threshold was raised from 3.0 to 3.5.',
        'The whole rubric file was rewritten in one commit.',
        'Commit c7 was reviewed and approved.',
        'The passing threshold line changed from 3.5 to 3.0, and nothing else changed in that commit.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Minus marks the removed old line (3.5) and plus marks the added new line (3.0), so the threshold went down, not up. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Wrong. One removed line and one added line is a one-line change; a rewrite would show every line replaced. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Wrong. A diff shows what changed, never whether anyone reviewed it; review state lives on the pull request. Review Lesson 2 — Commits, Diffs, Branches, and Merges and Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Correct. The diff is the ground truth of the change: one line, one direction, nothing else.',
      ],
      reviewLessonId: 'm10-l2',
      reviewLessonIdsByOption: [['m10-l2'], ['m10-l2'], ['m10-l2', 'm10-l3'], []],
    },
    {
      id: 'm10-capstone-t3',
      prompt: 'Task 3 (20%) — Interpret the records. What do PR 14 and issue 9 together tell you?',
      options: [
        'The change was intentional and reviewed, but scoped to the pilot group with a planned revert — so its presence on the shared main line is the anomaly to fix.',
        'Because the PR was approved, the change must apply to everyone permanently.',
        'Issue 9 is a bug report and therefore irrelevant to a rubric decision.',
        'The PR shows Dana changed the threshold alone, with no review.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Intent (issue 9), scope and review (PR 14), and the planned revert are all recorded; the change outliving its pilot scope is the problem.',
        'Wrong. Approval had an explicit scope — "pilot group only; revert after the pilot" — recorded in the review note. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. Issues track ideas, tasks, and requests as well as bugs; issue 9 is exactly where the reasoning was preserved. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. A pull request is by design a review record, and this one names an approval; it shows the opposite of an unreviewed solo change. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
      ],
      reviewLessonId: 'm10-l3',
      reviewLessonIdsByOption: [[], ['m10-l3'], ['m10-l3'], ['m10-l3']],
    },
    {
      id: 'm10-capstone-t4',
      prompt: 'Task 4 (20%) — Protect the repository. Today\'s staged list includes eval-config.txt with a credential-shaped value. What should happen before committing?',
      options: [
        'Commit it — the tool needs the key, and the repository keeps files safe.',
        'Commit everything now and delete eval-config.txt in tomorrow\'s commit.',
        'Commit it, then add the filename to .gitignore afterward.',
        'Exclude eval-config.txt from the commit, add it to .gitignore so it stays excluded, and check the history to confirm the file was never committed before — rotating the value immediately if it ever was.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A repository remembers every commit; publishing a credential-shaped value to a shared history is exactly the accident this module teaches you to prevent. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Wrong. Deleting the file in a later commit does not remove the value from the earlier commit\'s snapshot; the history keeps it. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Wrong. .gitignore only affects untracked files; committing first puts the value into history, which ignoring cannot undo. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Correct. Exclude, ignore, verify the history, and rotate if the value was ever committed — the full prevention-and-response sequence from Lesson 4.',
      ],
      reviewLessonId: 'm10-l4',
      reviewLessonIdsByOption: [['m10-l4'], ['m10-l4'], ['m10-l4'], []],
    },
    {
      id: 'm10-capstone-t5',
      prompt: 'Task 5 (20%) — Write the report. Which report sentence is correctly evidence-based?',
      options: [
        '"Dana broke the rubric on 14 October; please be more careful."',
        '"The model regressed in mid-October and needs retraining."',
        '"Finding: commit c7 (14 Oct) lowered the passing threshold from 3.5 to 3.0, one line, confirmed by the diff; intent recorded in PR 14 and issue 9 as pilot-only with a planned revert. Impact: all reviewers are applying 3.0. Fix direction: open a new pull request restoring 3.5 for general use, referencing issue 9."',
        '"Delete commit c7 from the repository history so the mistake never happened."',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Blame without records is not a report; the evidence shows a reviewed, scoped change, and the useful output is the finding plus fix direction. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Wrong. The model and dataset are unchanged, and the evidence points at a rubric edit; conclusions follow evidence, not hunches. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Correct. Finding + evidence pointers + recorded intent + impact + fix direction: the complete shape from Lesson 5.',
        'Wrong. Rewriting history is disruptive, destroys the evidence, and is reserved for cases like leaked secrets after rotation; the honest repair is a new reviewed correcting change. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets and Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
      ],
      reviewLessonId: 'm10-l5',
      reviewLessonIdsByOption: [['m10-l5'], ['m10-l5'], [], ['m10-l4', 'm10-l5']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm10-exam',
  title: 'Version Control Basics Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm10-exam-e1',
      prompt: 'Why is every clone in a distributed version control system effectively a backup?',
      options: [
        'Because each clone holds a full mirror of the repository, including its complete history.',
        'Because clones are stored on the hosting company\'s servers.',
        'Because clones are compressed into a single file.',
        'Because a clone only contains files that never change.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Full history everywhere means any surviving copy can restore the project.',
        'Wrong. A clone lives on your own computer; hosting is a separate service. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. Compression is not what makes a clone a backup; the complete mirrored history is. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. Clones contain every recorded version of changeable files — that is the point. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
      ],
      reviewLessonId: 'm10-l1',
      reviewLessonIdsByOption: [[], ['m10-l1'], ['m10-l1'], ['m10-l1']],
    },
    {
      id: 'm10-exam-e2',
      prompt: 'Which statement correctly separates Git from GitHub?',
      options: [
        'They are two names for the same product.',
        'Git is a website; GitHub is a command-line tool.',
        'GitHub invented version control in 2005.',
        'Git is the distributed version control tool; GitHub is a website that hosts Git repositories and adds collaboration features.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. One is a tool, the other is a hosting site; Git works with no website at all. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. The roles are reversed: Git is the tool, GitHub is the site. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Wrong. Git was created by the Linux kernel community in 2005; hosting platforms came later and version control itself is older still. Review Lesson 1 — Versions, Repositories, and Why Git Exists.',
        'Correct. Tool versus host is the essential distinction.',
      ],
      reviewLessonId: 'm10-l1',
      reviewLessonIdsByOption: [['m10-l1'], ['m10-l1'], ['m10-l1'], []],
    },
    {
      id: 'm10-exam-e3',
      prompt: 'What is the purpose of staging before committing?',
      options: [
        'To upload the files to the remote repository.',
        'To select exactly which changes go into the next commit, so related edits form one tidy recorded snapshot.',
        'To compress the files so the commit is smaller.',
        'To lock the files so no teammate can edit them.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Staging happens locally and only chooses the content of the next commit; sending commits elsewhere is a separate sharing step. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Correct. The stage-then-commit split exists so you record exactly what you intend, nothing more.',
        'Wrong. Staging is about selection, not compression. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Wrong. Git does not lock files; teammates edit freely and merges reconcile the work. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
      ],
      reviewLessonId: 'm10-l2',
      reviewLessonIdsByOption: [['m10-l2'], [], ['m10-l2'], ['m10-l2']],
    },
    {
      id: 'm10-exam-e4',
      prompt: 'What is a merge conflict?',
      options: [
        'An error message meaning the repository is corrupted.',
        'A sign that one teammate must be removed from the project.',
        'A stop-and-ask state where both sides changed the same lines differently, so a person must choose the right content and commit the resolution.',
        'A conflict between two different hosting websites.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Conflicts are routine and the repository is fine; Git simply refuses to guess between two edits. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Wrong. Conflicts come from overlapping edits, not misconduct, and are resolved in the file. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
        'Correct. Human judgment resolves the overlapping lines, and the resolution is committed like any change.',
        'Wrong. A merge conflict concerns edits within one repository\'s branches, not services. Review Lesson 2 — Commits, Diffs, Branches, and Merges.',
      ],
      reviewLessonId: 'm10-l2',
      reviewLessonIdsByOption: [['m10-l2'], ['m10-l2'], [], ['m10-l2']],
    },
    {
      id: 'm10-exam-e5',
      prompt: 'A teammate says: "The threshold change is in PR 21, not merged yet." What does that tell you?',
      options: [
        'The change is a reviewable proposal; the main branch does not contain it until the PR is merged.',
        'The change is already official on the main branch.',
        'The change was rejected and deleted.',
        'The change is a bug report, not a code or content change.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. A pull request proposes and gathers review; merging is the moment the change becomes official.',
        'Wrong. "Not merged" means precisely that it has not entered the target branch. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. An open, unmerged PR is pending, not rejected; closed-without-merge would be the rejected state. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. A bug report would be an issue; a pull request carries a proposed set of changes with its diff. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
      ],
      reviewLessonId: 'm10-l3',
      reviewLessonIdsByOption: [[], ['m10-l3'], ['m10-l3'], ['m10-l3']],
    },
    {
      id: 'm10-exam-e6',
      prompt: 'Which set correctly matches the three remote actions?',
      options: [
        'Clone = send commits; push = copy the repository with history; pull = propose a merge.',
        'Clone = copy a repository including its full history to your computer; push = send your commits to the remote; pull = bring others\' new commits into your copy.',
        'Clone, push, and pull all mean "download the latest file."',
        'Clone = delete the remote; push = review a diff; pull = open an issue.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The three meanings are scrambled; cloning is the full-history copy, pushing sends commits, and a merge proposal is a pull request, not a pull. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Correct. Copy down once, send up, receive down — the three everyday remote actions.',
        'Wrong. Only pull receives changes, and it brings commits, not single files. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
        'Wrong. None of the three deletes anything; reviewing diffs and opening issues are separate features. Review Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests.',
      ],
      reviewLessonId: 'm10-l3',
      reviewLessonIdsByOption: [['m10-l3'], [], ['m10-l3'], ['m10-l3']],
    },
    {
      id: 'm10-exam-e7',
      prompt: 'A real API key was accidentally committed and pushed to a shared repository. What is the correct first action?',
      options: [
        'Delete the file in a new commit so the key no longer appears.',
        'Add the filename to .gitignore.',
        'Wait for the next scheduled scan to confirm the leak.',
        'Revoke or rotate the key with its provider so the leaked value stops working.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The earlier commit still contains the key; a new deletion commit only affects the next snapshot. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Wrong. Ignoring affects untracked files only and cannot remove recorded history. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Wrong. A committed credential is already exposed; response is immediate, not scheduled. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Correct. Rotation comes first — a revoked value cannot be misused — and GitHub\'s own guidance says it may be sufficient on its own.',
      ],
      reviewLessonId: 'm10-l4',
      reviewLessonIdsByOption: [['m10-l4'], ['m10-l4'], ['m10-l4'], []],
    },
    {
      id: 'm10-exam-e8',
      prompt: 'A config file holding a password was committed last week. A teammate adds its name to .gitignore and says the problem is solved. What is accurate?',
      options: [
        'Correct — .gitignore removes the file from history.',
        'Wrong — .gitignore only affects untracked files; the password remains in past commits, so it must be treated as exposed and rotated, and the file must be untracked before ignoring helps going forward.',
        'Correct — .gitignore encrypts the file in old commits.',
        'Wrong — but only because the filename should have been in uppercase.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Ignoring never touches recorded history. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Correct. The limitation is documented: already-tracked files are unaffected, history keeps the secret, and rotation is the first response.',
        'Wrong. .gitignore changes nothing about file contents, past or present. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
        'Wrong. Pattern capitalization is irrelevant here; the issue is that ignoring cannot undo a commit. Review Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets.',
      ],
      reviewLessonId: 'm10-l4',
      reviewLessonIdsByOption: [['m10-l4'], [], ['m10-l4'], ['m10-l4']],
    },
    {
      id: 'm10-exam-e9',
      prompt: 'What is the correct order of the four-step investigation routine for a suspected change to a shared file?',
      options: [
        'Read the diff of a random commit → ask teammates → edit the file → report.',
        'Read the linked issue → rewrite history → read the diff → commit a fix directly to main.',
        'Blame the model → restore the laptop → reopen the file → guess the cause.',
        'Name the artifact and symptom → read the file\'s commit history → read the suspect commit\'s diff → read the linked pull request and issue for intent.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A random diff proves nothing about which commit matters, and asking around substitutes memory for records. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Wrong. History rewriting is not an investigation step, and direct unreviewed fixes skip the recorded-review path. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Wrong. Every step here replaces evidence with a guess. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Correct. Symptom, history, diff, discussion — each step narrows from "something changed" to "this line, by this person, for this recorded reason."',
      ],
      reviewLessonId: 'm10-l5',
      reviewLessonIdsByOption: [['m10-l5'], ['m10-l5'], ['m10-l5'], []],
    },
    {
      id: 'm10-exam-e10',
      prompt: 'Which report about a rubric change is properly evidence-based?',
      options: [
        '"Someone changed the rubric; please check your own work."',
        '"Finding: commit c7 changed the passing threshold from 3.5 to 3.0 (confirmed by its one-line diff); PR 14 and issue 9 record the intent as a pilot-only experiment with a planned revert; impact: all reviewers currently apply 3.0; fix direction: a new pull request restoring 3.5 for general use."',
        '"The rubric is corrupted and the repository must be deleted."',
        '"I have a feeling the threshold changed sometime recently."',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. No commit, no diff, no impact, no fix direction — nothing a teammate can act on. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Correct. Finding, evidence pointers, recorded intent, impact, and fix direction — the complete report shape.',
        'Wrong. A recorded change is not corruption, and deletion destroys the evidence that explains the situation. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
        'Wrong. A feeling is the starting suspicion; the routine exists to replace it with records before reporting. Review Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed.',
      ],
      reviewLessonId: 'm10-l5',
      reviewLessonIdsByOption: [['m10-l5'], [], ['m10-l5'], ['m10-l5']],
    },
  ],
}
