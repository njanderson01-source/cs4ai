# AI Foundations — Complete Course Content Review

Scope: all 11 modules, 55 lessons, all module capstones and exams, the offline course capstone, and the final course exam.

Content last checked: **October 2026**. Verify items identify facts, interface paths, links, or commands that should be checked against official sources before relying on them, especially after edits or platform changes. Practice products, people, datasets, logs, credentials, and scenarios are simulated where indicated.

## Module 1 — Hardware Basics for AI Work

### Lesson 1 — CPU: The General-Purpose Processor

- **ID:** m1-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator judge whether a local tool or model can run acceptably on a given computer.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [Intel, "CPU vs. GPU: What's the Difference?" — supports CPU as general-purpose, multi-core, suited to varied latency-sensitive serial work](https://www.intel.com/content/www/us/en/products/docs/processors/cpu-vs-gpu.html)
  2. [Intel Museum, "Announcing a New Era of Integrated Electronics — The Intel 4004" — supports the 1971 4004, its Busicom calculator origin, and programmable logic replacing hard-wired circuits](https://www.intel.com/content/www/us/en/history/museum-story-of-intel-4004.html)
  3. [Intel, "What Is RAM Vs. Processor?" — supports the CPU executing instructions retrieved from RAM](https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Specific CPU models, core counts, and speed numbers change every year and are not exam material here. The stable facts are: the CPU is general-purpose, it runs instructions mostly in order, and it works on data held in RAM.
- **Verify items:**
  - Confirm the Intel 4004 page still supports "1971, Busicom calculator origin, programmable chip replacing hard-wired logic." (Historical fact, low risk.)
  - Confirm the CPU-vs-GPU page still supports "general-purpose, multi-core, varied serial work." (Vendor page; wording may change.)

### Lesson 2 — RAM vs Storage: Working Space vs Keeping Data

- **ID:** m1-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps you distinguish insufficient memory from insufficient disk space when a local AI tool fails.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "All about computer memory" — supports RAM as short-term working memory, loading from slower drives, volatility, and the benefit of more RAM (this lesson deliberately does not reuse the page's specific GB recommendations; they date quickly)](https://support.microsoft.com/en-us/windows/experience/compatibility/all-about-computer-memory)
  2. [Microsoft Support, "Free up drive space in Windows" — supports checking drive free space via File Explorer → This PC](https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32)
  3. [Intel, "What Is RAM Vs. Processor?" — supports the CPU/RAM working-data relationship](https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Typical RAM and storage sizes change every year, so this course deliberately gives no "you need X GB" numbers. The stable skill is telling the two apart and checking both.
- **Verify items:**
  - Confirm File Explorer → This PC still shows drive free space in current Windows. (UI path can change.)
  - Confirm Task Manager → Performance → Memory still shows installed/in-use RAM. (UI path can change.)
  - Note: the Microsoft memory page's specific GB recommendations were deliberately NOT used; confirm the lesson still avoids them.

### Lesson 3 — GPU and Why AI Uses It

- **ID:** m1-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps you explain why AI workloads often need different hardware from ordinary office applications.
- **Quick checks:** 3; **key terms:** 8; **recall cards:** 5
- **Sources:**
  1. [NVIDIA Blog, "What's the Difference Between a CPU and a GPU?" — supports CPU low-latency serial vs GPU high-throughput parallel design, graphics origin, and general-purpose GPU computing for AI (vendor blog; concepts cross-checked against the Intel comparison below; this lesson deliberately avoids all performance multipliers)](https://blogs.nvidia.com/blog/whats-the-difference-between-a-cpu-and-a-gpu/)
  2. [Intel, "CPU vs. GPU: What's the Difference?" — vendor-neutral support for the CPU/GPU division of labor](https://www.intel.com/content/www/us/en/products/docs/processors/cpu-vs-gpu.html)
  3. [Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports the dedicated vs shared GPU memory figures used in Try it](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: GPU product names, VRAM sizes, and which AI tools support which GPUs change constantly and are out of scope. The stable facts are: CPU = few fast cores for serial work; GPU = many small units for parallel work; AI's core math is parallel-shaped.
  - Freshness note (for the Microsoft DirectX Dev Blog source): Windows UI details can change; check current Windows documentation.
- **Verify items:**
  - Confirm the NVIDIA blog URL is still live and supports CPU-serial vs GPU-parallel framing. (Blog URLs occasionally move.)
  - Confirm the lesson contains no performance multipliers (it should not; check anyway after any edit).
  - Confirm Task Manager GPU tab wording ("dedicated GPU memory" / "shared GPU memory") is current in Windows.

### Lesson 4 — Running Locally: Models, Memory, and Laptop Limits

- **ID:** m1-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This enables you to assess whether a laptop meets a model's basic requirements before testing it.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Official llama.cpp repository README — supports local inference on varied hardware, quantization for reduced memory/faster inference, and partial GPU offload for models larger than VRAM](https://github.com/ggml-org/llama.cpp)
  2. [Hugging Face Docs, "GGUF on the Hub" — supports GGUF as a binary format for quick loading/saving and inference](https://huggingface.co/docs/hub/gguf)
  3. [Microsoft Support, "All about computer memory" — supports installed vs available RAM (the OS and other apps consume RAM)](https://support.microsoft.com/en-us/windows/experience/compatibility/all-about-computer-memory)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Local inference tools, supported formats, and hardware support evolve quickly. Before relying on a specific feature, check the tool's current official README or docs.
  - Freshness note (for the llama.cpp README source): features evolve; check the repository's current README before relying on a specific feature.
- **Verify items:**
  - Confirm the llama.cpp README still describes local inference on varied hardware, quantization, and partial GPU offload. (Fast-moving project; check current README.)
  - Confirm the Hugging Face GGUF documentation remains reachable and still supports the lesson's description of GGUF.
  - Confirm the worked-example numbers are still clearly labeled as simulated and are not mistaken for product data.

### Lesson 5 — Case Study: Why a Model Will Not Run on This Laptop

- **ID:** m1-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises diagnosing hardware-related failure from evidence instead of blaming the model or the prompt.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 4
- **Sources:**
  1. [Official llama.cpp token generation performance tips (troubleshooting guide) — supports reading logs for GPU layer offload and memory use as performance evidence](https://github.com/ggml-org/llama.cpp/blob/master/docs/development/token_generation_performance_tips.md)
  2. [Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports Task Manager GPU utilization, dedicated vs shared GPU memory, and per-process GPU information](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/)
  3. [Microsoft Support, "Free up drive space in Windows" — supports distinguishing low-storage evidence from low-memory evidence](https://support.microsoft.com/en-us/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note (for the llama.cpp troubleshooting source): flags and log formats can change; check the repository's current docs.
  - Freshness note (for the Microsoft DirectX Dev Blog source): Windows UI can evolve; check current Windows documentation.
- **Verify items:**
  - Confirm the llama.cpp troubleshooting doc still exists at this path and discusses GPU offload/memory evidence. (Repository docs are reorganized occasionally; update the deep link if moved.)
  - Confirm Task Manager dedicated/shared GPU memory wording is current.
  - Confirm all scenario names, specs, and log lines in the lesson remain clearly labeled as simulated.

### Stage 4 — Capstone: Capstone: Can This Computer Run This Model?

- **ID:** m1-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-D, 4-A, 5-C.
- **Content scope:** Module 1 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Hardware Basics Module Exam

- **ID:** m1-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-D, 2-C, 3-B, 4-A, 5-C, 6-B, 7-D, 8-A, 9-B, 10-C.
- **Content scope:** Module 1 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 2 — Operating Systems and Software

### Lesson 1 — What an Operating System Does

- **ID:** m2-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator explain why the same AI tool can behave differently on a Windows laptop and a Samsung phone, and where to look when a system-level change breaks a tool.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [IBM Think, "What is an Operating System?" — supports the OS definition, resource allocation across memory/CPU/IO/storage, process/memory/file/device management and security jobs, the OS/360 (1964) milestone, and Unix's multitasking and hierarchical file system concepts](https://www.ibm.com/think/topics/operating-systems)
  2. [Encyclopaedia Britannica, "Microsoft Windows" — supports Windows 1.0 (1985) as a GUI for MS-DOS and Windows 95 (1995) fully integrating Windows and DOS](https://www.britannica.com/technology/Microsoft-Windows)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: OS version names, editions, and market-share figures change every year and are deliberately not taught here. The stable facts are the OS definition, its jobs, and the historical milestones.
- **Verify items:**
  - Confirm the IBM Think page still supports the OS definition and the OS/360 and Unix history claims. (Vendor editorial page; content may be revised.)
  - Confirm the Britannica Windows article still supports 1985 (GUI on MS-DOS) and 1995 (integrated product). (Historical facts, low risk.)
  - Confirm Settings → System → About still shows Windows edition and version on current Windows 11. (UI path can change.)

### Lesson 2 — Windows Updates, Apps, and Permissions

- **ID:** m2-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator keep a test device secure and predictable, and explain behavior changes that appear right after an update.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Install Windows Updates" — supports Settings → Windows Update → Check for updates, Download & install, and restart to apply](https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a)
  2. [Microsoft Support, "App permissions" — supports Settings → Privacy & security per-capability app permissions and that desktop apps may access broad system resources outside those toggles](https://support.microsoft.com/en-us/windows/apps/app-permissions)
  3. [Microsoft Support, "Stay protected with the Windows Security app" — supports built-in real-time protection via Microsoft Defender Antivirus](https://support.microsoft.com/en-us/windows/stay-protected-with-windows-security-2ae0363d-0ada-c064-8b56-6a39afb6a963)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Windows Settings page names and menu layouts change between versions; verify the exact click-path on the device in front of you before writing it into a report.
  - Freshness note: Android permission wording on Samsung phones varies by Android version; treat the phone step as a concept check, not a fixed path.
- **Verify items:**
  - Confirm the Settings → Windows Update path and restart behavior on current Windows 11. (UI path can change.)
  - Confirm the App permissions page still documents Settings → Privacy & security per-capability control and the desktop-app exception. (Support pages are reorganized occasionally.)
  - Confirm Windows Security real-time protection is still on by default and documented as such.

### Lesson 3 — Processes, Settings, and Safe Troubleshooting

- **ID:** m2-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator unstick a frozen AI tool and work through problems in an order that never makes things worse.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Recovery options in Windows" — supports least-disruptive-first ordering, the Settings → System → Troubleshoot → Other troubleshooters path, and that recovery options can cause data loss and belong last](https://support.microsoft.com/en-us/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5)
  2. [Microsoft DirectX Dev Blog, "GPUs in the Task Manager" — supports Task Manager as Windows' live per-process and per-resource view](https://devblogs.microsoft.com/directx/gpus-in-the-task-manager/)
  3. [Microsoft Support, "Install Windows Updates" — supports restart-to-apply behavior used in the ladder](https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Task Manager's layout and Settings menu names evolve between Windows versions; verify click-paths on the device in front of you. The ladder order and safety rules are stable.
  - Freshness note (for the Recovery options page): the specific recovery tools offered change across Windows versions; the least-disruptive-first principle is the durable lesson.
- **Verify items:**
  - Confirm Ctrl + Shift + Esc → Processes → End task wording on current Windows 11. (UI details can change.)
  - Confirm the Recovery options page still presents troubleshooters as the least disruptive first option and warns about data loss.
  - Confirm Settings → System → Troubleshoot → Other troubleshooters still exists on current Windows 11.

### Lesson 4 — Installing and Uninstalling Software Safely

- **ID:** m2-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator add and remove tools without infecting a test device or leaving broken leftovers behind.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Get trusted apps and games from Microsoft Store" — supports Store apps being vetted, updating automatically, and following your account across devices](https://support.microsoft.com/en-us/accounts-billing/get-trusted-apps-and-games-from-microsoft-store)
  2. [Microsoft Support, "Uninstall or remove apps and programs in Windows" — supports Settings → Apps → Installed apps → More → Uninstall, Start-menu uninstall, Control Panel fallback, and trying Repair first](https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98)
  3. [Microsoft Learn, "Microsoft Defender SmartScreen overview" — supports reputation checks on downloaded files, blocking known-bad, and warning on unknown/uncommon downloads](https://learn.microsoft.com/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Store layout, Settings page names, and SmartScreen wording evolve between Windows versions; verify exact click-paths on the device in front of you. Source-safety rules do not change.
  - Freshness note: whether a specific app offers Repair, Modify, or only Uninstall varies by app; the Installed apps page is the stable starting point.
- **Verify items:**
  - Confirm Settings → Apps → Installed apps → More → Uninstall is current on Windows 11. (UI path can change.)
  - Confirm the SmartScreen overview page still describes known-bad blocking and unknown-reputation warnings.
  - Confirm the Microsoft Store support page still documents automatic updates and cross-device installs.

### Lesson 5 — Case Study: An AI Tool Will Not Open After an Update

- **ID:** m2-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the single most common software incident in evaluation work — "it worked before the update" — using evidence instead of panic.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [Microsoft Support, "Recovery options in Windows" — supports least-disruptive-first ordering, uninstalling a recent update as a later option, and data-loss warnings for recovery options](https://support.microsoft.com/en-us/windows/recovery-options-in-windows-31ce2444-7de3-818c-d626-e3b5a3024da5)
  2. [Microsoft Support, "Install Windows Updates" — supports restart-to-finish-installing behavior behind the pending-restart check](https://support.microsoft.com/en-us/windows/install-windows-updates-3c5ae7fc-9fb6-9af1-1984-b5e0412c556a)
  3. [Microsoft Support, "Uninstall or remove apps and programs in Windows" — supports trying Repair first for a program that is not running correctly](https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Update and recovery interfaces change between Windows versions; the check order (finish update → repair → vendor guidance) is the durable lesson. All scenario names and update numbers in this lesson are simulated.
- **Verify items:**
  - Confirm all tool names, update numbers, and error behaviors in this lesson remain clearly labeled as simulated.
  - Confirm the Repair-first advice on the uninstall support page is still present.
  - Confirm the Recovery options page still warns about data loss and orders troubleshooters first.

### Stage 4 — Capstone: Capstone: Set Up and Recover an Evaluation Laptop

- **ID:** m2-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-A, 4-B, 5-D.
- **Content scope:** Module 2 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Operating Systems and Software Module Exam

- **ID:** m2-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-B, 4-D, 5-B, 6-A, 7-C, 8-B, 9-C, 10-D.
- **Content scope:** Module 2 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 3 — Files, Folders, and Paths

### Lesson 1 — Files, Folders, and Extensions

- **ID:** m3-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator handle datasets, prompts, and result files without losing them, misreading them, or opening something dangerous.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Common file name extensions in Windows" — supports extension meanings (.txt, .csv, .pdf, .docx, .xlsx, .png/.jpg, .zip, .exe) and Windows using extensions to choose an app](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/common-file-name-extensions-in-windows)
  2. [Microsoft Support, "File Explorer in Windows" — supports the View → Show → File name extensions setting](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows)
  3. [Microsoft Learn, "NTFS overview" — supports NTFS as the default file system of modern Windows and its long file names with stored 8.3 aliases for compatibility with the 8.3-limit era](https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-overview)
  4. [IBM Think, "What is an Operating System?" — supports hierarchical file systems spreading from time-sharing systems such as Unix](https://www.ibm.com/think/topics/operating-systems)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The View → Show → File name extensions path is current for Windows 11 as of October 2026; menu layouts can move between versions. The concepts (files, folders, extensions, 8.3 history) are stable.
- **Verify items:**
  - Confirm the Microsoft extension list still includes the extensions cited (.txt, .csv, .pdf, .docx, .xlsx, .png, .jpg, .zip, .exe). (Support tables are revised occasionally.)
  - Confirm the File Explorer page still documents View → Show → File name extensions on current Windows 11.
  - Confirm the NTFS overview still states NTFS is the default Windows file system and documents 8.3 aliases.
  - Verify the historical statement that NTFS was introduced with Windows NT in 1993 against a historical source before reusing it elsewhere; the cited NTFS overview supports the current file-system facts, not that date.

### Lesson 2 — File Explorer and Windows Paths

- **ID:** m3-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator read and copy exact file locations, so "file not found" errors in AI tools become fixable in seconds.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "File Explorer in Windows" — supports opening Explorer (taskbar or Windows key + E), Home/Quick access, This PC, and navigation basics](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows)
  2. [Microsoft Learn, "Naming Files, Paths, and Namespaces" — supports backslash-separated path components, drive letters like C:\, and the path as the string form of the folder hierarchy](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)
  3. [Microsoft Support, "Find your files and apps in Windows" — supports searching from Home, a folder like Downloads, or This PC for a slower in-depth search](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: File Explorer's look and the Home/Quick access naming change between Windows versions; verify on the device in front of you. Path structure (drive letter, backslashes, folder order) is stable.
- **Verify items:**
  - Confirm Windows key + E and the address-bar click-to-text behavior on current Windows 11. (UI details can change.)
  - Confirm the Microsoft Learn naming page still documents backslash separators and drive-letter paths.
  - Confirm the Find-your-files page still distinguishes folder search from This PC search.

### Lesson 3 — Create, Rename, Move, Copy, and Search

- **ID:** m3-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator organize evaluation materials deliberately and re-find anything in seconds instead of re-downloading or re-creating it.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "File Explorer in Windows" — supports cut/paste move operations, views, and Explorer basics](https://support.microsoft.com/en-us/windows/experience/fileexplorer/file-explorer-in-windows)
  2. [Microsoft Learn, "Naming Files, Paths, and Namespaces" — supports the reserved characters, the no-trailing-space-or-period rule, and case-insensitive names](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)
  3. [Microsoft Support, "Find your files and apps in Windows" — supports taskbar Search, searching from a folder like Downloads, and This PC as the slower in-depth search](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Context-menu layouts and search features evolve between Windows versions; verify click-paths on the device in front of you. Move/copy semantics, name rules, and search scope are stable concepts.
- **Verify items:**
  - Confirm the reserved-character list on the Microsoft Learn naming page matches this lesson. (Stable, but re-check after edits.)
  - Confirm right-click → New → Folder and F2 rename behavior on current Windows 11. (UI details can change.)
  - Confirm the Find-your-files page still describes folder-scoped versus This PC search.

### Lesson 4 — Downloads, Archives, Backups, and Dataset Organization

- **ID:** m3-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator receive vendor datasets safely, unpack them correctly, organize them so colleagues can follow, and survive an accidental delete.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Zip and unzip files" — supports ZIP creation, Extract All, drag-out extraction, and current Windows support for RAR, 7z, and TAR](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files)
  2. [Microsoft Support, "Backup and restore with File History" — supports File History setup (Control Panel → System and Security), automatic copies of libraries to an external drive, and Restore previous versions](https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history)
  3. [Microsoft Support, "Windows File Recovery" — supports the last-resort recovery app for files not in the Recycle Bin and the act-quickly guidance](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Supported archive formats expanded recently (Windows 11 version 24H2 added RAR, 7z, TAR), and ZIP creation commands can appear in different context-menu locations between Windows 11 versions; verify the current list and click-path on the Microsoft page and your device. Extraction, Recycle Bin, and File History concepts are stable.
  - Freshness note: Backup feature naming and placement in Windows have shifted over the years; the File History page and Control Panel path were verified October 2026.
- **Verify items:**
  - Confirm the Zip-and-unzip page still lists the ZIP creation path taught here and extraction via Extract All, and check its current supported-format list. (Menu paths and format support can change.)
  - Confirm the File History page still documents Control Panel → System and Security → File History and Restore previous versions.
  - Confirm the raw/working/results convention in this lesson is presented as a convention, not a Windows requirement.

### Lesson 5 — Case Study: The Evaluation Dataset Is Missing

- **ID:** m3-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the file emergency evaluators actually face — "the dataset is gone and the run is tomorrow" — with a search routine instead of panic.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [Microsoft Support, "Find your files and apps in Windows" — supports searching from a folder versus a slow in-depth This PC search](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/find-your-files-and-apps-in-windows)
  2. [Microsoft Support, "Backup and restore with File History" — supports Restore previous versions for deleted files and folders](https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history)
  3. [Microsoft Support, "Zip and unzip files" — supports Extract All for recovering never-extracted archive contents](https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/zip-and-unzip-files)
  4. [Microsoft Support, "Windows File Recovery" — supports the last-resort tool and the act-quickly guidance after other checks fail](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Search features and recovery tools evolve between Windows versions; the check order (search → Recycle Bin → archives → backup → escalate) is the durable lesson. All file names, paths, and archives in this lesson are simulated.
- **Verify items:**
  - Confirm all project, file, and archive names in this lesson remain clearly labeled as simulated.
  - Confirm the Find-your-files page still documents folder-scoped and This PC search.
  - Confirm the File History page still documents Restore previous versions.

### Stage 4 — Capstone: Capstone: Receive and Organize an Evaluation Dataset

- **ID:** m3-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-D, 3-A, 4-C, 5-A.
- **Content scope:** Module 3 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Files, Folders, and Paths Module Exam

- **ID:** m3-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-C, 2-A, 3-D, 4-B, 5-B, 6-C, 7-A, 8-C, 9-B, 10-D.
- **Content scope:** Module 3 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 4 — Command Line Basics

### Lesson 1 — Terminal, Shell, and Prompt

- **ID:** m4-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator follow the command-line instructions in AI tool documentation and report exactly what a command did.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, PowerShell 101 — Chapter 1: Getting Started with PowerShell — supports finding and launching PowerShell on Windows 11, the prompt appearance, and guidance to run elevated only when necessary](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/01-getting-started)
  2. [Microsoft Learn, "What is Windows PowerShell?" — supports Windows PowerShell 5.1 shipping in Windows vs cross-platform PowerShell built on modern .NET](https://learn.microsoft.com/en-us/powershell/scripting/what-is-windows-powershell)
  3. [Computer History Museum, "Microsoft MS-DOS early source code" — supports the 1981 IBM PC / PC DOS history and text-command interface with commands such as dir](https://computerhistory.org/blog/microsoft-ms-dos-early-source-code/)
  4. [Computer History Museum, "Ken Thompson" profile — supports the 1969 creation of Unix at Bell Labs by Thompson and Ritchie](https://computerhistory.org/profile/ken-thompson/)
  5. [Microsoft Azure Blog, "PowerShell is open sourced and is available on Linux" — supports the 2016 open-sourcing and cross-platform move and the Monad origin of PowerShell](https://azure.microsoft.com/en-us/blog/powershell-is-open-sourced-and-is-available-on-linux/)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: PowerShell version numbers and which terminal app opens by default change over time. The stable facts are: terminal vs shell vs prompt, the prompt-type-Enter-output loop, and case-insensitive command names.
  - Freshness note: the exact look of the Windows 11 search results for PowerShell can change with Windows updates; the Start-menu search skill itself is stable.
- **Verify items:**
  - Confirm the "What is Windows PowerShell?" page still distinguishes Windows PowerShell 5.1 (ships in Windows) from cross-platform PowerShell 7. (Product page; wording may change.)
  - Confirm the Computer History Museum MS-DOS page still supports "1981 IBM PC, text commands such as dir." (Historical fact, low risk.)
  - Confirm the Azure blog post about PowerShell going open source in 2016 is still reachable. (Old blog posts occasionally move.)

### Lesson 2 — Navigate Folders with PowerShell

- **ID:** m4-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator find where an AI tool's files and logs actually live and report exact folder paths in a ticket.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, Set-Location reference — supports changing the working location and the cd / chdir aliases](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-location)
  2. [Microsoft Learn, Get-Location reference — supports printing the current directory and the pwd alias](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location)
  3. [Microsoft Learn, Get-ChildItem reference — supports listing folder contents, the Mode column letters (d for directory, a for archive), and the dir / ls / gci aliases](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: these three cmdlets and their aliases have been stable across PowerShell versions for years. The exact output columns of Get-ChildItem can vary slightly between versions; the skill is reading the output, not memorizing its layout.
- **Verify items:**
  - Confirm the Set-Location page still lists cd as an alias and describes moving between directories. (Stable reference page, low risk.)
  - Confirm the Get-ChildItem page still documents the Mode letters d and a. (Stable reference page, low risk.)

### Lesson 3 — Inspect Files and Create Folders Safely

- **ID:** m4-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator verify a dataset folder's contents and read a tool's readme or log file without changing anything.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, Get-Content reference — supports reading text files, -TotalCount / -Tail, and the type / cat aliases](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-content)
  2. [Microsoft Learn, New-Item reference — supports creating files and directories with -ItemType, the -Value parameter, and the -WhatIf preview switch](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/new-item)
  3. [Microsoft Learn, Get-ChildItem reference — supports the Mode, LastWriteTime, Length, and Name columns used for inspection](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: these cmdlets and switches are long-stable. Exact error wording (for example, the "already exists" message) can vary between PowerShell versions; teach the reading of errors, not their exact text.
- **Verify items:**
  - Confirm the New-Item page still documents -ItemType Directory and -WhatIf. (Stable reference page, low risk.)
  - Confirm the lesson still instructs no deletion commands and labels the Recycle Bin cleanup as the reversal path.

### Lesson 4 — Get Help, Run a Tool, and Read Output

- **ID:** m4-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator figure out an unfamiliar command from its own built-in help instead of guessing or copying blindly from forums.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, PowerShell 101 — Chapter 2: The Help System — supports the expert habit of using Get-Help and Get-Command instead of memorization, the Verb-Noun pattern, the help function paging, and running native commands such as ipconfig.exe and ping.exe from PowerShell](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system)
  2. [Microsoft Learn, Get-Help reference — supports -Examples, -Online, the help function showing one screen at a time, and Update-Help for downloading help files](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/get-help)
  3. [Microsoft Learn, ipconfig command reference — supports ipconfig as a read-only display of TCP/IP configuration values](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: help content downloads (Update-Help) and the -Online parameter require internet; behavior is stable but the online pages are always the most current version.
  - Freshness note: exact error message text varies between PowerShell versions; the habit being taught is reading the full message, not the wording.
- **Verify items:**
  - Confirm PowerShell 101 Chapter 2 still describes Get-Help / Get-Command as the core discovery cmdlets and mentions native commands ping.exe and ipconfig.exe. (Microsoft tutorial, low risk.)
  - Confirm the Get-Help reference still documents -Examples and -Online. (Stable reference page, low risk.)

### Lesson 5 — Case Study: Command Not Found or Wrong Folder

- **ID:** m4-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises turning the two most common command-line confusions — "command not recognized" and "I was in the wrong folder" — into evidence-based reports.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [Microsoft Learn, PowerShell 101 — Chapter 2: The Help System — supports Get-Command as the way to find commands and confirm a name exists](https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system)
  2. [Microsoft Learn, Get-Location reference — supports confirming the current directory as location evidence](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-location)
  3. [Microsoft Learn, Get-ChildItem reference — supports listing folder contents as contents evidence](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-childitem)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the exact wording of the "not recognized" error can vary slightly between PowerShell versions; the meaning (no command by that exact name) is stable.
- **Verify items:**
  - Confirm all names, paths, tool names, and outputs in the lesson remain clearly labeled as simulated.
  - Confirm the four-step routine uses only read-only commands (Get-Location, Get-Command, Get-ChildItem).

### Stage 4 — Capstone: Capstone: Verify a Dataset Folder from the Command Line

- **ID:** m4-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-A, 2-D, 3-A, 4-B, 5-C.
- **Content scope:** Module 4 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Command Line Basics Module Exam

- **ID:** m4-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-B, 4-C, 5-B, 6-C, 7-D, 8-A, 9-C, 10-A.
- **Content scope:** Module 4 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 5 — Network Basics

### Lesson 1 — Devices, Routers, and Local Networks

- **ID:** m5-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator describe whether an AI tool failure is on the laptop, on the local network, or somewhere out on the internet.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Internet Society, "A Brief History of the Internet" (Leiner, Cerf, Clark, Kahn, Kleinrock, et al.) — supports packet-switching origins, the 1969 first ARPANET nodes (UCLA, SRI, UCSB, Utah), the 1973–1974 Cerf/Kahn TCP/IP design, and the 1990 decommissioning of ARPANET](https://www.internetsociety.org/internet/history-internet/brief-history-internet/)
  2. [Microsoft Learn, "Fundamentals of computer networking" — supports network types, devices, and TCP/IP as communication fundamentals](https://learn.microsoft.com/en-us/training/modules/network-fundamentals/)
  3. [Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the modem/router restart roles and the distinction between local connection and internet access](https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: router and modem designs change, and combined boxes are increasingly common; the role split (modem = to the ISP, router = local network) is the stable fact.
  - Freshness note: the exact Settings > Network & internet wording varies between Windows versions; verify on your device.
- **Verify items:**
  - Confirm the Internet Society history page still documents the 1969 first nodes and the Cerf/Kahn TCP/IP work. (Historical fact, low risk.)
  - Confirm the 1983 TCP/IP switchover claim against the page's Timeline section. (Stated on the page; verify wording on next review.)

### Lesson 2 — IP Addresses, DHCP, and DNS

- **ID:** m5-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator read a laptop's network settings and tell whether addressing or name lookup is the failing piece.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, "What is DHCP Server in Windows Server?" — supports DHCP as automatic assignment of IP address, subnet mask, default gateway, and DNS options, and the lease model (RFC 2131/2132)](https://learn.microsoft.com/en-us/windows-server/networking/technologies/dhcp/dhcp-top)
  2. [Microsoft Learn, "Domain Name System (DNS) in Windows and Windows Server" — supports DNS as the standard protocol mapping names to IP addresses, with caching](https://learn.microsoft.com/en-us/windows-server/networking/dns/dns-top)
  3. [Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the 169.254.x.x DHCP-failure signal and checking DNS server settings](https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c)
  4. [Microsoft Learn, ipconfig command reference — supports ipconfig displaying IPv4 address, subnet mask, and default gateway, and /all for the full configuration](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: IPv4, DHCP, and DNS are decades-stable protocols. Exact ipconfig output layout varies slightly between Windows versions; read the labels, not the spacing.
- **Verify items:**
  - Confirm the Microsoft Support page still describes 169.254.x.x as a DHCP failure signal. (Support pages are edited over time; recheck yearly.)
  - Confirm the ipconfig reference still lists /all as showing the full TCP/IP configuration. (Stable reference page, low risk.)

### Lesson 3 — Wi-Fi, Ethernet, Signal, and Internet Access

- **ID:** m5-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator judge whether a weak or failing connection to an AI portal is a local Wi-Fi problem before escalating anything.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Wi-Fi and your home layout" — supports the 2.4 GHz / 5 GHz / 6 GHz band trade-offs, signal-strength and placement guidance, SSIDs, and interference sources](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/wi-fi-and-your-home-layout)
  2. [Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the "Connected to Wi-Fi but no internet" (limited connectivity) explanation and how Windows detects it with a small test request](https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c)
  3. [Microsoft Support, "How to improve your internet connection for better call quality in Microsoft Teams" — cross-checks the 2.4 GHz vs 5 GHz pros and cons (range and obstacles vs throughput and congestion)](https://support.microsoft.com/en-us/teams/troubleshooting/how-to-improve-your-internet-connection-for-better-call-quality-in-microsoft-teams)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Wi-Fi standards evolve (Wi-Fi 6E added the 6 GHz band; newer standards will follow). The physics trade-off — range and walls versus speed — is the stable fact.
  - Freshness note: the exact Settings path to band/channel details varies between Windows versions; verify on your device.
- **Verify items:**
  - Confirm the Microsoft home-layout page still lists the 2.4 GHz / 5 GHz / 6 GHz pros and cons table. (Support page; content is periodically refreshed.)
  - Confirm the Fix Wi-Fi page still explains the "No internet" (limited connectivity) detection via a small HTTP request. (Support page; recheck yearly.)

### Lesson 4 — Diagnose a Connection with Safe Evidence

- **ID:** m5-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This gives an evaluator a safe, read-only routine for proving where a connection to an AI service breaks — laptop, router, or beyond.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the basics-first order (Airplane mode, network status), the ping-the-default-gateway test, the 169.254.x.x reading, and the modem/router restart procedure](https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c)
  2. [Microsoft Learn, ping command reference — supports ICMP echo requests/replies, four requests by default, and the rule that address-works-but-name-fails indicates a name resolution problem](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping)
  3. [Microsoft Learn, ipconfig command reference — supports ipconfig as a read-only display of TCP/IP configuration and /flushdns as clearing the DNS resolver cache](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: ping and ipconfig have been stable for decades. Exact output wording (for example, the "could not find host" message) varies slightly between Windows versions; the meaning is stable.
- **Verify items:**
  - Confirm the Fix Wi-Fi page still includes the ping-the-default-gateway test and the restart order (modem first, then router). (Support page; recheck yearly.)
  - Confirm the ping reference still states the name-resolution rule. (Stable reference page, low risk.)

### Lesson 5 — Case Study: The AI Evaluation Portal Will Not Load

- **ID:** m5-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the full move from a vague symptom to a localized, evidence-backed network report — the exact shape of a real escalation.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [Microsoft Support, "Fix Wi-Fi connection issues in Windows" — supports the diagnostic order, the 169.254.x.x reading, the gateway ping test, and the modem/router restart guidance](https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c)
  2. [Microsoft Learn, ping command reference — supports the reachability test and the name-resolution rule used in the case](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping)
  3. [Microsoft Learn, ipconfig command reference — supports the addressing readings and the DNS resolver cache behavior](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the case's readings are simulated anchors, not measurements of any real network; healthy values on your own equipment may differ in detail but not in pattern.
- **Verify items:**
  - Confirm all names, devices, addresses, and outputs in the lesson remain clearly labeled as simulated.
  - Confirm the routine still uses only read-only commands, with restart and flushdns labeled as later fix steps requiring permission.

### Stage 4 — Capstone: Capstone: Diagnose the Office Connection

- **ID:** m5-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-A, 4-C, 5-A.
- **Content scope:** Module 5 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Network Basics Module Exam

- **ID:** m5-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-B, 4-D, 5-C, 6-A, 7-D, 8-A, 9-C, 10-B.
- **Content scope:** Module 5 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 6 — How the Internet Works

### Lesson 1 — Internet, Web, Browsers, and URLs

- **ID:** m6-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator tell an internet-connection problem apart from a website or browser problem when a web-based AI tool fails to load.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "How does the Internet work?" — supports the internet as a network of networks (routers, ISPs) and its 1960s research origin growing into public infrastructure in the 1980s](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work)
  2. [MDN, "How the web works" — supports clients/servers, DNS lookup, HTTP request, packet delivery, and browser assembly of the page](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
  3. [CERN, "The birth of the Web" — supports Tim Berners-Lee inventing the web at CERN in 1989, the first site at info.cern.ch, and the 30 April 1993 public-domain release](https://home.cern/science/computing/birth-web)
  4. [MDN, "What is a URL?" — supports URL anatomy: scheme, domain, path, parameters, anchor, and the anchor never being sent to the server](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Browser address-bar and link-preview behavior varies between browsers and changes over time; verify against your current browser's documentation. The internet-versus-web distinction and URL anatomy are stable standards.
- **Verify items:**
  - Confirm the two MDN Learn pages still exist at these URLs; MDN reorganized its Learn section in 2024–2025, so check for redirects.
  - Confirm the CERN page still states the 1989 invention and the 30 April 1993 public-domain release. (Historical facts, low risk.)
  - Confirm example.org is still reserved for documentation use before using it in any new example.

### Lesson 2 — Requests, Responses, Servers, and Status Codes

- **ID:** m6-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets you read the status code behind a failed page load and say whether the problem sits with your request, the address, or the service itself.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "Overview of HTTP" — supports the client-server request/response cycle, HTTP at the application layer, and HTTP being stateless but not sessionless](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
  2. [MDN, "HTTP messages" — supports the structure of requests (method, target, headers, body) and responses (status line, headers, body)](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
  3. [MDN, "HTTP response status codes" — supports the five classes and the meanings of 200, 301, 400, 401, 403, 404, 500, and 503](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
  4. [RFC 9110, "HTTP Semantics" (IETF, June 2022) — the current Internet Standard definition of HTTP methods, status codes, and header semantics](https://www.rfc-editor.org/rfc/rfc9110)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Method and status-code semantics are fixed by RFC 9110 (2022, Internet Standard STD 97) and change rarely. Browser developer-tools layout and wording change between versions; verify the Network-tab steps against your browser's current documentation.
- **Verify items:**
  - Confirm the MDN HTTP Guides and Reference URLs still resolve; MDN moved HTTP content into Guides/Reference subtrees in 2024–2025.
  - Confirm RFC 9110 is still the current HTTP Semantics standard (it obsoleted the RFC 7230–7235 series).
  - Confirm the Try it steps still match current browser developer tools; re-word if the Network tab layout changed.

### Lesson 3 — HTTPS, Cookies, Sessions, and Cache

- **ID:** m6-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This explains why a web AI tool sometimes "forgets" you or shows an old version, and when clearing cache or cookies is — and is not — a sensible diagnostic step.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [MDN, "Using HTTP cookies" — supports Set-Cookie/Cookie flow, session management as a main use, session vs persistent lifetimes, and the session-ID sign-in flow](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
  2. [MDN, "HTTP caching" — supports fresh vs stale cached responses and reload/force-reload behavior from the browser side](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
  3. [RFC 6265, "HTTP State Management Mechanism" (IETF, April 2011) — the standards-track definition of the Cookie and Set-Cookie header fields](https://www.rfc-editor.org/rfc/rfc6265)
  4. [MDN, "Overview of HTTP" — supports HTTP being stateless but not sessionless, with cookies creating shared state across requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Browser menus for viewing cookies/site data and the exact force-reload shortcut vary by browser and change over time; verify against your browser's current help. Cookie and caching protocol behavior (RFC 6265, RFC 9111) is stable.
- **Verify items:**
  - Confirm the MDN Cookies and Caching guides still live under Web/HTTP/Guides; MDN moved these pages in 2024–2025.
  - Confirm RFC 6265 remains the current cookie standard (a 6265bis draft exists; check whether it has been published as a new RFC).
  - Confirm Ctrl + F5 force reload still applies to the current browsers you document, and that private-window behavior matches the lesson text.

### Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior

- **ID:** m6-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets you check links, forms, and upload steps in a web AI tool methodically and record exactly where a flow breaks.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "What is a URL?" — supports scheme/authority/path anatomy, subdomains, and reading the host portion of an address](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
  2. [MDN, "Your first form" — supports form controls, field name attributes, and the action and method attributes sending name-value pairs to a URL](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form)
  3. [MDN, "How the web works" — supports clients/servers and the request mechanics behind form submissions and page loads](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Browser link-preview placement varies and changes; verify against your current browser. URL structure and form submission mechanics are stable web standards.
- **Verify items:**
  - Confirm the MDN forms tutorial is still at this URL (MDN reorganized its Learn section in 2024–2025; follow redirects if needed).
  - Confirm the lookalike-domain examples still use documentation-reserved names (example.org) and remain clearly labeled as simulated.
  - Confirm hover/long-press link preview still works as described in current desktop and mobile browsers.

### Lesson 5 — Case Study: A Web Tool Works for One Evaluator but Not Another

- **ID:** m6-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises telling local browser state apart from a genuine service fault when two evaluators get different results from the same web tool.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 4
- **Sources:**
  1. [MDN, "Using HTTP cookies" — supports session cookies, expiry, and the sign-in bounce behavior behind the case](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
  2. [MDN, "HTTP caching" — supports cached responses being reused and browser reload/force-reload behavior](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)
  3. [MDN, "Overview of HTTP" — supports stateless HTTP with cookie-based sessions as the mechanism being diagnosed](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Browser Network-view wording for cached entries and private-window names (InPrivate, incognito) vary by browser and version; verify against current browser help. The diagnostic logic is stable.
- **Verify items:**
  - Confirm all scenario names, captures, and identifiers in this lesson remain clearly labeled as simulated.
  - Confirm current browsers still mark cache-served entries in the Network view and still offer private windows without stored cookies/cache.

### Stage 4 — Capstone: Capstone: Diagnose the Evaluation Portal

- **ID:** m6-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-D, 2-A, 3-D, 4-A, 5-B.
- **Content scope:** Module 6 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: How the Internet Works Module Exam

- **ID:** m6-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-C, 2-C, 3-D, 4-B, 5-A, 6-C, 7-A, 8-A, 9-D, 10-B.
- **Content scope:** Module 6 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 7 — Web APIs

### Lesson 1 — APIs, Endpoints, and Structured Requests

- **ID:** m7-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator understand what an AI service expects when a task says "call the API" instead of "open the website."
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "Introduction to web APIs" — supports APIs as constructs that abstract complexity, and browser vs third-party API categories](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction)
  2. [MDN, "Client-side web APIs" — supports third-party APIs as services not built into the browser that developers retrieve over the web](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs)
  3. [MDN Glossary, "REST" — supports REST as Representational State Transfer and HTTP APIs colloquially called RESTful](https://developer.mozilla.org/en-US/docs/Glossary/REST)
  4. [R. Fielding, "Architectural Styles and the Design of Network-based Software Architectures," Chapter 5 (2000) — original description of the REST architectural style](https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
  5. [RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — the current Internet Standard for JSON](https://www.rfc-editor.org/rfc/rfc8259)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Individual AI services' endpoint lists, versions, and documentation layouts change constantly and are deliberately not covered; the stable skill is reading any current documentation. The REST dissertation and RFC 8259 are fixed historical/standards documents.
- **Verify items:**
  - Confirm the MDN Learn API pages still resolve at these URLs; MDN reorganized its Learn section in 2024–2025.
  - Confirm the Fielding dissertation chapter 5 URL is still served by UC Irvine.
  - Confirm RFC 8259 remains the current JSON standard (check for a successor RFC before reprinting).

### Lesson 2 — Methods, Parameters, Headers, and Responses

- **ID:** m7-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets you read an API task sheet and know exactly which part of a request to change when a call fails.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "HTTP request methods" — supports GET/POST/PUT/PATCH/DELETE semantics, GET retrieving only, and safe/idempotent properties](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods)
  2. [MDN, "HTTP messages" — supports request and response structure: method, target, headers, body, and the status line](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
  3. [MDN, "What is a URL?" — supports query parameters as key/value pairs after ? joined by &](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL)
  4. [RFC 9110, "HTTP Semantics" (IETF, June 2022) — the current standard defining method semantics and status codes including 400/415](https://www.rfc-editor.org/rfc/rfc9110)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Method and header semantics are fixed by RFC 9110 (2022) and stable. Individual APIs' parameter names and endpoint layouts change constantly; always read the current documentation of the specific API you are evaluating.
- **Verify items:**
  - Confirm the MDN methods and messages pages still resolve at these URLs.
  - Confirm RFC 9110 remains the current HTTP Semantics standard.
  - Confirm every example call in this lesson still uses the simulated PracticeGrader endpoints and contains no real addresses or credentials.

### Lesson 3 — Read JSON Responses and API Documentation

- **ID:** m7-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets you extract scores, messages, and error details from an AI service's JSON answers and navigate its documentation without getting lost.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "Working with JSON" (Learn web development) — supports JSON as a lightweight data-interchange format, objects, arrays, and parsing rules](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)
  2. [RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — the Internet Standard defining JSON grammar, including no comments and no trailing commas](https://www.rfc-editor.org/rfc/rfc8259)
  3. [MDN, "HTTP messages" — supports the response body as the carrier of JSON data in API responses](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The JSON grammar (RFC 8259) is an Internet Standard and does not drift. Individual API documentation layouts and version structures vary and change; the reading order in this lesson is a method, not a description of one service.
- **Verify items:**
  - Confirm the MDN JSON lesson still resolves at this URL; MDN reorganized its Learn section in 2024–2025.
  - Confirm RFC 8259 remains the current JSON standard (check for a successor before reprinting).
  - Confirm all JSON examples in this lesson remain valid per RFC 8259 (no trailing commas, double quotes throughout).

### Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling

- **ID:** m7-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets you handle "unauthorized" and "too many requests" responses calmly, and keep credentials safe while you debug.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [MDN, "401 Unauthorized" — supports 401 as lacking valid authentication credentials and the WWW-Authenticate response header naming the expected scheme](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401)
  2. [MDN, "HTTP authentication" — supports the challenge-response framework and 403 Forbidden for valid credentials with inadequate access](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication)
  3. [MDN, "Authorization header" — supports the Authorization: <scheme> <credentials> syntax including the Bearer scheme](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization)
  4. [MDN, "429 Too Many Requests" — supports 429 as rate limiting with an optional Retry-After header](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
  5. [MDN, "Retry-After header" — supports Retry-After as delay-seconds or a date for 429 and 503 responses](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
  6. [RFC 6750, "The OAuth 2.0 Authorization Framework: Bearer Token Usage" (IETF, October 2012) — defines Bearer token usage in the Authorization header](https://www.rfc-editor.org/rfc/rfc6750)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Status codes, the Bearer scheme, and Retry-After are stable standards (RFC 9110 family, RFC 6750, RFC 6585). Individual services' rate-limit numbers, token formats, and error-body shapes change constantly; read each service's current documentation.
- **Verify items:**
  - Confirm the MDN status/header pages still resolve at these URLs.
  - Confirm RFC 6750 remains the current Bearer-token specification.
  - Confirm every credential shown in this lesson is the labeled placeholder SIMULATED-TOKEN and that no real or realistic-looking key value appears anywhere.

### Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500

- **ID:** m7-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises turning a wall of API error codes into a calm, evidence-based diagnosis that a service team can act on.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [MDN, "401 Unauthorized" — supports the credential-failure wave and the WWW-Authenticate header in the case log](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401)
  2. [MDN, "429 Too Many Requests" — supports the rate-limit wave and Retry-After behavior](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)
  3. [MDN, "500 Internal Server Error" — supports 500 as a generic server-side verdict and the practice of logging request references](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500)
  4. [MDN, "Retry-After header" — supports honoring the stated wait before resuming requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The status codes and headers in this case are stable standards. Real services' error bodies, reference-code formats, and rate-limit numbers vary; read the current documentation of the service you are evaluating.
- **Verify items:**
  - Confirm all log lines, reference codes, and credentials in this lesson remain clearly labeled as simulated.
  - Confirm the MDN status pages (401, 429, 500) still resolve at these URLs.

### Stage 4 — Capstone: Capstone: Read and Debug the PracticeGrader API

- **ID:** m7-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-C, 2-A, 3-B, 4-D, 5-C.
- **Content scope:** Module 7 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Web APIs Module Exam

- **ID:** m7-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-A, 2-A, 3-D, 4-B, 5-C, 6-B, 7-D, 8-C, 9-C, 10-B.
- **Content scope:** Module 7 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 8 — Data Formats AI Work Uses

### Lesson 1 — Structured Data, Tables, and CSV

- **ID:** m8-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator recognize the tabular formats that most evaluation datasets arrive in and predict where reading them can go wrong.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [RFC 4180, "Common Format and MIME Type for Comma-Separated Values (CSV) Files" (IETF, October 2005) — supports the record-per-line layout, optional header, equal field counts, quoting rules, spaces as field content, and the informational (non-standard) status](https://www.rfc-editor.org/rfc/rfc4180)
  2. [IANA Media Types registry — supports text/csv and application/json as registered media types with their defining references](https://www.iana.org/assignments/media-types/media-types.xhtml)
  3. [MDN Web Docs, "Media types (MIME types)" — supports media types as content labels used by browsers and servers, with text/csv as a text-type example](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the common CSV rules and the text/csv registration are stable since 2005. What changes is how individual spreadsheet and data tools display or export CSV (default delimiters, quoting habits); verify behavior in the tool you actually use.
- **Verify items:**
  - Confirm RFC 4180 remains the current CSV description at rfc-editor.org (Informational, October 2005). (Historical document, low risk.)
  - Confirm the IANA media types registry still lists text/csv referencing RFC 4180. (Registry page is large and regenerated often; search the page for text/csv.)
  - Confirm Notepad saving steps (Save as type: All Files) still match current Windows. (UI path can change.)

### Lesson 2 — JSON: Keys, Values, Objects, and Arrays

- **ID:** m8-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator read the JSON payloads that AI tools and APIs exchange and spot when one is malformed.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — supports JSON as lightweight, text-based, language-independent, derived from ECMAScript, and the six value types](https://www.rfc-editor.org/rfc/rfc8259)
  2. [MDN Web Docs, "Working with JSON" — supports the double-quote rule, no trailing commas, no comments, .json extension, application/json media type, and parse/stringify vocabulary](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON)
  3. [IANA Media Types registry — lists application/json with RFC 8259 as its reference](https://www.iana.org/assignments/media-types/media-types.xhtml)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the JSON grammar has been stable since RFC 8259 (2017). Tool-specific error message wording (line and position formats) varies; read the message, not memorized phrasing.
- **Verify items:**
  - Confirm RFC 8259 is still the current JSON specification at rfc-editor.org (it obsoletes RFC 7159; watch for any newer obsoleting document). (Low risk.)
  - Confirm the MDN Working with JSON page still lists the syntax restrictions used here. (MDN pages are reorganized occasionally.)

### Lesson 3 — JSONL, Text, Media, and Metadata

- **ID:** m8-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator tell dataset formats apart and find the descriptive information (metadata) that explains what a file is and where it came from.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [JSON Lines specification site (jsonlines.org) — supports the three requirements (UTF-8, valid JSON value per line, line-feed separator), the blank-line rule, the .jsonl extension, and the record-at-a-time purpose](https://jsonlines.org/)
  2. [MDN Web Docs, "Media types (MIME types)" — supports media types as content labels (text/csv, application/json, image/png) and the text-vs-binary distinction](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types)
  3. [IANA Media Types registry — supports the registered media types named in this lesson](https://www.iana.org/assignments/media-types/media-types.xhtml)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the JSON Lines rules and the media type registry structure are stable. Note that application/jsonl is not yet a formally registered media type — the format's own site says so; verify the registry before claiming otherwise.
  - Freshness note: File Explorer view and Properties wording can change between Windows versions; verify on your device.
- **Verify items:**
  - Confirm jsonlines.org still states the three requirements and the unstandardized media type note. (Community-maintained page.)
  - Confirm the File Explorer Details view and Properties steps on current Windows. (UI path can change.)

### Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy

- **ID:** m8-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This gives an evaluator the checklist that decides whether a dataset can be trusted before anyone spends hours evaluating against it.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [RFC 8259 (IETF, December 2017), Section 8.1 — supports that JSON text exchanged between systems MUST be encoded using UTF-8 and that implementations MUST NOT add a byte order mark](https://www.rfc-editor.org/rfc/rfc8259)
  2. [RFC 3629, "UTF-8, a transformation format of ISO 10646" (IETF, November 2003; Internet Standard STD 63) — supports UTF-8 as the standard character encoding](https://www.rfc-editor.org/rfc/rfc3629)
  3. [JSON Lines specification site — supports the UTF-8 requirement and the prohibition of a byte order mark in JSON Lines files](https://jsonlines.org/)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: UTF-8, the JSON encoding rule, and the JSONL rules are stable standards. What changes is how specific editors and tools label, detect, or convert encodings; verify in the tool you use.
  - Freshness note: privacy obligations depend on your organization's policies and applicable law, which vary and change; this lesson teaches the minimum-exposure habit, not legal rules — follow your workplace policy and ask when unsure.
- **Verify items:**
  - Confirm RFC 8259 Section 8.1 still requires UTF-8 for exchanged JSON and forbids a leading BOM. (Stable standard, low risk.)
  - Confirm jsonlines.org still requires UTF-8 and forbids a BOM. (Community page, low risk.)
  - Confirm the simulated Try it records contain only fictional values (the 555-0132 number is from the reserved fictional range).

### Lesson 5 — Case Study: An Evaluation Import Fails

- **ID:** m8-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the exact diagnostic routine an evaluator uses when a dataset import fails: evidence first, one cause at a time, then a reportable finding.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [RFC 8259 (IETF) — supports the JSON syntax rules used to diagnose the failing line (strict grammar, no trailing commas)](https://www.rfc-editor.org/rfc/rfc8259)
  2. [JSON Lines specification site — supports the JSONL expectations the simulated tool checks (UTF-8, valid JSON value per line)](https://jsonlines.org/)
  3. [RFC 4180 (IETF) — supports the CSV quoting rule used in the Try it simulation](https://www.rfc-editor.org/rfc/rfc4180)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the simulated tools (EvalLoader, ScoreSheet) and all file contents are invented and must stay labeled simulated. Real import tools change their error wording; the routine reads whatever the message actually says.
- **Verify items:**
  - Confirm every name, tool, file, and value in this lesson remains clearly labeled simulated.
  - Confirm the RFC 4180 and RFC 8259 rules cited in the worked example and Try it are unchanged. (Stable standards, low risk.)

### Stage 4 — Capstone: Capstone: Fix the Simulated Evaluation Import

- **ID:** m8-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-C, 2-A, 3-D, 4-D, 5-C.
- **Content scope:** Module 8 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Data Formats Module Exam

- **ID:** m8-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-D, 3-A, 4-D, 5-B, 6-C, 7-A, 8-B, 9-C, 10-B.
- **Content scope:** Module 8 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 9 — Accounts and Security Hygiene

### Lesson 1 — Accounts, Authentication, Passwords, and MFA

- **ID:** m9-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator keep the accounts used for evaluation work — email, portals, annotation tools — from becoming the weakest part of the job.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [CISA, "Use Strong Passwords" (Secure Our World) — supports long/random/unique passwords, password manager recommendation, and one strong passphrase for the manager itself](https://www.cisa.gov/secure-our-world/use-strong-passwords)
  2. [NIST SP 800-63B (Digital Identity Guidelines, SP 800-63-4) — supports 15-character minimum for single-factor passwords, no composition rules, no forced periodic changes, change on evidence of compromise, blocklists, and required allowance of password managers and paste](https://pages.nist.gov/800-63-4/sp800-63b.html)
  3. [CISA, "Require Multifactor Authentication" — supports the MFA strength ranking (security key strongest; authenticator app; biometrics; text/email weakest) and phishing-resistant MFA](https://www.cisa.gov/secure-our-world/require-multifactor-authentication)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: password and MFA guidance has shifted in recent years (length over complexity, no forced rotation) and could shift again; check NIST SP 800-63B and CISA before quoting numbers. The 15/8-character figures are from the current SP 800-63B.
  - Freshness note: account security settings pages move often; the exact location of MFA toggles varies by service — verify on the account itself.
  - Freshness note: the 1961 MIT CTSS password origin is a widely documented historical claim; the lesson text hedges it as "widely credited."
- **Verify items:**
  - Confirm NIST SP 800-63B (800-63-4) is still the current revision and still states the 15-character single-factor minimum, no composition rules, and no forced periodic changes. (Check pages.nist.gov for a newer revision.)
  - Confirm the CISA MFA page still ranks security keys above app-based codes above text/email. (Campaign pages are occasionally reorganized.)
  - Confirm the 1961 CTSS password history against a reliable source before any reprint. (Low risk, widely documented.)

### Lesson 2 — Recognize Phishing and Social Engineering

- **ID:** m9-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator spot and report the fake messages that target work accounts, instead of becoming the incident everyone else has to clean up.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [CISA, "Avoiding Social Engineering and Phishing Attacks" — supports the definitions (social engineering, phishing, vishing, smishing), the warning-sign list (sender address, generic greeting, spoofed links, spelling, attachments), and the if-you-are-a-victim steps](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)
  2. [FTC, "How To Recognize and Avoid Phishing Scams" — supports the urgency/problem storylines, verification through known contact details, reporting channels (APWG, 7726, ReportFraud.ftc.gov), and the response steps including IdentityTheft.gov](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)
  3. [CISA, "Recognize and Report Phishing" (Secure Our World) — supports urgency as a warning sign, verifying the sender address not just the name, and typing the known site address directly](https://www.cisa.gov/secure-our-world/recognize-and-report-phishing)
  4. [Microsoft Support, "Protect yourself from phishing" — supports reporting suspicious messages and never sharing passwords or verification codes](https://support.microsoft.com/en-us/windows/protect-yourself-from-phishing-0c7ea947-ba98-3bd9-7184-430e1f860a44)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: phishing lures change with the news, but the warning signs and verification habit are stable. Reporting addresses (reportphishing@apwg.org, 7726, ReportFraud.ftc.gov) are current as checked; reconfirm before printing.
  - Freshness note: browser and email apps change where the link preview and report buttons live; verify in your own apps.
- **Verify items:**
  - Confirm the FTC article is still live at this URL and still lists the same reporting channels. (FTC occasionally reorganizes consumer articles.)
  - Confirm the CISA social engineering page still lists the indicator categories used here. (Stable advisory page.)
  - Confirm the Microsoft support phishing page URL remains valid. (Support article IDs occasionally change.)

### Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi

- **ID:** m9-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator keep the laptop and phone that hold evaluation data from becoming easy physical or network targets.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [CISA, "Update Software" (Secure Our World) — supports the three steps (watch for notifications, install as soon as possible especially browsers and security software, turn on automatic updates) and the known-flaw reasoning](https://www.cisa.gov/secure-our-world/update-software)
  2. [CISA, "Securing Wireless Networks" — supports evil twin attacks, wireless sniffing, shoulder surfing, device theft and encryption, confirming hotspot names, disabling file sharing on public networks, WPA3 strongest / WPA2 minimum, and changing default router passwords](https://www.cisa.gov/news-events/news/securing-wireless-networks)
  3. [Microsoft Support, "Keyboard shortcuts in Windows" — supports Windows logo key + L as the lock shortcut](https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: update guidance and the lock shortcut are stable. Windows Settings paths (Windows Update, Sign-in options, network profile) move between versions; verify on your device.
  - Freshness note: Wi-Fi encryption generations evolve (WPA3 is current strongest per CISA); recheck the CISA wireless page before quoting a minimum.
- **Verify items:**
  - Confirm the Microsoft keyboard-shortcuts page still lists Windows logo key + L as "Lock your PC." (Stable, low risk.)
  - Confirm the CISA wireless page still recommends confirming hotspot names and WPA3/WPA2. (Stable advisory page.)
  - Confirm the Settings paths in Try it on a current Windows build. (UI paths can change.)

### Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets

- **ID:** m9-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator handle datasets, other people's information, and credentials so that one careless paste never becomes an incident report.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [NIST SP 800-63B (Digital Identity Guidelines, SP 800-63-4) — supports that subscribers are responsible for protecting their authentication secrets and not disclosing them, and the prohibition on prompting for knowledge-based answers](https://pages.nist.gov/800-63-4/sp800-63b.html)
  2. [FTC, "How To Recognize and Avoid Phishing Scams" — supports backing up computer and phone data as a basic protection, changing compromised passwords immediately, and IdentityTheft.gov for exposed personal information](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)
  3. [CISA, "Avoiding Social Engineering and Phishing Attacks" — supports not revealing personal or organizational information to unverified requesters and the report-and-change-password victim steps](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the handling rules here (minimum exposure, no shared credentials, revoke exposed secrets, backups) are durable. Legal and organizational data-handling requirements vary by place and employer and change over time; follow your own organization's policy and ask when unsure.
  - Freshness note: this lesson deliberately names no specific laws or vendors; those details date quickly and differ by jurisdiction.
- **Verify items:**
  - Confirm the NIST SP 800-63B page still contains the "subscribers are responsible for protecting their authentication secrets" language. (Current revision as checked.)
  - Confirm the FTC article still lists backups among its four protections. (Stable article, low risk.)
  - Confirm every example value in the lesson (emails, passwords, keys) is clearly fake or uses reserved example domains/ranges.

### Lesson 5 — Case Study: A Suspicious Sign-In and Attachment

- **ID:** m9-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the exact sequence an evaluator follows when a real security event lands mid-task: contain, verify, report, recover — in the right order.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [FTC, "How To Recognize and Avoid Phishing Scams" — supports verification through known contact details, the report-then-delete channels, the if-you-clicked steps (update and run security software, IdentityTheft.gov), and MFA as protection](https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams)
  2. [CISA, "Avoiding Social Engineering and Phishing Attacks" — supports reporting to the organization, immediately changing revealed passwords including reused copies, and watching for signs of identity theft](https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks)
  3. [Microsoft Support, "Protect yourself from phishing" — supports changing passwords after a phishing event and reporting suspicious messages through the provider](https://support.microsoft.com/en-us/windows/protect-yourself-from-phishing-0c7ea947-ba98-3bd9-7184-430e1f860a44)
  4. [NIST SP 800-63B — documents authentication fatigue (repeated prompts trains users to approve without checking), the basis for the deny-unexpected-prompts rule](https://pages.nist.gov/800-63-4/sp800-63b.html)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: the four-phase response and the reporting channels are stable guidance as checked. Specific reporting addresses and provider report-button locations change; reconfirm the FTC/CISA pages before reprinting.
  - Freshness note: all names, domains, times, and events in this lesson are simulated and must remain labeled as such.
- **Verify items:**
  - Confirm the FTC and CISA victim-step lists still match the phase-four actions. (Stable pages, low risk.)
  - Confirm the NIST SP 800-63B fatigue discussion still supports the deny-unexpected-prompts rule. (Current revision as checked.)
  - Confirm every address, domain, and value in the lesson is invented and labeled simulated.

### Stage 4 — Capstone: Capstone: Secure the Simulated Evaluator Week

- **ID:** m9-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-A, 4-D, 5-D.
- **Content scope:** Module 9 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Accounts and Security Hygiene Module Exam

- **ID:** m9-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-C, 3-D, 4-A, 5-B, 6-D, 7-C, 8-C, 9-A, 10-D.
- **Content scope:** Module 9 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 10 — Version Control Basics

### Lesson 1 — Versions, Repositories, and Why Git Exists

- **ID:** m10-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator work in teams that keep rubrics, prompt sets, and datasets in shared versioned folders without losing or overwriting each other's work.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Pro Git (official Git book), "About Version Control" — supports the definition of version control and the local / centralized / distributed generations, including the single point of failure of centralized systems and every clone being a full backup](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
  2. [Pro Git (official Git book), "A Short History of Git" — supports 1991–2002 patch workflows, BitKeeper adoption in 2002, the 2005 split, Linus Torvalds, and Git's design goals](https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The history and definitions in this lesson are stable facts. Tool market share and hosting services change over time; the durable skill is the vocabulary, not which website is popular this year.
- **Verify items:**
  - Confirm the Pro Git "About Version Control" chapter still defines version control and the three generations as quoted. (Stable book text, low risk.)
  - Confirm the Pro Git "A Short History of Git" chapter still gives the 2002 BitKeeper adoption, the 2005 split, and the five design goals. (Stable book text, low risk.)

### Lesson 2 — Commits, Diffs, Branches, and Merges

- **ID:** m10-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator read a project's recorded history — who changed a rubric line, what exactly changed, and how a proposed change gets merged — instead of guessing from filenames.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Pro Git (official Git book), "Recording Changes to the Repository" — supports the tracked/untracked file lifecycle, staging, git status, diffs showing exact added and removed lines, and commit metadata including the checksum ID](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)
  2. [Pro Git (official Git book), "Branches in a Nutshell" — supports commits as snapshots chained to parents, a branch as a lightweight movable pointer, and HEAD as the current-branch pointer](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
  3. [Pro Git (official Git book), "Basic Branching and Merging" — supports fast-forward merges, merge commits joining diverged lines, and merge conflicts requiring human resolution](https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: These Git concepts are stable. One naming detail changes with time and tools: the default branch name (main on GitHub since 2020; master in older material). Check a repository's actual default branch name rather than assuming.
- **Verify items:**
  - Confirm the three Pro Git chapters still support the lifecycle, snapshot, branch-pointer, and merge-conflict descriptions. (Stable book text, low risk.)
  - Confirm this lesson still avoids presenting commands as required learner actions; the module is conceptual per the plan.

### Lesson 3 — GitHub Concepts: Remotes, Issues, and Pull Requests

- **ID:** m10-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator follow how a team's shared repository is updated and reviewed — where proposed rubric changes are discussed before they become official.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [GitHub Docs, "About remote repositories" — supports remote as the URL where code is stored, origin as the conventional default name, and clone / push / pull behavior including full-history copies](https://docs.github.com/en/get-started/git-basics/about-remote-repositories)
  2. [GitHub Docs, "About issues" — supports issues for tracking bug reports, features, ideas, and tasks, with labels, assignees, comments, and references between issues and pull requests](https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues)
  3. [GitHub Docs, "About pull requests" — supports the pull request as a proposal to merge, the conversation / commits / Files changed tabs, merge status blockers, and draft pull requests](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: GitHub's interface layout and tab names can change. The stable ideas are the remote/clone/push/pull actions and the issue / pull request roles; verify current page layouts against GitHub Docs before quoting them.
- **Verify items:**
  - Confirm the three GitHub Docs pages still describe remotes, issues, and pull requests as summarized here. (Docs reorganize occasionally; update deep links if moved.)
  - Confirm the lesson still requires no account, no real repository, and no live action, per the plan for Module 10.

### Lesson 4 — Review Changes, Restore Safely, and Avoid Sharing Secrets

- **ID:** m10-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This keeps an evaluator from accidentally publishing a password or key into a shared repository, and shows how to recover when a file is wrongly changed.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Git reference documentation, gitignore — supports .gitignore as patterns for intentionally untracked files, and that already-tracked files are not affected](https://git-scm.com/docs/gitignore)
  2. [GitHub Docs, "Ignoring files" — supports committing .gitignore so all collaborators share the rules, and untracking a previously committed file before ignoring it](https://docs.github.com/en/get-started/git-basics/ignoring-files)
  3. [GitHub Docs, "Removing sensitive data from a repository" — supports rotate/revoke first, that a new commit does not remove the secret from history, history-rewrite side effects (changed commit hashes, clone coordination), and the prevention tips (avoid catch-all adds, review the staged diff)](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
  4. [GitHub Docs, "About secret scanning" — supports automatic scanning of repository history for hardcoded credentials and immediate rotation of detected secrets](https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning)
  5. [Git reference documentation, git-restore — supports restoring working-tree files from a recorded source such as the last commit or the staging area](https://git-scm.com/docs/git-restore)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The concepts (review before commit, rotation first, ignore rules, rewrite side effects) are stable. Specific tool names, flags, and hosting features evolve; verify current official documentation before performing any real cleanup, and always involve the repository's owners.
- **Verify items:**
  - Confirm GitHub's sensitive-data page still leads with revoke/rotate and still lists the history-rewrite side effects. (Page is updated periodically.)
  - Confirm the secret-scanning page still describes scanning the full Git history and alerting on exposed credentials.
  - Confirm every credential-shaped value in this lesson is an obvious invented placeholder and that none resembles a real token format.

### Lesson 5 — Case Study: Find Why an Evaluation Rubric Changed

- **ID:** m10-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the real evaluator task of tracing a surprising change in a shared artifact to the exact commit, diff, and review discussion that explain it.
- **Quick checks:** 3; **key terms:** 5; **recall cards:** 4
- **Sources:**
  1. [Pro Git (official Git book), "Viewing the Commit History" — supports history listing commits newest first with checksum, author, date, and message; limiting history to one file's path; and showing each commit's patch (diff)](https://git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History)
  2. [GitHub Docs, "About pull requests" — supports PRs as the reviewable record around a change, including description, commits, and the Files changed diff tab](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests)
  3. [GitHub Docs, "About issues" — supports issues as the preserved record of why work was requested, with references between issues and pull requests](https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The investigation routine is stable. Hosting-site page layouts and command details can change; verify against current documentation before performing a real investigation, and confirm every scenario element in this lesson remains clearly labeled simulated.
- **Verify items:**
  - Confirm the Pro Git history chapter still documents path-limited history and per-commit patch display. (Stable book text, low risk.)
  - Confirm the two GitHub Docs pages still support PR/issue roles as described. (Docs reorganize occasionally; update deep links if moved.)
  - Confirm all names, commits, PRs, and issues in the lesson are invented and labeled simulated.

### Stage 4 — Capstone: Capstone: Investigate the Rubric Change

- **ID:** m10-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-B, 2-D, 3-A, 4-D, 5-C.
- **Content scope:** Module 10 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Version Control Basics Module Exam

- **ID:** m10-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-A, 2-D, 3-B, 4-C, 5-A, 6-B, 7-D, 8-B, 9-D, 10-B.
- **Content scope:** Module 10 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Module 11 — Cloud and AI Services Basics

### Lesson 1 — Cloud Computing and AI Services

- **ID:** m11-l1
- **Stage:** Introduction to Fundamentals
- **Time:** 12 minutes
- **Relevance sentence:** This helps an evaluator understand what it means when a task says "the model runs as a cloud service" and why that is different from running it on your own laptop.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [NIST Special Publication 800-145, "The NIST Definition of Cloud Computing" (September 2011, Mell and Grance) — supports the definition, five essential characteristics, three service models, and four deployment models](https://csrc.nist.gov/pubs/sp/800/145/final)
  2. [Encyclopaedia Britannica, "Cloud computing" — supports the history: 1960s–70s mainframe time-sharing, Parkhill's 1966 The Challenge of the Computer Utility, late-1990s application service providers, the term's popularization around 2008, and early pioneers](https://www.britannica.com/technology/cloud-computing)
  3. [Microsoft Azure, "What Is Cloud Computing?" — supports the practical benefits framing: on-demand self-service provisioning, elastic global scale, and shifting away from owning onsite datacenters](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The NIST definition (2011) and the history are stable. Provider offerings and marketing terms change constantly; the durable skill is classifying any offering with the NIST vocabulary rather than memorizing product names.
- **Verify items:**
  - Confirm the NIST SP 800-145 page still states the definition, five characteristics, three service models, and four deployment models. (Archival standard, very low risk.)
  - Confirm the Britannica article still carries the time-sharing, Parkhill, ASP, and ~2008 history claims. (Encyclopedia entries are revised occasionally.)

### Lesson 2 — Local versus Cloud Compute and Storage

- **ID:** m11-l2
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator give an honest, evidence-based answer to "should this evaluation run on our laptop or as a cloud service?"
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn training module, "Describe cloud computing" — supports the shared responsibility model, cloud deployment models, and the consumption-based model (module learning objectives verified)](https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/)
  2. [Microsoft Azure, "What Is Cloud Computing?" — supports on-demand self-service provisioning and elastic scale as practical cloud benefits](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing)
  3. [NIST SP 800-145 — supports measured service and rapid elasticity as defining cloud characteristics used in the cost-shape and capacity comparison](https://csrc.nist.gov/pubs/sp/800/145/final)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The comparison framework and shared-responsibility concept are stable. This lesson deliberately contains no prices and no product recommendations; keep it that way when editing, and verify any provider-specific claim against that provider's current documentation.
- **Verify items:**
  - Confirm the Microsoft Learn module still lists shared responsibility and the consumption-based model among its objectives. (Training modules are updated periodically.)
  - Confirm the lesson still contains zero price figures and zero product recommendations.

### Lesson 3 — Model Hosting, Inference APIs, and Service Configuration

- **ID:** m11-l3
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This lets an evaluator describe precisely how a cloud AI service is wired — endpoint, deployment, key, configuration — which is exactly what incident reports and test plans need.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, "Endpoints for Microsoft Foundry Models" — supports deployments as named aliases pinning model name, version, capacity, content filtering, and rate limiting; endpoint URL structure; switching models without code changes; API-key weaknesses (full access, hard to scope, manual rotation) and the keyless Microsoft Entra ID recommendation](https://learn.microsoft.com/en-us/azure/ai-foundry/model-inference/concepts/endpoints)
  2. [NIST SP 800-145 — supports the on-demand, measured-service framing that hosted model APIs inherit as cloud services](https://csrc.nist.gov/pubs/sp/800/145/final)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Provider consoles, endpoint formats, and authentication options change frequently. The durable concepts — endpoint, deployment, credential, configuration — are stable; verify any specific URL format or console path against the provider's current documentation before relying on it.
- **Verify items:**
  - Confirm the Microsoft Learn endpoints page still describes deployments, endpoint URLs, key weaknesses, and keyless authentication as summarized. (Azure AI docs are renamed and reorganized periodically; update the link if moved.)
  - Confirm the lesson names no real endpoints, keys, or live services, and makes no product recommendation.

### Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling

- **ID:** m11-l4
- **Stage:** Core Methodologies
- **Time:** 12 minutes
- **Relevance sentence:** This keeps an evaluator's cloud-based work from failing silently — hitting a quota mid-batch, blowing a budget, or sending data somewhere it should not go.
- **Quick checks:** 3; **key terms:** 7; **recall cards:** 5
- **Sources:**
  1. [Microsoft Learn, "Quotas overview - Azure Quotas" — supports quotas as assigned countable limits per subscription, their purpose of protecting against misconfigured deployments and mistaken consumption, adjustable versus non-adjustable quotas, and usage alerts](https://learn.microsoft.com/en-us/azure/quotas/quotas-overview)
  2. [Microsoft Learn training module, "Describe cost management in Azure" — supports estimating, tracking, and managing costs, pricing estimation tools, cost management tooling, and tags (module learning objectives verified; this lesson deliberately quotes no prices)](https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/)
  3. [Microsoft Azure, "Choose the Right Azure Region for You" (geographies) — supports the existence of geographies containing many named regions worldwide, the basis for region choice and data residency discussions](https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/)
  4. [Microsoft Learn, "Reliability in Azure" — supports reliability as resilient plus recoverable, expected failure types, availability zones, multi-region failover, SLAs as published commitments, and reliability following shared responsibility](https://learn.microsoft.com/en-us/azure/reliability/overview)
  5. [Microsoft Trust Center, "Data Location" — supports data residency as the geographic location where data is stored at rest and the existence of rules governing storage location and cross-border transfer](https://www.microsoft.com/en-us/trust-center/privacy/data-location)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: Quota names, portal paths, region lists, and SLA details change frequently, and prices are deliberately absent from this lesson. The durable skills — check quota, watch usage, verify region and residency, read the SLA and status page — are stable; verify all specifics against the provider's current documentation before acting.
- **Verify items:**
  - Confirm the Azure quotas page still states the protective purpose and adjustable/non-adjustable distinction. (Docs update periodically.)
  - Confirm the Azure reliability overview still frames reliability as resilient plus recoverable under shared responsibility with published SLAs.
  - Confirm the Trust Center page still defines data residency as the geographic location of data at rest.
  - Confirm the lesson contains no price figures and no provider recommendation.

### Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup

- **ID:** m11-l5
- **Stage:** Advanced Techniques
- **Time:** 15 minutes
- **Relevance sentence:** This practises the full evaluator workflow on cloud AI services: choose a defensible setup from evidence, record it precisely, and diagnose failures from operational evidence before blaming the model.
- **Quick checks:** 3; **key terms:** 6; **recall cards:** 4
- **Sources:**
  1. [Microsoft Learn, "Endpoints for Microsoft Foundry Models" — supports the deployment/credential/configuration vocabulary used in the setup record and the key-rotation reality of API-key authentication](https://learn.microsoft.com/en-us/azure/ai-foundry/model-inference/concepts/endpoints)
  2. [Microsoft Learn, "Quotas overview - Azure Quotas" — supports quota-driven throttling, reviewed increases, and usage alerts as the fix direction for stalled batches](https://learn.microsoft.com/en-us/azure/quotas/quotas-overview)
  3. [Microsoft Learn, "Reliability in Azure" — supports checking provider status/SLA commitments and expecting occasional service degradations as normal operational events](https://learn.microsoft.com/en-us/azure/reliability/overview)
  4. [Microsoft Trust Center, "Data Location" — supports data residency constraining where personal data may be stored and processed](https://www.microsoft.com/en-us/trust-center/privacy/data-location)
- **Last checked:** October 2026
- **Freshness notes:**
  - Freshness note: The choice framework, setup record, and triage checklist are stable. Provider consoles, quota names, and status-page locations change; verify against current provider documentation before acting on a real service, and confirm every element of this lesson remains clearly labeled simulated.
- **Verify items:**
  - Confirm the cited Microsoft Learn pages still support the deployment, quota, and reliability claims used in the case. (Docs reorganize periodically; update links if moved.)
  - Confirm all endpoints, keys, names, limits, and events in this lesson are invented and labeled simulated.
  - Confirm no error-code teaching exceeds what earlier modules established; codes are described by meaning (access, limit), not by numerology.

### Stage 4 — Capstone: Capstone: Choose, Record, and Diagnose the Evaluation Setup

- **ID:** m11-capstone
- **Time:** 15 minutes
- **Format:** 5 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-A, 2-C, 3-D, 4-C, 5-D.
- **Content scope:** Module 11 Lessons 1–5 only; no new factual claims are required.
- **Simulation:** Practice scenario details are explicitly labeled simulated; no real product, account, service, or dataset is required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

### Stage 4 — Module exam: Cloud and AI Services Basics Module Exam

- **ID:** m11-exam
- **Time:** 10 minutes
- **Format:** 10 four-option questions; automated scoring; 80% pass mark.
- **Answer key:** 1-A, 2-C, 3-B, 4-D, 5-A, 6-C, 7-B, 8-A, 9-D, 10-B.
- **Content scope:** Module 11 Lessons 1–5 only; no new factual claims are required.
- **Review behavior:** Every wrong option uses its explicit lesson target list and queues those lessons plus their recall cards; correct options have empty target lists.

## Course-level assessments — separate from module stages

### Offline Course Capstone: Evaluate an AI Tool Setup

- **ID:** course-capstone
- **Time:** 20 minutes
- **Format:** 11 four-option questions; automated scoring; saved attempt history; 80% pass mark.
- **Answer key:** 1-C, 2-A, 3-D, 4-B, 5-D, 6-A, 7-C, 8-B, 9-D, 10-A, 11-C.
- **Balance:** One task per module across Modules 1–11.
- **Content scope:** Lessons across the complete fixed course path; no new facts are introduced.
- **Offline simulation:** The complete scenario and all tasks are bundled locally and labeled simulated. No network, account, real service, credential, or external file is required.
- **Review behavior:** Every wrong option links and queues the exact lesson or lessons named in its explanation, including multi-lesson targets.

### Final Course Exam

- **ID:** course-final-exam
- **Time:** 25 minutes
- **Format:** 22 four-option questions; automated scoring; saved attempt history; 80% pass mark.
- **Answer key:** 1-B, 2-D, 3-C, 4-A, 5-D, 6-B, 7-C, 8-A, 9-D, 10-B, 11-A, 12-C, 13-D, 14-C, 15-A, 16-B, 17-D, 18-C, 19-A, 20-D, 21-B, 22-C.
- **Balance:** Two questions per module across Modules 1–11.
- **Content scope:** Lessons across the complete fixed course path; no new facts are introduced.
- **Review behavior:** Every wrong option links and queues the exact lesson or lessons named in its explanation, including multi-lesson targets.

## Cross-cutting checks

- Every lesson contains the ten required sections in the approved order: Goal; Why it matters for AI work; Plain explanation; Real-world analogy; Worked example; Try it; Common mistakes; Quick check; Key terms; Recall cards.
- Every first lesson includes its brief relevant history inside the lesson; there are no standalone history lessons and no course-level Stage 1–4 grouping.
- Every lesson has an honest entry-level AI evaluator/HAI relevance sentence, a 10–15-minute estimate, official sources, a last-checked date, freshness notes, and Verify items.
- Verified totals: 55 lessons; 165 formative quick checks; 264 recall cards; 24 assessments; 363 scored questions overall.
- Stage 1 and Stage 2 wrong answers stay on their current formative lesson. Stage 3 and Stage 4 wrong answers use selected-option exact targets; correct options do not queue review.
- The pass mark is 80% for every module capstone, module exam, the course capstone, and the final exam. Scoring compares the unrounded ratio with the pass mark.
- No real credentials, API keys, secret values, paid services, live API calls, prices, current product recommendations, or performance multipliers are included.
- Independent internal review results are recorded in the final delivery audit. Internal review is not represented as user approval.
