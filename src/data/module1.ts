import type { Assessment, Lesson } from '@/types/learning'

// Module 1 — Hardware Basics for AI Work.
// Content integrated verbatim (Markdown stripped to plain renderable text) from
// the independently reviewed .work/module1-draft.md. Do not renumber IDs.

export const lessons: Lesson[] = [
  {
    id: 'm1-l1',
    number: 1,
    title: 'CPU: The General-Purpose Processor',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator judge whether a local tool or model can run acceptably on a given computer.',
    goal: 'By the end of this lesson you can explain what a CPU is, what "general-purpose" means, and why the CPU matters when you decide whether a computer can run an AI tool.',
    why: 'Entry-level AI evaluators often test tools and models on ordinary computers. Knowing what the CPU does lets you make a first, honest judgment about whether a machine is even a candidate for the job before you spend time installing anything.',
    explanation: [
      'CPU stands for central processing unit. It is the chip that runs the instructions of every program on your computer: your browser, your spreadsheet, your operating system, and any local AI tool. A program is just a long list of instructions ("load this number, add these two, store the result"), and the CPU\'s job is to fetch each instruction and carry it out, one after another, very quickly.',
      'The CPU is called general-purpose because it is designed to handle any kind of task, not one fixed job. It works well on varied, step-by-step work where each step depends on the one before it (this is called serial execution). Modern CPUs contain several cores — think of each core as an independent worker that can run its own stream of instructions — so a CPU can do a handful of things at once, but not thousands.',
      'The CPU does not work alone. It retrieves the instructions and data it needs from RAM (the computer\'s short-term working memory, covered in Lesson 2). If the data the CPU needs is not in RAM, everything slows down while it is fetched from storage.',
      'A brief hardware history. In 1971, Intel released the 4004, widely credited as the first commercially available general-purpose programmable microprocessor — a whole CPU on a single chip. It was originally built for a Busicom calculator, but the key idea was new: instead of building a custom hard-wired circuit for every product, one programmable chip could be given different instructions for different jobs. That general-purpose idea is still the foundation of every laptop and phone you will evaluate AI tools on today.',
    ],
    analogy:
      'Think of the CPU as the head chef in a small restaurant kitchen. The chef is highly skilled and can cook anything on the menu — soup, steak, dessert — but works through each order step by step. RAM is the counter space right in front of the chef: the ingredients currently being used must be on the counter. Storage (Lesson 2) is the pantry down the hall: big, but slow to walk to. A more skilled chef (a stronger CPU) finishes each order faster, but one chef still cannot plate a thousand dishes at the same instant.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: Your manager asks: "We have two laptops for testing a small local AI tool. Laptop A has a recent mid-range CPU; Laptop B has a much older budget CPU. Same RAM, same storage. Which is the better first candidate?"',
        'Identify what the tool asks the computer to do: run program instructions — a mix of loading the model, reading your input, and producing output.',
        'Recall what the CPU does: it is the general-purpose engine that runs those instructions.',
        'Compare: with RAM and storage equal, the machine with the more capable general-purpose processor is the safer first candidate for acceptable speed.',
        'Conclusion: Test Laptop A first. You have not proven it will run the tool well — that needs the checks in Lessons 4 and 5 — but you have made a reasonable, explainable first judgment.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'Press Ctrl + Shift + Esc to open Task Manager.',
        'If you see a small window, click More details.',
        'Open the Performance tab and select CPU.',
        'Note the CPU\'s name (top right) and the number of cores listed.',
        'Open a few apps and watch the CPU utilization graph move — that is your general-purpose processor switching between many different jobs.',
        'On your Samsung phone: open Settings → About phone and find the processor/chip name. You do not need to understand the model number; the point is that your phone also has a general-purpose CPU.',
        'There is nothing to submit. Being able to find this information is the skill.',
      ],
    },
    mistakes: [
      'Thinking the CPU does everything alone. The CPU depends on RAM for its working data; a capable CPU starved of RAM still struggles (Lesson 2).',
      'Confusing "more cores" with "unlimited parallel work." A handful of cores is not thousands; massively parallel AI math is why GPUs exist (Lesson 3).',
      'Judging a computer only by CPU model name. Model names change constantly and are not a skill; the judgment skill is matching the kind of work to the kind of hardware.',
      'Assuming a strong CPU guarantees a model will run. Running a model also depends on memory and sometimes a GPU — Lesson 4 shows the full checklist.',
    ],
    quickCheck: [
      {
        id: 'm1-l1-q1',
        prompt: 'What does "general-purpose" mean when we describe a CPU?',
        options: [
          'It can only run one fixed program built into it.',
          'It can run thousands of tasks at exactly the same instant.',
          'It is designed to run many different kinds of programs by following whatever instructions it is given.',
          'It stores files permanently for the computer.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. That describes a hard-wired circuit, like early custom calculator chips. The whole point of the 1971 programmable microprocessor was that one chip could run different instructions. Review this lesson\'s Plain explanation and history.',
          'Wrong. That describes highly parallel hardware such as a GPU (Lesson 3). A CPU has a small number of cores and is strongest at varied, step-by-step work.',
          'Correct. The CPU executes the instructions of any program: browser, spreadsheet, or local AI tool.',
          'Wrong. Permanent storage is the drive\'s job (Lesson 2). The CPU processes instructions; it is not storage.',
        ],
        reviewLessonId: 'm1-l1',
      },
      {
        id: 'm1-l1-q2',
        prompt: 'Where does the CPU get the instructions and data it is currently working on?',
        options: [
          'From RAM.',
          'From permanent storage, directly, every time.',
          'From the GPU.',
          'From the internet.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. The CPU executes program instructions retrieved from RAM, the short-term working memory.',
          'Wrong. Programs and data are loaded from slower storage into RAM first so the CPU can reach them quickly. Going to the drive for every instruction would be very slow (the pantry-vs-counter analogy).',
          'Wrong. A GPU is a separate processor for parallel work (Lesson 3); it is not where the CPU fetches its ordinary instructions.',
          'Wrong. The internet is not part of the instruction path. A local AI tool runs using the computer\'s own CPU and memory, with no network needed after download.',
        ],
        reviewLessonId: 'm1-l1',
      },
      {
        id: 'm1-l1-q3',
        prompt: 'The 1971 Intel 4004 matters in computing history because it:',
        options: [
          'Was the first graphics processor for AI.',
          'Was the first chip with thousands of cores.',
          'Removed the need for RAM.',
          'Showed one programmable chip could replace custom hard-wired logic for many different jobs.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. GPUs came much later and grew out of graphics work (Lesson 3). The 4004 was a CPU.',
          'Wrong. Early microprocessors had a single processing core; many-core designs came decades later.',
          'Wrong. CPUs have always needed memory to hold instructions and working data; the 4004 did not change that.',
          'Correct. Built for a calculator, it proved the general-purpose microprocessor idea that every modern device still uses.',
        ],
        reviewLessonId: 'm1-l1',
      },
    ],
    keyTerms: [
      {
        term: 'CPU (central processing unit)',
        definition: 'The general-purpose chip that executes the instructions of every program on a computer.',
      },
      {
        term: 'General-purpose',
        definition: 'Designed to handle many different kinds of tasks rather than one fixed job.',
      },
      {
        term: 'Core',
        definition: 'An independent processing unit inside a CPU; a multi-core CPU can run a few instruction streams at once.',
      },
      {
        term: 'Serial execution',
        definition: 'Carrying out instructions one after another, where later steps depend on earlier ones.',
      },
      {
        term: 'Microprocessor',
        definition: 'A complete CPU built on a single chip.',
      },
      {
        term: 'Instruction',
        definition: 'A single basic operation (load, add, store, compare) that a program asks the CPU to perform.',
      },
    ],
    recallCards: [
      {
        id: 'M1L1-RC1',
        front: 'What does CPU stand for, and what is its job?',
        back: 'Central processing unit; it executes the instructions of every program on the computer.',
      },
      {
        id: 'M1L1-RC2',
        front: 'What does "general-purpose" mean for a CPU?',
        back: 'It is designed to run many different kinds of programs by following whatever instructions it is given, not one hard-wired task.',
      },
      {
        id: 'M1L1-RC3',
        front: 'Where does the CPU get the instructions and data it is actively working on?',
        back: 'From RAM, the short-term working memory.',
      },
      {
        id: 'M1L1-RC4',
        front: 'Why is the 1971 Intel 4004 historically important?',
        back: 'It was an early general-purpose programmable microprocessor, showing one chip could replace custom hard-wired logic for many jobs.',
      },
      {
        id: 'M1L1-RC5',
        front: 'Why can\'t an ordinary CPU run thousands of tasks at the same instant?',
        back: 'It has only a small number of cores and is built for varied, mostly serial work, not massive parallelism.',
      },
    ],
    sources: [
      {
        title:
          'Intel, "CPU vs. GPU: What\'s the Difference?" — supports CPU as general-purpose, multi-core, suited to varied latency-sensitive serial work',
        url: 'https://www.intel.com/content/www/us/en/products/docs/processors/cpu-vs-gpu.html',
      },
      {
        title:
          'Intel Museum, "Announcing a New Era of Integrated Electronics — The Intel 4004" — supports the 1971 4004, its Busicom calculator origin, and programmable logic replacing hard-wired circuits',
        url: 'https://www.intel.com/content/www/us/en/history/museum-story-of-intel-4004.html',
      },
      {
        title: 'Intel, "What Is RAM Vs. Processor?" — supports the CPU executing instructions retrieved from RAM',
        url: 'https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Specific CPU models, core counts, and speed numbers change every year and are not exam material here. The stable facts are: the CPU is general-purpose, it runs instructions mostly in order, and it works on data held in RAM.',
    ],
    verifyItems: [
      'Confirm the Intel 4004 page still supports "1971, Busicom calculator origin, programmable chip replacing hard-wired logic." (Historical fact, low risk.)',
      'Confirm the CPU-vs-GPU page still supports "general-purpose, multi-core, varied serial work." (Vendor page; wording may change.)',
    ],
  },
  {
    id: 'm1-l2',
    number: 2,
    title: 'RAM vs Storage: Working Space vs Keeping Data',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps you distinguish insufficient memory from insufficient disk space when a local AI tool fails.',
    goal: 'By the end of this lesson you can explain the difference between RAM and storage, check both on a Windows laptop, and say which one is the likely culprit when a program fails.',
    why: 'Local AI tools fail in two very common ways: "not enough memory" and "not enough disk space." These are different problems with different fixes, and an evaluator who can tell them apart saves hours of wrong troubleshooting.',
    explanation: [
      'RAM (random access memory) is your computer\'s short-term working memory. When you open an app or a file, it is copied from the drive into RAM so the CPU (Lesson 1) can reach it quickly. RAM is volatile, which means its contents disappear when the computer powers off or restarts. More RAM lets you keep more apps and bigger files open at once without the system slowing to a crawl. Important detail: your operating system and other apps also use RAM, so the RAM installed in the laptop is not the same as the RAM free for your AI tool.',
      'Storage (the drive, usually an SSD — solid-state drive — in modern laptops) is where data is kept persistently: documents, photos, installed programs, and downloaded model files. Storage survives power-off. It is much larger than RAM but much slower to read from and write to.',
      'The step-by-step relationship: when you start a program, the computer loads it from storage into RAM; the CPU then runs it from RAM. When you save a file, it is written back to storage so it is still there tomorrow.',
      'A rule-of-thumb comparison: RAM\'s job is working space for what is open now, while the storage drive\'s job is keeping data long-term. RAM does not survive power off — it is volatile — while storage is persistent and does survive. RAM is fast, while storage is much slower. RAM is usually smaller, while storage is much larger.',
    ],
    analogy:
      'Back in the restaurant kitchen (Lesson 1): RAM is the counter space where the chef works right now — limited, fast to reach, and wiped clean at closing time. Storage is the pantry — huge, keeps everything for months, but you must walk over and carry ingredients to the counter before cooking. "Not enough RAM" means the counter is too crowded to work. "Not enough storage" means the pantry has no shelf left for a new delivery. Same kitchen, completely different problems.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: You download a local AI tool. The download itself fails near the end with a "disk full" message. Later, on a different machine, the tool downloads fine but crashes with an "out of memory" error while loading the model.',
        'First machine — read the exact message: "disk full" is a storage problem. The drive has no room for the download. Fix direction: free drive space or use a machine with more free space.',
        'Second machine — read the exact message: "out of memory" during loading is a RAM problem. The model needs more working space than is currently free. Fix direction: close other apps to free RAM, or use a machine with more RAM.',
        'Notice the method: the error wording plus your RAM-vs-storage model tells you which resource failed — before you change anything.',
        'Conclusion: same tool, two different bottlenecks, two different fixes. Confusing them (deleting files to fix a RAM error) wastes time.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes — check both resources',
      steps: [
        'Storage: Open File Explorer → This PC. Look at your drive (usually C:) and note the free space shown under it.',
        'RAM: Press Ctrl + Shift + Esc → Performance tab → Memory. Note the total installed RAM and how much is currently in use.',
        'Compare: with only your usual apps open, how much RAM is already taken? That gap between installed and available is why "my laptop has 16 GB" does not mean 16 GB is free for a model.',
        'Nothing to submit — the skill is being able to find both numbers in under a minute.',
      ],
    },
    mistakes: [
      'Using "memory" to mean both. In support forums "memory" can mean RAM or storage. Always ask: working space or keeping space?',
      'Deleting files to fix a RAM error. Freeing drive space does not add working memory; closing apps or using a smaller tool does.',
      'Assuming installed RAM equals available RAM. The OS and background apps consume some before you open anything.',
      'Expecting RAM contents to survive a restart. RAM is volatile; anything not saved to storage is gone after power-off.',
    ],
    quickCheck: [
      {
        id: 'm1-l2-q1',
        prompt: 'A local AI tool crashes while loading a model and reports "out of memory." What is the most likely problem?',
        options: [
          'The drive has no free space left.',
          'There is not enough free RAM to hold the model while it runs.',
          'The CPU is the wrong brand.',
          'The file was saved to the wrong folder.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A full drive causes download/save errors, not "out of memory" while loading. Loading into working space is a RAM event. Review this lesson\'s Worked example.',
          'Correct. Model loading needs working memory; if free RAM is too small, loading fails with exactly this kind of error.',
          'Wrong. CPU brand is not what "out of memory" reports. The message names the resource: memory, i.e., RAM.',
          'Wrong. Folder location does not cause memory errors; a file in any folder still loads into the same RAM.',
        ],
        reviewLessonId: 'm1-l2',
      },
      {
        id: 'm1-l2-q2',
        prompt: 'Which statement about RAM is true?',
        options: [
          'RAM keeps its contents safely after the computer powers off.',
          'All installed RAM is always free for your AI tool.',
          'RAM and storage are two names for the same component.',
          'RAM is short-term working memory; apps and files are loaded into it from slower storage for fast access.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. That is storage. RAM is volatile: its contents vanish at power-off or restart.',
          'Wrong. The operating system and other apps use RAM too, so installed ≠ available.',
          'Wrong. They are physically different components with different jobs: working space vs keeping data.',
          'Correct. This is the core RAM/storage relationship supported by Microsoft\'s memory documentation.',
        ],
        reviewLessonId: 'm1-l2',
      },
      {
        id: 'm1-l2-q3',
        prompt: 'You want to check free drive space on Windows. Where do you look?',
        options: [
          'File Explorer → This PC, reading the free space shown for the drive.',
          'Task Manager → Performance → Memory.',
          'Settings → About phone.',
          'The model\'s download page.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. This is the standard Windows way to see drive capacity and free space.',
          'Wrong. That shows RAM usage, not drive space. Two different tools for two different resources.',
          'Wrong. That is a phone screen, and it shows device information rather than the Windows drive view asked for here.',
          'Wrong. A download page may state a file size, but it cannot know how much free space your drive currently has.',
        ],
        reviewLessonId: 'm1-l2',
      },
    ],
    keyTerms: [
      {
        term: 'RAM (random access memory)',
        definition: 'The computer\'s fast, short-term working memory; holds what is open right now.',
      },
      {
        term: 'Volatile',
        definition: 'Losing its contents when power is turned off. RAM is volatile.',
      },
      {
        term: 'Storage / drive',
        definition: 'The persistent component (usually an SSD) that keeps files and programs long-term.',
      },
      {
        term: 'Persistent',
        definition: 'Surviving power-off; still there after a restart.',
      },
      {
        term: 'SSD (solid-state drive)',
        definition: 'The common modern type of storage drive; faster and more shock-resistant than older spinning-disk drives.',
      },
      {
        term: 'Installed vs available RAM',
        definition: 'Total RAM physically in the machine vs the portion actually free after the OS and apps take their share.',
      },
      {
        term: 'Loading',
        definition: 'Copying a program or file from storage into RAM so the CPU can work with it.',
      },
    ],
    recallCards: [
      {
        id: 'M1L2-RC1',
        front: 'What is the one-sentence difference between RAM and storage?',
        back: 'RAM is fast short-term working space for what is open now; storage is slower long-term keeping space for files and programs.',
      },
      {
        id: 'M1L2-RC2',
        front: 'What does "volatile" mean, and which component is volatile?',
        back: 'Contents disappear at power-off or restart; RAM is volatile, storage is persistent.',
      },
      {
        id: 'M1L2-RC3',
        front: 'A tool fails with "out of memory" while loading a model — RAM problem or storage problem?',
        back: 'RAM problem: not enough free working memory.',
      },
      {
        id: 'M1L2-RC4',
        front: 'Why is installed RAM not the same as free RAM?',
        back: 'The operating system and other running apps consume part of it before your tool starts.',
      },
      {
        id: 'M1L2-RC5',
        front: 'Where on Windows do you check (a) free drive space and (b) RAM usage?',
        back: '(a) File Explorer → This PC; (b) Task Manager → Performance → Memory.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Support, "All about computer memory" — supports RAM as short-term working memory, loading from slower drives, volatility, and the benefit of more RAM (this lesson deliberately does not reuse the page\'s specific GB recommendations; they date quickly)',
        url: 'https://support.microsoft.com/en-us/windows/experience/compatibility/all-about-computer-memory',
      },
      {
        title: 'Microsoft Support, "Free up drive space in Windows" — supports checking drive free space via File Explorer → This PC',
        url: 'https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32',
      },
      {
        title: 'Intel, "What Is RAM Vs. Processor?" — supports the CPU/RAM working-data relationship',
        url: 'https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Typical RAM and storage sizes change every year, so this course deliberately gives no "you need X GB" numbers. The stable skill is telling the two apart and checking both.',
    ],
    verifyItems: [
      'Confirm File Explorer → This PC still shows drive free space in current Windows. (UI path can change.)',
      'Confirm Task Manager → Performance → Memory still shows installed/in-use RAM. (UI path can change.)',
      'Note: the Microsoft memory page\'s specific GB recommendations were deliberately NOT used; confirm the lesson still avoids them.',
    ],
  },
  {
    id: 'm1-l3',
    number: 3,
    title: 'GPU and Why AI Uses It',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps you explain why AI workloads often need different hardware from ordinary office applications.',
    goal: 'By the end of this lesson you can explain what a GPU is, how its parallel design differs from the CPU, and why AI math runs well on it.',
    why: 'When someone asks "why does this AI tool need a GPU when Word runs fine without one?", an evaluator needs a clear, honest answer. This lesson gives you that answer in plain language, without performance hype.',
    explanation: [
      'A GPU (graphics processing unit) is a processor originally designed to draw graphics: every pixel on a screen needs similar small calculations, millions of times over, all at once. To do that, GPUs were built with a very large number of small, simple processing units that work in parallel — many calculations at the same time.',
      'Contrast with the CPU (Lesson 1): the CPU has a few powerful cores optimized for low-latency serial work — varied tasks where each step depends on the last and must finish fast. The GPU is optimized for high-throughput parallel work — the same kind of simple operation repeated across huge amounts of data.',
      'Why AI cares: the core math inside modern AI models is enormous numbers of simple multiply-and-add operations applied across big tables of numbers. Those operations are mostly independent of each other — exactly the shape of work a GPU was built for. Using GPUs for non-graphics math like this is called general-purpose GPU computing, and it is the main reason AI workloads often run much better on GPU-equipped machines than on CPU-only office machines.',
      'Two more vocabulary items you will see in the wild:',
      'Integrated GPU: a modest GPU built into the same chip as the CPU; shares the main RAM. Fine for displays and light work.',
      'Discrete/dedicated GPU: a separate, more capable GPU with its own fast memory called VRAM (video RAM). VRAM matters for AI because a model (or part of it) must fit in memory the GPU can reach — Lesson 4 returns to this.',
    ],
    analogy:
      'Lesson 1\'s chef is the CPU: one brilliant cook handling any dish step by step. A GPU is a banquet assembly line of a thousand trainees: each trainee can only do one simple motion — scoop, plate, garnish — but a thousand of them doing that motion at the same time plates a banquet astonishingly fast. You would never ask the trainees to invent a new recipe (that needs the chef), and you would never ask one chef to personally plate a thousand dishes (that needs the line). AI math is plating a banquet.',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: A teammate says: "Our evaluation laptop runs the browser and spreadsheets perfectly. Why does this local vision model crawl on it?"',
        'Classify the office work: browsing and spreadsheets are varied, step-by-step, latency-sensitive tasks — a good fit for the CPU.',
        'Classify the model\'s work: huge batches of similar multiply-add operations across pixel data — a parallel-shaped workload.',
        'Match work to hardware: the laptop has only an integrated GPU sharing main RAM, so the parallel math falls back onto the few CPU cores. It works, but slowly.',
        'Explain honestly: "The laptop isn\'t broken and the model isn\'t broken. The workload is parallel and this machine\'s parallel hardware is minimal." Next step would be the Lesson 4 checks (does the model fit in memory, is GPU offload available) before recommending anything.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'Press Ctrl + Shift + Esc → Performance tab.',
        'Below CPU and Memory, look for one or more GPU entries (e.g., "GPU 0"). Click one.',
        'Note its name and the dedicated GPU memory vs shared GPU memory figures — you will use exactly these in Lesson 5\'s diagnosis.',
        'Open a video or scroll a visually heavy page and watch the GPU graph move. Office work barely touches it; that is the point of this lesson.',
        'On your Samsung phone: your phone\'s chip also contains an integrated GPU; no action needed beyond knowing the word.',
      ],
    },
    mistakes: [
      '"A GPU is just a faster CPU." No — it is a different shape of processor: many simple parallel units, not a few powerful serial cores. Some work barely benefits at all.',
      'Assuming every computer has a useful GPU for AI. Many office laptops have only an integrated GPU sharing main RAM.',
      'Quoting speed multipliers. "GPUs are N times faster" claims depend on the exact chip, model, and software; repeat the reason (parallel math), not a number.',
      'Ignoring VRAM. A capable GPU still cannot hold a model bigger than the memory it can reach; memory fit is Lesson 4\'s topic.',
    ],
    quickCheck: [
      {
        id: 'm1-l3-q1',
        prompt: 'Why does the core math of modern AI models fit GPUs well?',
        options: [
          'Because GPUs have a few very powerful cores for step-by-step logic.',
          'Because GPUs have more storage than CPUs.',
          'Because the math is huge numbers of similar, mostly independent multiply-add operations that can run in parallel.',
          'Because GPUs replace the need for RAM entirely.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. That is the CPU\'s design. AI math does not fit it because it needs many operations at once, not a few fast sequential ones.',
          'Wrong. The CPU/GPU difference is about processing design, not storage. Storage is a separate component (Lesson 2).',
          'Correct. Parallel-shaped work is exactly what the GPU\'s many small processing units were built for.',
          'Wrong. Models still must fit in memory the processor can reach — VRAM or shared RAM. GPUs change how math runs, not whether memory is needed.',
        ],
        reviewLessonId: 'm1-l3',
      },
      {
        id: 'm1-l3-q2',
        prompt: 'Which workload is the best match for a CPU rather than a GPU?',
        options: [
          'Applying one simple filter to ten million pixels at once.',
          'Training math across giant tables of numbers.',
          'A varied sequence of office tasks where each step depends on the previous one and must respond quickly.',
          'Processing a whole video frame\'s pixels simultaneously.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Same small operation, massive data, fully parallel — a classic GPU-shaped job.',
          'Wrong. Also parallel-shaped; this is why GPUs are used for AI.',
          'Correct. Varied, serial, latency-sensitive work is the CPU\'s specialty.',
          'Wrong. That is the GPU\'s original graphics job, still GPU-shaped today.',
        ],
        reviewLessonId: 'm1-l3',
      },
      {
        id: 'm1-l3-q3',
        prompt: 'What is VRAM?',
        options: [
          'The GPU\'s own dedicated fast memory, which a model (or part of it) must fit into for the GPU to work on it.',
          'A slower backup copy of the drive.',
          'The part of RAM reserved for the operating system.',
          'A type of CPU core.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. A discrete GPU has its own VRAM; memory fit is central to Lesson 4.',
          'Wrong. VRAM is fast memory attached to the GPU, not a disk cache.',
          'Wrong. The OS uses ordinary RAM; VRAM belongs to the GPU.',
          'Wrong. VRAM is memory, not a processing core; "core" and "memory" are different hardware roles.',
        ],
        reviewLessonId: 'm1-l3',
      },
    ],
    keyTerms: [
      {
        term: 'GPU (graphics processing unit)',
        definition: 'A processor with many small processing units designed for high-throughput parallel work; originally built for graphics.',
      },
      {
        term: 'Parallel work',
        definition: 'Many similar calculations carried out at the same time.',
      },
      {
        term: 'Throughput',
        definition: 'How much total work finishes per unit of time; GPUs optimize for this over single-task speed.',
      },
      {
        term: 'Latency',
        definition: 'How quickly a single task responds; CPUs optimize for this.',
      },
      {
        term: 'General-purpose GPU computing',
        definition: 'Using a GPU for non-graphics math, such as AI workloads.',
      },
      {
        term: 'Integrated GPU',
        definition: 'A modest GPU built into the CPU chip, sharing main RAM.',
      },
      {
        term: 'Discrete/dedicated GPU',
        definition: 'A separate GPU with its own fast memory.',
      },
      {
        term: 'VRAM (video RAM)',
        definition: 'The dedicated fast memory attached to a GPU.',
      },
    ],
    recallCards: [
      {
        id: 'M1L3-RC1',
        front: 'How does a GPU\'s design differ from a CPU\'s?',
        back: 'CPU = a few powerful cores for varied serial work; GPU = many small units for parallel high-throughput work.',
      },
      {
        id: 'M1L3-RC2',
        front: 'Why does AI math fit GPUs well?',
        back: 'It is vast numbers of similar, mostly independent multiply-add operations that can run in parallel.',
      },
      {
        id: 'M1L3-RC3',
        front: 'What is general-purpose GPU computing?',
        back: 'Using a GPU for non-graphics math, such as AI workloads.',
      },
      {
        id: 'M1L3-RC4',
        front: 'What is VRAM and why does it matter for AI?',
        back: 'The GPU\'s dedicated fast memory; a model (or part of it) must fit in memory the GPU can reach.',
      },
      {
        id: 'M1L3-RC5',
        front: 'Why might an office laptop that feels fast still run a local AI model poorly?',
        back: 'It may have only an integrated GPU sharing RAM, so the parallel AI math falls back on a few CPU cores.',
      },
    ],
    sources: [
      {
        title:
          'NVIDIA Blog, "What\'s the Difference Between a CPU and a GPU?" — supports CPU low-latency serial vs GPU high-throughput parallel design, graphics origin, and general-purpose GPU computing for AI (vendor blog; concepts cross-checked against the Intel comparison below; this lesson deliberately avoids all performance multipliers)',
        url: 'https://blogs.nvidia.com/blog/whats-the-difference-between-a-cpu-and-a-gpu/',
      },
      {
        title: 'Intel, "CPU vs. GPU: What\'s the Difference?" — vendor-neutral support for the CPU/GPU division of labor',
        url: 'https://www.intel.com/content/www/us/en/products/docs/processors/cpu-vs-gpu.html',
      },
      {
        title: 'Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports the dedicated vs shared GPU memory figures used in Try it',
        url: 'https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: GPU product names, VRAM sizes, and which AI tools support which GPUs change constantly and are out of scope. The stable facts are: CPU = few fast cores for serial work; GPU = many small units for parallel work; AI\'s core math is parallel-shaped.',
      'Freshness note (for the Microsoft DirectX Dev Blog source): Windows UI details can change; check current Windows documentation.',
    ],
    verifyItems: [
      'Confirm the NVIDIA blog URL is still live and supports CPU-serial vs GPU-parallel framing. (Blog URLs occasionally move.)',
      'Confirm the lesson contains no performance multipliers (it should not; check anyway after any edit).',
      'Confirm Task Manager GPU tab wording ("dedicated GPU memory" / "shared GPU memory") is current in Windows.',
    ],
  },
  {
    id: 'm1-l4',
    number: 4,
    title: 'Running Locally: Models, Memory, and Laptop Limits',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This enables you to assess whether a laptop meets a model\'s basic requirements before testing it.',
    goal: 'By the end of this lesson you can run a simple pre-flight check — file size, format, memory fit, and offload options — to judge whether a laptop can reasonably attempt to run a local model.',
    why: 'Before an evaluator spends an hour installing a local model, a five-minute requirements check can predict likely failure. This is the practical skill behind Lesson 5\'s case study and the Stage 4 capstone.',
    explanation: [
      'Running a model locally means the AI model executes on your own computer\'s hardware instead of on a company\'s server. After the model file is downloaded, no internet is needed for the run itself. Open-source tools such as llama.cpp make this possible on ordinary hardware, including CPU-only machines and machines where a GPU does some of the work.',
      'A model file\'s format matters. One common format is GGUF, a binary format designed for quick loading and saving and for efficient inference (inference = actually using a trained model to produce answers, as opposed to training it).',
      'The central constraint is memory fit, in three parts:',
      'First, storage fit: the model file must fit on your drive — check free space (Lesson 2).',
      'Second, working-memory fit: to run, the model must be loaded into RAM, or into VRAM if a GPU is used. A larger model than free memory will fail or crawl.',
      'Third, the file size is not the whole story. The loaded model plus its working data during inference can need more memory than the file size alone suggests. Treat the file size as a floor, not a guarantee.',
      'Two techniques soften the memory wall:',
      'Quantization: storing the model\'s numbers in a more compact form. This reduces memory use and speeds up inference, usually with some quality trade-off. Quantized variants of the same model come in different sizes.',
      'Partial GPU offload: tools like llama.cpp can place some model layers on the GPU (using VRAM) and the rest in ordinary RAM on the CPU. This helps when the model is bigger than VRAM but the combined memory can hold it.',
      'And remember Lesson 2\'s rule: installed RAM ≠ available RAM. The OS and your open apps take their share first.',
      'The four pre-flight checks before attempting a local model, in order:',
      'Check one — format support: does your tool support the model\'s file format (for example, GGUF)?',
      'Check two — storage fit: does the model file fit in your free drive space?',
      'Check three — available-memory fit (RAM/VRAM): does the model plus its inference working space fit in the memory actually available?',
      'Check four — whether quantization/offload options are needed: do you need a quantized variant or partial GPU offload to make the fit work?',
    ],
    analogy:
      'Think of staging a play in a small theater. The drive is the warehouse where the set is stored — it must be big enough to hold the set (storage fit). The stage is RAM/VRAM — the set must physically fit on stage to perform (working-memory fit), and the advertised crate size understates the fully assembled set (file size ≠ total need). Quantization is a cleverly flat-packed redesign of the same set that fits a smaller stage, with minor compromises in appearance. Partial offload is letting part of the set extend onto a side platform (the GPU) when the main stage alone is too small.',
    workedExample: {
      title: 'Numbers are a simulated scenario, not product data',
      steps: [
        'Situation: Laptop: 16 GB RAM installed, integrated GPU only, 40 GB free drive space. A model\'s page lists: GGUF format, file size 9 GB, plus a smaller quantized variant at 5 GB.',
        'Storage check: 9 GB file vs 40 GB free → fits. ✔',
        'Memory check — first pass: Task Manager shows about 5 GB of the 16 GB RAM already in use by the OS and apps → roughly 11 GB free.',
        'Memory check — honest pass: the 9 GB file needs at least ~9 GB of working memory plus inference working space on top of that. 9 + overhead vs ~11 free → technically possible but tight; expect slowness or failure if anything else is open.',
        'Apply techniques: the 5 GB quantized variant leaves real headroom in 11 GB free → the sensible first attempt. With only an integrated GPU (shared memory), there is no separate VRAM pool to offload into.',
        'Verdict: The quantized variant is a reasonable attempt on this laptop; the full-size variant is marginal. You made this call in five minutes, from evidence, before downloading anything.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action plus clearly labeled simulation, about 4 minutes',
      steps: [
        'Part A (your laptop): From Lessons 2–3 you already know how to find free drive space, installed/available RAM, and GPU memory. Write down your laptop\'s three numbers: free storage, currently available RAM, dedicated GPU memory (may be 0 or small on integrated graphics).',
        'Part B (simulation — labeled practice, not a real download): A practice model card says: "GGUF; file size 7 GB; quantized variant 4 GB." Using your three numbers from Part A, answer on paper:',
        'Does the 7 GB file fit your free storage?',
        'Is your available RAM comfortably above 7 GB, or only the 4 GB variant sensible?',
        'Do you have any dedicated GPU memory for offload?',
        'If you cannot answer confidently, redo Lessons 2–3 Try it steps — finding the numbers is the skill.',
      ],
    },
    mistakes: [
      'Treating file size as the total memory requirement. Loading plus inference working space needs more than the file size.',
      'Comparing against installed RAM instead of available RAM. Always check what is actually free.',
      'Assuming a GPU automatically helps. An integrated GPU shares main RAM; there may be no separate VRAM pool.',
      'Ignoring format. A model offered only in a format your tool does not support will not run regardless of hardware.',
      'Skipping the check because "the laptop is new." Newness is not a spec; run the four checks.',
    ],
    quickCheck: [
      {
        id: 'm1-l4-q1',
        prompt: 'A model file is 8 GB. Your laptop shows 10 GB of available RAM. Which statement is most accurate?',
        options: [
          'It will definitely run well, because 10 > 8.',
          'It is a marginal case: the file alone needs most of the free memory, and inference needs additional working space on top.',
          'It cannot run because the file is bigger than installed RAM.',
          'Memory is irrelevant once the file fits on the drive.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. File size is only the floor: loading plus inference working space needs more than 8 GB, so this is marginal, not guaranteed. Review this lesson\'s Plain explanation, point 3.',
          'Correct. Exactly the "tight fit" situation from the Worked example; a quantized smaller variant would be the sensible first attempt.',
          'Wrong. The comparison that matters is available memory vs need, and available (10 GB) exceeds the file (8 GB) — it is tight, not impossible.',
          'Wrong. Storage fit and memory fit are separate checks (Lesson 2); fitting on the drive says nothing about running.',
        ],
        reviewLessonId: 'm1-l4',
      },
      {
        id: 'm1-l4-q2',
        prompt: 'What does quantization do?',
        options: [
          'Permanently upgrades the GPU.',
          'Compresses the model into a ZIP archive for download only.',
          'Moves the entire model to cloud servers.',
          'Stores the model\'s numbers more compactly, reducing memory use and speeding inference, usually with some quality trade-off.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Quantization changes the model file, not the hardware.',
          'Wrong. The compact number representation is used while running, not just for transport.',
          'Wrong. Quantization is a local technique; the model still runs on your hardware.',
          'Correct. This is the definition supported by the llama.cpp documentation.',
        ],
        reviewLessonId: 'm1-l4',
      },
      {
        id: 'm1-l4-q3',
        prompt: 'What is partial GPU offload useful for?',
        options: [
          'When the model is bigger than VRAM but combined VRAM + RAM can hold it — some layers run on the GPU, the rest on the CPU.',
          'When the drive is full.',
          'When the model file format is unsupported.',
          'When you want to avoid downloading the model.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. This is the standard use described in the llama.cpp README.',
          'Wrong. Offload concerns working memory (VRAM/RAM), not storage space.',
          'Wrong. Offload cannot fix a format problem; the tool must support the format first.',
          'Wrong. Local inference always requires the model file on the machine.',
        ],
        reviewLessonId: 'm1-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Running locally',
        definition: 'Executing an AI model on your own computer\'s hardware rather than on a remote server.',
      },
      {
        term: 'Inference',
        definition: 'Using a trained model to produce outputs, as opposed to training it.',
      },
      {
        term: 'GGUF',
        definition: 'A binary model file format designed for quick loading/saving and efficient local inference.',
      },
      {
        term: 'Quantization',
        definition: 'Storing a model\'s numbers in a more compact form to reduce memory use and speed up inference, usually with a quality trade-off.',
      },
      {
        term: 'Memory fit',
        definition: 'Whether a model plus its inference working space fits in the memory available (RAM and/or VRAM).',
      },
      {
        term: 'Partial GPU offload',
        definition: 'Splitting a model\'s layers between the GPU (VRAM) and CPU (RAM) when the model exceeds VRAM alone.',
      },
      {
        term: 'llama.cpp',
        definition: 'An open-source tool for running language models locally on varied hardware.',
      },
    ],
    recallCards: [
      {
        id: 'M1L4-RC1',
        front: 'What does "running a model locally" mean?',
        back: 'The model executes on your own computer\'s hardware; after download, no internet is needed for the run.',
      },
      {
        id: 'M1L4-RC2',
        front: 'Why is a model\'s file size not its full memory requirement?',
        back: 'Loading plus inference working space needs more memory than the file size alone; file size is a floor, not a guarantee.',
      },
      {
        id: 'M1L4-RC3',
        front: 'What does quantization do?',
        back: 'Stores model numbers more compactly, reducing memory use and speeding inference, usually with a quality trade-off.',
      },
      {
        id: 'M1L4-RC4',
        front: 'What is partial GPU offload and when is it useful?',
        back: 'Splitting model layers between GPU (VRAM) and CPU (RAM); useful when the model exceeds VRAM but combined memory can hold it.',
      },
      {
        id: 'M1L4-RC5',
        front: 'Name the four pre-flight checks before attempting a local model.',
        back: 'Format support, storage fit, available-memory fit (RAM/VRAM), and whether quantization/offload options are needed.',
      },
    ],
    sources: [
      {
        title:
          'Official llama.cpp repository README — supports local inference on varied hardware, quantization for reduced memory/faster inference, and partial GPU offload for models larger than VRAM',
        url: 'https://github.com/ggml-org/llama.cpp',
      },
      {
        title: 'Hugging Face Docs, "GGUF on the Hub" — supports GGUF as a binary format for quick loading/saving and inference',
        url: 'https://huggingface.co/docs/hub/gguf',
      },
      {
        title: 'Microsoft Support, "All about computer memory" — supports installed vs available RAM (the OS and other apps consume RAM)',
        url: 'https://support.microsoft.com/en-us/windows/experience/compatibility/all-about-computer-memory',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Local inference tools, supported formats, and hardware support evolve quickly. Before relying on a specific feature, check the tool\'s current official README or docs.',
      'Freshness note (for the llama.cpp README source): features evolve; check the repository\'s current README before relying on a specific feature.',
    ],
    verifyItems: [
      'Confirm the llama.cpp README still describes local inference on varied hardware, quantization, and partial GPU offload. (Fast-moving project; check current README.)',
      "Confirm the Hugging Face GGUF documentation remains reachable and still supports the lesson's description of GGUF.",
      'Confirm the worked-example numbers are still clearly labeled as simulated and are not mistaken for product data.',
    ],
  },
  {
    id: 'm1-l5',
    number: 5,
    title: 'Case Study: Why a Model Will Not Run on This Laptop',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises diagnosing hardware-related failure from evidence instead of blaming the model or the prompt.',
    goal: 'By the end of this lesson you can follow an evidence-based diagnostic routine — read the error, check memory evidence, check GPU evidence, conclude — and write a short factual hardware diagnosis.',
    why: 'When a local AI tool fails, beginners often blame the model ("it is broken") or themselves ("my prompt was bad"). Evaluators who instead gather hardware evidence produce reports people can act on — and avoid hours of wrong fixes.',
    explanation: [
      'Note: All names, numbers, logs, and laptop specs in this lesson are a clearly labeled simulation created for practice. They are not real products, benchmarks, or measurements.',
      'Diagnosis means identifying the cause of a failure from evidence rather than guessing. For local AI tools, three evidence sources cover most hardware failures:',
      'First, the error message itself. "Out of memory," "failed to allocate," "not enough space" — the wording names a resource (Lesson 2). Read it fully before touching anything.',
      'Second, the tool\'s log. Local inference tools such as llama.cpp print startup logs that report, among other things, how many model layers were assigned to the GPU and how much memory is in use. If the log says zero layers went to the GPU on a machine where you expected GPU use, that is a finding, not a feeling. (Log wording and option names change between versions — check the tool\'s current docs.)',
      'Third, Windows Task Manager. The Performance tab shows live RAM usage and, per GPU, dedicated GPU memory (its private VRAM) and shared GPU memory (ordinary RAM the GPU may borrow). The Processes/Details views can show GPU usage per app. If your tool is running but the GPU graph is flat while RAM is nearly full, the work is not on the GPU.',
      'The diagnostic routine (memorize this order):',
      'Step one — read the exact error or symptom.',
      'Step two — check memory evidence: installed vs available RAM; dedicated vs shared GPU memory; free drive space.',
      'Step three — check compute evidence: does the log report GPU use? Does Task Manager show GPU activity and VRAM consumption while the tool runs?',
      'Step four — match evidence to one resource: storage, RAM, VRAM, or (rarely) the model/format itself.',
      'Step five — report the finding with the evidence, and only then suggest a fix direction (smaller/quantized variant, offload settings, more capable machine).',
    ],
    analogy:
      'A good mechanic does not say "cars just hate you." They read the dashboard warning light, check the fuel gauge, and listen to the engine before concluding "empty fuel tank." The error message is the warning light, the log is the mechanic\'s diagnostic readout, and Task Manager is the gauges. Guess first and you might refill the oil when the tank is empty — the automotive version of deleting files to fix a RAM error (Lesson 2).',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "Test laptop \'Eval-2\': 16 GB RAM installed, discrete GPU with 6 GB dedicated VRAM, 60 GB free drive space. Task: run the 12 GB GGUF practice model locally for evaluation. Result: fails after a minute with \'failed to allocate memory.\' Colleague says the model is corrupt and wants to re-download."',
        'Read: "failed to allocate memory" — a memory resource error, not a corruption error. Re-downloading would not change memory.',
        'Memory evidence: Task Manager shows ~5 GB RAM already used by OS/apps → ~11 GB free. Drive: 60 GB free → storage is fine; the 12 GB file downloaded successfully, which also argues against corruption.',
        'Compute evidence: The tool\'s startup log (simulated) reports 0 layers offloaded to GPU and Task Manager shows the GPU graph flat with dedicated GPU memory near zero while RAM climbs to the ceiling until the failure.',
        'Match: The model needs more than 12 GB of working memory to load and run (file size is the floor — Lesson 4). Neither the ~11 GB free RAM nor the 6 GB VRAM alone can hold it, and no offload was configured.',
        'Report: "Failure cause: insufficient working memory for a 12 GB model (≈11 GB RAM free, 6 GB VRAM unused). Evidence: allocation error text; log showing zero GPU layers; Task Manager showing RAM exhaustion and idle GPU. Fix direction: try a smaller quantized variant, or enable partial GPU offload so layers split between VRAM and RAM, then retest. The model file is not the problem."',
        'Notice what did not appear: blame on the model, the prompt, or guesswork.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Open Task Manager (Ctrl + Shift + Esc) → Performance → Memory: note total and in-use RAM.',
        'Select a GPU entry: note dedicated vs shared GPU memory.',
        'Open the Processes tab and confirm you can see per-app resource columns.',
        'Say out loud (or write) the first three steps of the diagnostic routine: read the error → check memory evidence → check compute evidence.',
        'Optional simulation: re-read the Worked example ticket, hide the analysis, and produce your own five-step diagnosis before comparing.',
      ],
    },
    mistakes: [
      'Blaming the model or the prompt first. Hardware failure evidence (allocation errors, memory ceilings) has a specific signature; check it before suspecting content.',
      'Stopping at the error message. The message names the resource class; the log and Task Manager tell you which memory and whether the GPU was used.',
      'Ignoring the log\'s offload information. "0 layers on GPU" on a machine with a GPU is a major clue, not noise.',
      'Recommending fixes before stating the finding. A report that jumps to "buy a new laptop" without evidence is not a diagnosis.',
      'Treating flat GPU graphs as proof the GPU is broken. It usually means work was never sent to the GPU — a configuration or fit issue.',
    ],
    quickCheck: [
      {
        id: 'm1-l5-q1',
        prompt: 'A local tool fails with "failed to allocate memory." What is the best first diagnostic step?',
        options: [
          'Re-download the model, since the file is probably corrupt.',
          'Read the full error, then check memory evidence (available RAM, VRAM) in Task Manager.',
          'Rewrite the prompt in simpler words.',
          'Free up drive space by deleting files.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. An allocation error names a memory resource problem, not file corruption. Review Lesson 5 (this lesson) — and refresh Lesson 4 — Running Locally on memory fit.',
          'Correct. This is steps 1–2 of the diagnostic routine: the error names the resource class, Task Manager confirms which memory is exhausted.',
          'Wrong. Prompts do not cause memory allocation failures; hardware resources do. Review Lesson 5 (this lesson).',
          'Wrong. Allocation errors during a run concern RAM/VRAM, not storage. Review Lesson 2 — RAM vs Storage for the difference.',
        ],
        reviewLessonId: 'm1-l5',
        reviewLessonIdsByOption: [['m1-l5', 'm1-l4'], [], ['m1-l5'], ['m1-l2']],
      },
      {
        id: 'm1-l5-q2',
        prompt: 'The tool\'s log reports zero model layers on the GPU, and Task Manager shows the GPU idle while RAM is maxed out. What does this evidence indicate?',
        options: [
          'The GPU is physically broken.',
          'The drive is too slow.',
          'The model is running entirely on the CPU/RAM and no GPU offload happened.',
          'The model is working as fast as the hardware allows.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Idle GPU plus RAM exhaustion means work never reached the GPU — a configuration/fit finding, not hardware damage. Review Lesson 5 (this lesson).',
          'Wrong. The evidence shown concerns memory and compute placement, not storage speed. Review Lesson 2 — RAM vs Storage.',
          'Correct. Both evidence sources agree: zero offloaded layers in the log, flat GPU graph, exhausted RAM.',
          'Wrong. RAM exhaustion is a failure state, and an unused GPU is an untried fix direction (offload). Review Lesson 4 — Running Locally on partial offload.',
        ],
        reviewLessonId: 'm1-l5',
        reviewLessonIdsByOption: [['m1-l5'], ['m1-l2'], [], ['m1-l4']],
      },
      {
        id: 'm1-l5-q3',
        prompt: 'Which of these is a properly written diagnostic conclusion?',
        options: [
          '"The model is bad; use a different one."',
          '"The laptop is old and should be replaced."',
          '"The prompt confused the model into crashing."',
          '"Failure cause: model exceeds available working memory (≈11 GB RAM free vs 12 GB+ requirement; 6 GB VRAM unused). Evidence: allocation error, log showing zero GPU layers, Task Manager memory ceiling. Fix direction: quantized variant or partial offload."',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Blame without evidence. Nothing here identifies a memory resource, an error message, or a measurement. Review Lesson 5 (this lesson).',
          'Wrong. "Old" is not evidence; the same failure can occur on a new machine with insufficient free memory. Review Lesson 4 — Running Locally on installed vs available memory.',
          'Wrong. Prompt content does not allocate memory; hardware limits do. Review Lesson 5 (this lesson).',
          'Correct. Finding + resource + evidence + fix direction, in that order.',
        ],
        reviewLessonId: 'm1-l5',
        reviewLessonIdsByOption: [['m1-l5'], ['m1-l4'], ['m1-l5'], []],
      },
    ],
    keyTerms: [
      {
        term: 'Diagnosis',
        definition: 'Identifying the cause of a failure from evidence rather than guessing.',
      },
      {
        term: 'Error message',
        definition: 'The exact failure text a tool reports; it usually names the resource that ran out.',
      },
      {
        term: 'Log',
        definition: 'The running record a tool prints (e.g., layers offloaded to GPU, memory use) that serves as diagnostic evidence.',
      },
      {
        term: 'Offload (GPU offload)',
        definition: 'Assigning some or all of a model\'s layers to the GPU\'s VRAM instead of ordinary RAM.',
      },
      {
        term: 'Dedicated GPU memory',
        definition: 'VRAM private to the GPU (Task Manager wording).',
      },
      {
        term: 'Shared GPU memory',
        definition: 'Ordinary RAM that the GPU may borrow when needed (Task Manager wording).',
      },
      {
        term: 'Evidence-based report',
        definition: 'A short statement of finding, affected resource, supporting evidence, and fix direction.',
      },
    ],
    recallCards: [
      {
        id: 'M1L5-RC1',
        front: 'What is the five-step hardware diagnostic routine?',
        back: 'Read the exact error → check memory evidence → check compute evidence → match to one resource → report finding with evidence and fix direction.',
      },
      {
        id: 'M1L5-RC2',
        front: 'A log shows "0 layers offloaded to GPU" with an idle GPU graph and maxed RAM. What is the finding?',
        back: 'The model is running entirely on CPU/RAM; no GPU offload occurred — a configuration/fit issue, not a broken GPU.',
      },
      {
        id: 'M1L5-RC3',
        front: 'Why is re-downloading the model the wrong response to "failed to allocate memory"?',
        back: 'The error names a memory resource problem; the file is not corrupt, and re-downloading changes nothing about available memory.',
      },
      {
        id: 'M1L5-RC4',
        front: 'What four elements belong in an evidence-based hardware report?',
        back: 'Finding (cause), the resource involved, the supporting evidence (error text, log, Task Manager), and a fix direction.',
      },
    ],
    sources: [
      {
        title:
          'Official llama.cpp token generation performance tips (troubleshooting guide) — supports reading logs for GPU layer offload and memory use as performance evidence',
        url: 'https://github.com/ggml-org/llama.cpp/blob/master/docs/development/token_generation_performance_tips.md',
      },
      {
        title:
          'Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports Task Manager GPU utilization, dedicated vs shared GPU memory, and per-process GPU information',
        url: 'https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/',
      },
      {
        title: 'Microsoft Support, "Free up drive space in Windows" — supports distinguishing low-storage evidence from low-memory evidence',
        url: 'https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note (for the llama.cpp troubleshooting source): flags and log formats can change; check the repository\'s current docs.',
      'Freshness note (for the Microsoft DirectX Dev Blog source): Windows UI can evolve; check current Windows documentation.',
    ],
    verifyItems: [
      'Confirm the llama.cpp troubleshooting doc still exists at this path and discusses GPU offload/memory evidence. (Repository docs are reorganized occasionally; update the deep link if moved.)',
      'Confirm Task Manager dedicated/shared GPU memory wording is current.',
      'Confirm all scenario names, specs, and log lines in the lesson remain clearly labeled as simulated.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm1-capstone',
  title: 'Capstone: Can This Computer Run This Model?',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. Your teammate hands you a laptop and a model card (full scenario below).',
    'Your assignment: complete the five tasks below to produce a hardware-readiness report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all hardware and model details below are invented for this exercise and are not real products',
    title: 'Laptop "Fieldbook-14" and model card "Practice-LM" (both simulated)',
    facts: [
      { label: 'Laptop "Fieldbook-14" (simulated) — CPU', value: 'Modern general-purpose processor, 8 cores' },
      {
        label: 'Laptop "Fieldbook-14" (simulated) — RAM',
        value: '16 GB installed; Task Manager currently shows 6 GB in use by the OS and apps (≈10 GB available)',
      },
      {
        label: 'Laptop "Fieldbook-14" (simulated) — GPU',
        value: 'Discrete GPU with 4 GB dedicated VRAM; shared GPU memory available',
      },
      { label: 'Laptop "Fieldbook-14" (simulated) — Storage', value: '90 GB free on the drive' },
      { label: 'Model card "Practice-LM" (simulated) — Format', value: 'GGUF, supported by your local inference tool' },
      { label: 'Model card "Practice-LM" (simulated) — File size', value: '8 GB' },
      { label: 'Model card "Practice-LM" (simulated) — Quantized variant available', value: '3.5 GB file' },
      { label: 'Model card "Practice-LM" (simulated) — Offload', value: 'Tool supports partial GPU offload' },
    ],
  },
  questions: [
    {
      id: 'm1-capstone-t1',
      prompt: 'Task 1 (20%) — Storage check. Does the 8 GB model file fit in the laptop\'s storage?',
      options: [
        'No — 8 GB exceeds the drive\'s capacity.',
        'Yes — 90 GB free is comfortably more than the 8 GB file.',
        'Cannot tell without knowing the CPU speed.',
        'No — GGUF files cannot be stored on laptop drives.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The drive has 90 GB free; 8 GB fits easily. You may have compared against RAM by mistake. Review Lesson 2 — RAM vs Storage for the difference between storage and memory.',
        'Correct. Storage fit passes with large headroom; record it in the report as "storage: pass."',
        'Wrong. Storage fit is a simple file-size vs free-space comparison; the CPU is irrelevant to this check. Review Lesson 4 — Running Locally for the pre-flight check list.',
        'Wrong. GGUF is an ordinary binary file format for quick loading and inference; it stores like any file. Review Lesson 4 — Running Locally on GGUF.',
      ],
      reviewLessonId: 'm1-l2',
      reviewLessonIdsByOption: [['m1-l2'], [], ['m1-l4'], ['m1-l4']],
    },
    {
      id: 'm1-capstone-t2',
      prompt: 'Task 2 (20%) — Memory fit check (full-size model). Can the full 8 GB model be expected to load and run in the ≈10 GB of available RAM?',
      options: [
        'Yes, comfortably, because 10 > 8.',
        'No, never, because the laptop has an SSD.',
        'It is marginal — the file alone would occupy most of the available RAM, leaving little for inference working space and any additional apps; likely slowness or failure.',
        'Yes — installed RAM is 16 GB, which is more than 8 GB.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. File size is the floor, not the total: loading plus inference working space needs more than 8 GB, so ≈10 GB available is marginal, not comfortable. Review Lesson 4 — Running Locally, "the file size is not the whole story."',
        'Wrong. Storage type does not decide memory fit; available RAM vs model need does. Review Lesson 2 — RAM vs Storage.',
        'Correct. This is the tight-fit case from Lesson 4\'s worked example: technically near the line, not a sensible first attempt.',
        'Wrong. Installed ≠ available: 6 GB is already used by the OS and apps, leaving ≈10 GB. Review Lesson 2 — RAM vs Storage on installed vs available RAM.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [['m1-l4'], ['m1-l2'], [], ['m1-l2']],
    },
    {
      id: 'm1-capstone-t3',
      prompt: 'Task 3 (20%) — GPU offload assessment. A colleague suggests "just put it on the 4 GB GPU." What is the accurate assessment?',
      options: [
        'Correct — any GPU can hold any model.',
        'The GPU is irrelevant to AI workloads.',
        'Offloading would free up drive space.',
        'Fully offloading is impossible (4 GB VRAM < 8 GB+ model), but partial offload can place some layers in VRAM and the rest in RAM, easing the memory pressure.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A GPU can only work on what fits in memory it can reach; 4 GB VRAM cannot hold an 8 GB+ model alone. Review Lesson 3 — GPU and Why AI Uses It on VRAM.',
        'Wrong. GPUs are central to AI math because it is parallel-shaped; the constraint here is VRAM size, not relevance. Review Lesson 3 — GPU and Why AI Uses It.',
        'Wrong. Offload concerns working memory (VRAM/RAM), not storage. Review Lesson 2 — RAM vs Storage.',
        'Correct. This is exactly the partial-offload use case: model larger than VRAM, combined memory can hold it.',
      ],
      reviewLessonId: 'm1-l3',
      reviewLessonIdsByOption: [['m1-l3'], ['m1-l3'], ['m1-l2'], []],
    },
    {
      id: 'm1-capstone-t4',
      prompt: 'Task 4 (20%) — Best first attempt. Which is the most defensible first attempt on this laptop?',
      options: [
        'The 3.5 GB quantized variant, with partial GPU offload (some layers in the 4 GB VRAM, rest in RAM).',
        'The full 8 GB model fully on the GPU.',
        'The full 8 GB model entirely in RAM.',
        'Give up — no configuration can work on this laptop.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. 3.5 GB fits well within ≈10 GB available RAM with room for inference overhead, and offload can accelerate part of the work. Quantization trades some quality for memory and speed — an acceptable, reportable trade-off.',
        'Wrong. The GPU\'s 4 GB VRAM cannot hold it; see Task 3. Review Lesson 3 — GPU and Why AI Uses It on VRAM.',
        'Wrong. That is the marginal case from Task 2 — possible in theory, likely slow or failing in practice; not the most defensible first attempt. Review Lesson 4 — Running Locally on memory fit.',
        'Wrong. The evidence does not support surrender: a quantized variant plus partial offload leaves real headroom. Review Lesson 5 — Case Study on evidence-based conclusions.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [[], ['m1-l3'], ['m1-l4'], ['m1-l5']],
    },
    {
      id: 'm1-capstone-t5',
      prompt: 'Task 5 (20%) — Write the readiness report. Which report sentence is correctly evidence-based?',
      options: [
        '"The laptop is bad for AI and should be replaced."',
        '"The model is corrupt; re-download it."',
        '"Readiness: storage pass (90 GB free vs 8 GB file); full model marginal in ≈10 GB available RAM; 4 GB VRAM too small for full offload. Recommended first attempt: 3.5 GB quantized variant with partial GPU offload; verify with a test run and Task Manager observation."',
        '"It will run perfectly — 8 cores is plenty."',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. A verdict with no resource, no numbers, and no evidence is an opinion, not a diagnosis. Review Lesson 5 — Case Study on evidence-based reports.',
        'Wrong. No evidence of corruption exists; the constraint is memory, not the file. Review Lesson 5 — Case Study on reading the actual error.',
        'Correct. Finding + resource numbers + recommendation + verification step: the complete evaluator\'s report shape from Lesson 5.',
        'Wrong. CPU core count alone does not decide whether a model fits in memory; that is the Lesson 1 mistake repeated. Review Lesson 1 — CPU and Lesson 4 — Running Locally.',
      ],
      reviewLessonId: 'm1-l5',
      reviewLessonIdsByOption: [['m1-l5'], ['m1-l5'], [], ['m1-l1', 'm1-l4']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm1-exam',
  title: 'Hardware Basics Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm1-exam-e1',
      prompt: 'What is the CPU\'s role in a computer?',
      options: [
        'It stores files permanently.',
        'It only draws images on the screen.',
        'It provides short-term working memory.',
        'It is the general-purpose processor that executes the instructions of every program.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Permanent storage is the drive\'s job. Review Lesson 1 — CPU: The General-Purpose Processor.',
        'Wrong. That is GPU territory. Review Lesson 1 — CPU (and see Lesson 3 for the contrast).',
        'Wrong. That is RAM. The CPU works on data held in RAM. Review Lesson 1 — CPU.',
        'Correct. Browser, spreadsheet, or local AI tool — the CPU runs their instructions.',
      ],
      reviewLessonId: 'm1-l1',
      reviewLessonIdsByOption: [['m1-l1'], ['m1-l1', 'm1-l3'], ['m1-l1'], []],
    },
    {
      id: 'm1-exam-e2',
      prompt: 'A modern CPU typically has:',
      options: [
        'Thousands of tiny cores for massively parallel work.',
        'No cores, because it is a single hard-wired circuit.',
        'A small number of powerful cores suited to varied, mostly step-by-step tasks.',
        'Its own permanent file storage built in.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. That describes a GPU\'s design. Review Lesson 1 — CPU (contrast with Lesson 3).',
        'Wrong. Modern CPUs are programmable and multi-core; hard-wired single-purpose logic is what the 1971 microprocessor replaced. Review Lesson 1 — CPU, history section.',
        'Correct. A few strong cores for general-purpose, largely serial work.',
        'Wrong. Storage is a separate component. Review Lesson 1 — CPU.',
      ],
      reviewLessonId: 'm1-l1',
      reviewLessonIdsByOption: [['m1-l1', 'm1-l3'], ['m1-l1'], [], ['m1-l1']],
    },
    {
      id: 'm1-exam-e3',
      prompt: 'Which pair correctly matches the component to its job?',
      options: [
        'RAM — keeping files long-term; storage — working space.',
        'RAM — working space for what is open now; storage — keeping data persistently.',
        'Both RAM and storage keep data after power-off.',
        'RAM is slow and large; storage is fast and small.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. This is exactly backwards. Review Lesson 2 — RAM vs Storage.',
        'Correct. Working space vs keeping space is the core distinction.',
        'Wrong. RAM is volatile; only storage persists. Review Lesson 2 — RAM vs Storage.',
        'Wrong. The speed/size relationship is reversed: RAM is fast and smaller, storage slower and larger. Review Lesson 2 — RAM vs Storage.',
      ],
      reviewLessonId: 'm1-l2',
      reviewLessonIdsByOption: [['m1-l2'], [], ['m1-l2'], ['m1-l2']],
    },
    {
      id: 'm1-exam-e4',
      prompt: 'A download fails with "disk full." The right fix direction is:',
      options: [
        'Free up drive space or use a machine with more free storage.',
        'Close apps to free RAM.',
        'Restart so RAM clears.',
        'Restart the router to refresh the network connection.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The error names storage; the fix targets storage.',
        'Wrong. "Disk full" is a storage error; freeing RAM does not create drive space. Review Lesson 2 — RAM vs Storage, worked example.',
        'Wrong. Restarting clears volatile RAM, not a full drive. Review Lesson 2 — RAM vs Storage on volatility.',
        'Wrong. A "disk full" error is a local storage problem on the computer; network equipment plays no role in drive space. Review Lesson 2 — RAM vs Storage.',
      ],
      reviewLessonId: 'm1-l2',
      reviewLessonIdsByOption: [[], ['m1-l2'], ['m1-l2'], ['m1-l2']],
    },
    {
      id: 'm1-exam-e5',
      prompt: 'Why do AI workloads often benefit from a GPU when office applications do not?',
      options: [
        'Because office apps are too old to use GPUs.',
        'Because GPUs have more storage than CPUs.',
        'Because AI math is vast numbers of similar independent operations — parallel-shaped work that matches the GPU\'s many small processing units.',
        'Because CPUs cannot do arithmetic.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Age is not the reason; the work\'s shape is. Office work is serial and latency-sensitive. Review Lesson 3 — GPU and Why AI Uses It.',
        'Wrong. The CPU/GPU difference is processing design, not storage. Review Lesson 3 — GPU and Why AI Uses It.',
        'Correct. Match the shape of the work to the shape of the hardware.',
        'Wrong. CPUs do arithmetic constantly; they simply have few cores, so massively parallel math is slow on them. Review Lesson 3 — GPU and Lesson 1 — CPU.',
      ],
      reviewLessonId: 'm1-l3',
      reviewLessonIdsByOption: [['m1-l3'], ['m1-l3'], [], ['m1-l3', 'm1-l1']],
    },
    {
      id: 'm1-exam-e6',
      prompt: 'What is the practical importance of VRAM for local AI?',
      options: [
        'None — VRAM is only for games.',
        'A model (or its offloaded portion) must fit in the memory the GPU can reach; a model larger than VRAM cannot be fully offloaded.',
        'VRAM replaces the need for ordinary RAM.',
        'VRAM is where model downloads are stored permanently.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. General-purpose GPU computing uses VRAM for AI workloads. Review Lesson 3 — GPU and Why AI Uses It.',
        'Correct. This is the constraint behind Lesson 4\'s partial-offload technique.',
        'Wrong. CPU-side layers and the OS still need RAM; offload splits between the two. Review Lesson 3 — GPU and Lesson 4 — Running Locally.',
        'Wrong. VRAM is fast working memory for the GPU, not persistent storage. Review Lesson 2 — RAM vs Storage and Lesson 3 — GPU.',
      ],
      reviewLessonId: 'm1-l3',
      reviewLessonIdsByOption: [['m1-l3'], [], ['m1-l3', 'm1-l4'], ['m1-l2', 'm1-l3']],
    },
    {
      id: 'm1-exam-e7',
      prompt: 'Before attempting to run a local model, which set of checks is correct?',
      options: [
        'CPU brand only.',
        'File size vs installed RAM only.',
        'Screen resolution and battery level.',
        'Format support; storage fit; available-memory fit (RAM/VRAM); whether quantization or offload is needed.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Brand names change and do not determine fit; the four checks do. Review Lesson 4 — Running Locally (and Lesson 1 on model-name thinking).',
        'Wrong. Available RAM (not installed) matters, and file size understates the full memory need. Review Lesson 4 — Running Locally.',
        'Wrong. Neither decides whether a model fits in memory or storage. Review Lesson 4 — Running Locally.',
        'Correct. The four pre-flight checks from Lesson 4.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [['m1-l4', 'm1-l1'], ['m1-l4'], ['m1-l4'], []],
    },
    {
      id: 'm1-exam-e8',
      prompt: 'What is quantization?',
      options: [
        'Storing a model\'s numbers more compactly to reduce memory use and speed inference, usually with a quality trade-off.',
        'Zipping the model so it downloads faster.',
        'Upgrading the GPU\'s drivers.',
        'Moving the model to a cloud server.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The definition from the llama.cpp documentation.',
        'Wrong. The compact representation is used while running, not only in transit. Review Lesson 4 — Running Locally.',
        'Wrong. Quantization changes the model file, not hardware or drivers. Review Lesson 4 — Running Locally.',
        'Wrong. Quantized models still run locally. Review Lesson 4 — Running Locally.',
      ],
      reviewLessonId: 'm1-l4',
      reviewLessonIdsByOption: [[], ['m1-l4'], ['m1-l4'], ['m1-l4']],
    },
    {
      id: 'm1-exam-e9',
      prompt: 'During a test run, the log shows zero layers offloaded to the GPU and Task Manager shows an idle GPU with RAM at its limit. The correct diagnosis is:',
      options: [
        'The GPU is defective and must be replaced.',
        'The model ran entirely on CPU/RAM and exhausted it; no GPU offload occurred, so enabling offload or using a smaller variant is the fix direction.',
        'The prompt caused the crash.',
        'The drive is full.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. An idle GPU with exhausted RAM indicates work never reached the GPU — configuration/fit, not broken hardware. Review Lesson 5 — Case Study.',
        'Correct. Both evidence sources agree, and the fix follows the evidence.',
        'Wrong. Prompts do not allocate memory. Review Lesson 5 — Case Study on blaming content vs reading evidence.',
        'Wrong. The evidence concerns RAM/GPU, not storage. Review Lesson 2 — RAM vs Storage and Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm1-l5',
      reviewLessonIdsByOption: [['m1-l5'], [], ['m1-l5'], ['m1-l2', 'm1-l5']],
    },
    {
      id: 'm1-exam-e10',
      prompt: 'An evidence-based hardware report must contain:',
      options: [
        'Only a verdict, so it stays short.',
        'Only the error message, pasted verbatim.',
        'A verdict, a resource, the supporting evidence, and a fix direction.',
        'The reviewer\'s personal hardware preferences.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Unsupported verdicts ("replace the laptop") are opinions. Review Lesson 5 — Case Study.',
        'Wrong. The error names the resource class; logs and Task Manager complete the evidence. Review Lesson 5 — Case Study, diagnostic routine.',
        'Correct. Finding + resource + evidence + fix direction is the report shape from Lesson 5.',
        'Wrong. Reports describe this machine\'s measured evidence, not preferences. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm1-l5',
      reviewLessonIdsByOption: [['m1-l5'], ['m1-l5'], [], ['m1-l5']],
    },
  ],
}
