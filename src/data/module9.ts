import type { Assessment, Lesson } from '@/types/learning'

// Module 9 — Accounts and Security Hygiene.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// Educational account content only: this app has no accounts, and nothing here
// asks the learner to create one. All names, emails, codes, and scenarios are
// labeled simulations. No real credentials or secrets appear in this module.

export const lessons: Lesson[] = [
  {
    id: 'm9-l1',
    number: 1,
    title: 'Accounts, Authentication, Passwords, and MFA',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator keep the accounts used for evaluation work — email, portals, annotation tools — from becoming the weakest part of the job.',
    goal: 'By the end of this lesson you can explain what an account and authentication are, state the current official guidance on strong passwords, and describe what multi-factor authentication adds.',
    why: 'Nearly every task an evaluator touches sits behind an account. Stolen or guessed passwords are one of the most common ways work accounts get taken over, and a compromised evaluator account can expose other people\'s data, not just yours. The good news: a few current habits — long unique passwords, a password manager, and MFA — block the everyday attacks.',
    explanation: [
      'An account is a service\'s record of who you are plus everything stored under that identity: email, files, evaluation history, settings. Authentication is the act of proving you are the account\'s owner when you sign in. Security people describe three categories of proof, called factors: something you know (a password or PIN), something you have (your phone, an authenticator app, a security key), and something you are (a fingerprint or face scan).',
      'Current password guidance from NIST (the US National Institute of Standards and Technology, publication SP 800-63B) surprised many people when it landed: length matters more than symbol-soup complexity. Services must allow long passwords (at least 64 characters), must not impose composition rules like forced symbols, must screen new passwords against lists of common or breached passwords, and must not force periodic changes — a change is required only when there is evidence of compromise. For passwords used alone, NIST requires a minimum of 15 characters. CISA\'s advice for the public matches the spirit: make every password long, random, and unique — a different one for every account — and use a password manager to generate and store them, since no one can memorize dozens of long random passwords. You remember one strong passphrase for the manager itself.',
      'Why unique matters: when any one service is breached, attackers try the leaked password on your other accounts (this is called credential stuffing). Reuse turns one breach into many takeovers. Uniqueness contains the damage to one account.',
      'Multi-factor authentication (MFA) means signing in needs two or more factors — for example a password plus a code from your phone. Even if a password is stolen, the attacker still lacks the second factor. CISA ranks the common methods from strongest to weakest: a physical security key is the strongest and resists phishing; an authenticator app with number matching or one-time codes is strong; biometrics on your own device are convenient and usually combined with another method; text or email codes are the weakest but still far better than a password alone. Turn on MFA everywhere it is offered, starting with email, because email is the key that resets every other account.',
      'A brief authentication history. Passwords on computers date to 1961, when MIT\'s Compatible Time-Sharing System gave each user a personal password so several people could share one machine — widely credited as the first computer password system. The weaknesses appeared almost immediately: as early as 1962, users found ways to obtain each other\'s passwords on that same system. For decades the password was the only lock on most accounts; as breaches grew, services added the second factor — codes, apps, keys — which is why MFA is now standard advice rather than an expert option.',
    ],
    analogy:
      'Think of your accounts as rooms in a building you work in. The password is the key to each door. Using the same key for every door is convenient until one copy of that key is photographed at the copy shop — now every room is open. A password manager is the secure key cabinet that cuts a unique, complicated key for every door and remembers them all, so you only carry the cabinet\'s own key. MFA is the front desk guard who, after your key turns, also asks for your staff badge: a photographed key alone no longer opens anything.',
    workedExample: {
      title: 'Step by step — judging a simulated account setup',
      steps: [
        'Situation (simulated, invented for practice): A new evaluator lists their setup: email account with a short reused password and no MFA; evaluation portal account with the same password; phone with an authenticator app installed but not enabled anywhere.',
        'Check the password practice: short plus reused fails both halves of the guidance — not long, not unique. One breach of either service exposes both accounts.',
        'Check the second factor: an installed-but-disabled authenticator app adds nothing; MFA only counts when it is turned on for the account.',
        'Prioritize: email first. Whoever controls your email can use "forgot password" to reset the portal account, so email gets the longest unique password and MFA first.',
        'Recommend, in order: turn on MFA for email (authenticator app or stronger); replace the email password with a long unique one from a password manager; repeat for the portal; store recovery codes somewhere safe offline.',
        'Conclusion you can report: "Risk found: credential reuse across email and portal, no MFA enabled. Fix direction: password manager with unique long passwords, MFA on email first, then the portal."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — audit your own setup (no changes forced)',
      steps: [
        'On paper, list your three most important personal accounts (for example: email, phone account, banking). You are auditing, not changing anything yet.',
        'For each account, answer from memory: is the password unique (used nowhere else)? Is it long? Is MFA turned on?',
        'Sign in to one account you own and find its security settings page (often under Settings → Security or Privacy). Check whether MFA or two-step verification is offered, and whether it is on. Interface wording varies by service; verify on the account itself.',
        'If MFA is offered and off, consider turning it on now using an authenticator app — this is a security improvement, and the app\'s own instructions walk you through it. If you need to install an app, use your phone\'s official app store.',
        'Do not write any actual password down for this exercise, and do not share your answers. The audit habit is the skill.',
      ],
    },
    mistakes: [
      'Reusing one password across accounts. One breach then unlocks every account that shares it.',
      'Believing symbol tricks beat length. Current guidance favors long passwords; forced composition rules and forced periodic changes are no longer recommended.',
      'Treating installing an authenticator app as enabling MFA. MFA protects an account only after it is turned on for that account.',
      'Skipping MFA on email. Email resets every other account, so it is the highest-value target you own.',
      'Writing passwords in a plain text file or notes app. Use a password manager, which is built and audited for this job.',
      'Approving MFA prompts you did not trigger. An unexpected prompt can mean someone has your password; deny it, change the password, and report.',
    ],
    quickCheck: [
      {
        id: 'm9-l1-q1',
        prompt: 'What is multi-factor authentication (MFA)?',
        options: [
          'Using two passwords on the same account.',
          'Signing in from two different devices.',
          'Requiring two or more factors of different types — for example a password plus a code from your phone — before access is granted.',
          'Changing your password every month.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Two passwords are two copies of the same factor type (something you know); MFA requires different factor types.',
          'Wrong. The device you sign in from is not a proof of identity by itself; factors are know, have, and are.',
          'Correct. A stolen password alone no longer opens the account when a second factor is required.',
          'Wrong. Forced periodic changes are no longer recommended; change on evidence of compromise instead.',
        ],
        reviewLessonId: 'm9-l1',
      },
      {
        id: 'm9-l1-q2',
        prompt: 'Which password practice matches current NIST and CISA guidance?',
        options: [
          'A short password with symbols, changed every 30 days, used on all accounts.',
          'A long, unique password per account, generated and stored by a password manager, changed only when there is evidence of compromise.',
          'One medium password for important accounts and one for unimportant ones.',
          'A dictionary word with the first letter capitalized and a number at the end.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. That bundles three outdated habits: composition tricks, forced periodic changes, and reuse.',
          'Correct. Length, uniqueness, a password manager, and no forced rotation — the current official position.',
          'Wrong. Two passwords reused across many accounts still turn one breach into many takeovers; every account needs its own.',
          'Wrong. Predictable word-plus-number patterns appear in the common-password lists that services screen against and attackers try first.',
        ],
        reviewLessonId: 'm9-l1',
      },
      {
        id: 'm9-l1-q3',
        prompt: 'Why does CISA say to secure your email account first?',
      options: [
          'Because email accounts are the newest kind of account.',
          'Because whoever controls your email can use password-reset links to take over your other accounts.',
          'Because email providers never suffer breaches.',
          'Because email is the only account that supports MFA.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Email is one of the oldest account types; age is not the reason.',
          'Correct. Email is the recovery path for nearly everything else, so it is the highest-value target.',
          'Wrong. Any provider can be breached; that is exactly why unique passwords and MFA matter.',
          'Wrong. MFA is offered on most account types; email is prioritized for its reset power, not exclusivity.',
        ],
        reviewLessonId: 'm9-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Account',
        definition: 'A service\'s record of your identity plus everything stored under it.',
      },
      {
        term: 'Authentication',
        definition: 'Proving you are an account\'s owner when you sign in.',
      },
      {
        term: 'Authentication factor',
        definition: 'A category of proof: something you know, something you have, or something you are.',
      },
      {
        term: 'Multi-factor authentication (MFA)',
        definition: 'Requiring two or more factors before access is granted, so a stolen password alone is not enough.',
      },
      {
        term: 'Credential stuffing',
        definition: 'Trying a password leaked from one service on a person\'s other accounts; the reason reuse is dangerous.',
      },
      {
        term: 'Password manager',
        definition: 'A program that generates, stores, and fills in a long unique password for every account.',
      },
      {
        term: 'Phishing-resistant MFA',
        definition: 'MFA methods such as physical security keys that cannot easily be tricked by fake sign-in pages; CISA\'s strongest category.',
      },
    ],
    recallCards: [
      {
        id: 'M9L1-RC1',
        front: 'What are the three categories of authentication factor?',
        back: 'Something you know (password/PIN), something you have (phone, app, security key), something you are (fingerprint, face).',
      },
      {
        id: 'M9L1-RC2',
        front: 'Summarize current NIST/CISA password guidance in four words or habits.',
        back: 'Long, unique per account, password manager, no forced periodic changes (change on evidence of compromise).',
      },
      {
        id: 'M9L1-RC3',
        front: 'Why is password reuse so dangerous?',
        back: 'A breach of one service lets attackers try the same password everywhere (credential stuffing), turning one leak into many takeovers.',
      },
      {
        id: 'M9L1-RC4',
        front: 'Rank the common MFA methods from strongest to weakest per CISA.',
        back: 'Security key; authenticator app (number matching or one-time code); biometrics (combined with another method); text or email code (weakest, still better than none).',
      },
      {
        id: 'M9L1-RC5',
        front: 'Why secure your email account first?',
        back: 'Email receives password-reset links for your other accounts, so controlling it lets an attacker reset everything else.',
      },
    ],
    sources: [
      {
        title:
          'CISA, "Use Strong Passwords" (Secure Our World) — supports long/random/unique passwords, password manager recommendation, and one strong passphrase for the manager itself',
        url: 'https://www.cisa.gov/secure-our-world/use-strong-passwords',
      },
      {
        title:
          'NIST SP 800-63B (Digital Identity Guidelines, SP 800-63-4) — supports 15-character minimum for single-factor passwords, no composition rules, no forced periodic changes, change on evidence of compromise, blocklists, and required allowance of password managers and paste',
        url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
      },
      {
        title:
          'CISA, "Require Multifactor Authentication" — supports the MFA strength ranking (security key strongest; authenticator app; biometrics; text/email weakest) and phishing-resistant MFA',
        url: 'https://www.cisa.gov/secure-our-world/require-multifactor-authentication',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: password and MFA guidance has shifted in recent years (length over complexity, no forced rotation) and could shift again; check NIST SP 800-63B and CISA before quoting numbers. The 15/8-character figures are from the current SP 800-63B.',
      'Freshness note: account security settings pages move often; the exact location of MFA toggles varies by service — verify on the account itself.',
      'Freshness note: the 1961 MIT CTSS password origin is a widely documented historical claim; the lesson text hedges it as "widely credited."',
    ],
    verifyItems: [
      'Confirm NIST SP 800-63B (800-63-4) is still the current revision and still states the 15-character single-factor minimum, no composition rules, and no forced periodic changes. (Check pages.nist.gov for a newer revision.)',
      'Confirm the CISA MFA page still ranks security keys above app-based codes above text/email. (Campaign pages are occasionally reorganized.)',
      'Confirm the 1961 CTSS password history against a reliable source before any reprint. (Low risk, widely documented.)',
    ],
  },
  {
    id: 'm9-l2',
    number: 2,
    title: 'Recognize Phishing and Social Engineering',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator spot and report the fake messages that target work accounts, instead of becoming the incident everyone else has to clean up.',
    goal: 'By the end of this lesson you can define phishing and social engineering, list the common warning signs, and state what to do when a message looks suspicious — including where to report it.',
    why: 'Phishing is the everyday attack against people doing evaluation work: a fake portal email, a fake "dataset delivery" attachment, a text about a suspended account. The messages are designed to look routine. Recognizing them is a judgment skill, and CISA counts "recognize and report phishing" as one of the four habits that keep anyone safer online.',
    explanation: [
      'Social engineering is attacking people instead of machines: an attacker uses conversation, trust, and pressure to get information or access. Phishing is the most common form — messages that pose as a trustworthy organization to make you reveal information, sign in on a fake page, or open a malicious attachment. Variants have names: smishing is phishing by text message; vishing is phishing by voice call. Attackers routinely time campaigns around current events, holidays, tax season, and disasters, because urgency and relevance lower your guard.',
      'The reliable warning signs, drawn from CISA and the FTC: an unexpected message that creates urgency or fear (account suspended, payment failed, you must act now); a generic greeting like "Dear Customer" instead of your name; a sender address that imitates a real one with small changes (swapped letters, a different domain ending); links whose real destination does not match their text — on a laptop you can hover over a link to preview where it actually goes; spelling and layout that are slightly off; and unsolicited attachments, especially ones you must open to "view details." Any one sign is reason to slow down; several together mean stop.',
      'The defense habit is verification through a channel you already trust. Do not use the phone number or link inside the suspicious message. If the message claims to be your bank, your employer, or a delivery company, contact that organization through the website or number you already know is real — type the address yourself or use your saved bookmark. Legitimate organizations do not email or text you links to update payment details or passwords.',
      'If you think a message is phishing: report it, then delete it. Report phishing emails to your email provider\'s report function, forward them to the Anti-Phishing Working Group (reportphishing@apwg.org), forward phishing texts to 7726 (SPAM), and report the attempt to the FTC at ReportFraud.ftc.gov. At work, also tell your IT or security contact — your report can protect every colleague who received the same message.',
      'If you already clicked or entered information, speed matters more than embarrassment: change the password on the affected account immediately (and on every account where you reused it), turn on MFA if it is off, run your security software\'s scan, tell your organization\'s IT contact, watch the account for activity you did not make, and if financial or identity information was involved, go to IdentityTheft.gov for the specific recovery steps.',
    ],
    analogy:
      'Phishing is a con artist in a borrowed uniform knocking on your door. The uniform looks right, the story is urgent — "your meter is overdue, I must come in now" — but the badge number does not check out and the van is unmarked. You would not argue with the con artist or peek at the papers they wave; you would close the door and phone the utility company using the number on your last bill, not the number the visitor hands you. Reporting the attempt to the building manager protects the neighbor who gets the next knock.',
    workedExample: {
      title: 'Step by step — dissecting a simulated phishing email',
      steps: [
        'Situation (simulated, invented for practice — all names and addresses are fake): An email arrives addressed "Dear Evaluator" from "EvalPortal Support <alerts@evalp0rtal-example.net>" with the subject "URGENT: your evaluator account is suspended" and a button labeled "Sign in to restore access."',
        'Sign one — urgency: the subject manufactures panic and a deadline. Real providers rarely suspend accounts by surprise email.',
        'Sign two — generic greeting: "Dear Evaluator" instead of your name, though a real portal knows it.',
        'Sign three — sender address: the domain imitates a real one with a zero for the letter o and an unexpected ending; the display name says Support but the address tells the truth.',
        'Sign four — link mismatch: hovering over the button (laptop) shows an address unrelated to the real portal domain.',
        'Action taken: no click, no reply. Verify by opening a fresh browser tab and signing in to the portal through the known address — the account is fine, which confirms the email was fake. Report the message (provider report button, forward to reportphishing@apwg.org, notify the team\'s IT contact), then delete it.',
        'Reportable sentence: "Received a phishing email impersonating the evaluation portal; identified by urgency, generic greeting, spoofed sender domain, and mismatched link; verified the real account was unaffected via the known site; reported and deleted."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — find the signs',
      steps: [
        'This is a labeled in-app simulation. The message below is invented; every name and address is fake.',
        'Simulated text message: "DeliverCo: your package could not be delivered. Confirm your address within 2 hours or it returns to sender: deliverco-tracking-example.info/confirm"',
        'On paper, list every warning sign you can find. Hint: there are at least four.',
        'Compare with this list: unexpected message; artificial deadline (2 hours); a link whose domain is not the real company\'s; a request to act through the message instead of the official app or site.',
        'Now write the correct response in one sentence: do not click; check deliveries through the company\'s real app or site; forward the text to 7726 (SPAM); delete it.',
        'There is nothing to submit. Spotting the signs without clicking is the skill.',
      ],
    },
    mistakes: [
      'Trusting the display name. The sender name is free text; the actual address is where the truth lives.',
      'Using the contact information inside the suspicious message to "verify" it. That phone number or link belongs to the attacker; verify through a channel you already know.',
      'Assuming good spelling means a real message. Many phishing messages are polished; check the sender, the links, and the request, not just the grammar.',
      'Opening an attachment to find out what it is. An unexpected attachment is itself a warning sign, not a mystery to solve by opening.',
      'Staying silent after clicking. Fast reporting limits the damage and protects colleagues; embarrassment is more dangerous than the click.',
      'Believing small or personal accounts are not targeted. Phishing is sent to everyone at once; obscurity is not protection.',
    ],
    quickCheck: [
      {
        id: 'm9-l2-q1',
        prompt: 'Which combination is the strongest cluster of phishing warning signs?',
        options: [
          'Your name spelled correctly, a familiar company logo, and a polite tone.',
          'Urgency or fear, a generic greeting, a sender address that imitates a real one, and a link whose destination does not match its text.',
          'A long message with many paragraphs and an official-sounding signature.',
          'A message that arrives during business hours on a weekday.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Logos are copied trivially and names are harvested; surface polish proves nothing.',
          'Correct. These are the classic indicators named by CISA and the FTC, and each is checkable.',
          'Wrong. Length and confident formatting are style, not evidence of legitimacy.',
          'Wrong. Timing tells you nothing; attackers send during work hours precisely because you are busy then.',
        ],
        reviewLessonId: 'm9-l2',
      },
      {
        id: 'm9-l2-q2',
        prompt: 'An email claiming to be from your bank asks you to confirm your account through a link. What is the correct way to check it?',
        options: [
          'Click the link and see whether the page looks professional.',
          'Reply to the email asking whether it is genuine.',
          'Call the phone number printed in the email.',
          'Contact the bank through the website or phone number you already know is real — typed by you or saved in your bookmarks — never the contact details inside the message.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Fake sign-in pages are built to look professional; clicking also confirms your address is active.',
          'Wrong. Replies go to the sender — the attacker — who will happily confirm the lie.',
          'Wrong. The number inside the message belongs to the same people who wrote it.',
          'Correct. Verification must travel over a channel the attacker does not control.',
        ],
        reviewLessonId: 'm9-l2',
      },
      {
        id: 'm9-l2-q3',
        prompt: 'You realize you entered your password on a page linked from a suspicious email. What should you do first?',
        options: [
          'Nothing — one entry probably did no harm.',
          'Delete the email so nobody finds out.',
          'Change that account\'s password immediately, and on every other account where you reused it, then report what happened.',
          'Wait a week and watch for strange activity before acting.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. The password is compromised the moment it is submitted; harm is measured in minutes, not probability.',
          'Wrong. Deleting hides evidence and helps no one; reporting protects you and your colleagues.',
          'Correct. Speed first, then containment of reuse, then reporting — in that order.',
          'Wrong. Waiting gives the attacker a free week; act as soon as you suspect.',
        ],
        reviewLessonId: 'm9-l2',
      },
    ],
    keyTerms: [
      {
        term: 'Social engineering',
        definition: 'Attacking people rather than machines: using trust, pressure, or deception to obtain information or access.',
      },
      {
        term: 'Phishing',
        definition: 'Messages posing as a trustworthy organization to make you reveal information, sign in on a fake page, or open a malicious attachment.',
      },
      {
        term: 'Smishing',
        definition: 'Phishing delivered by text message.',
      },
      {
        term: 'Vishing',
        definition: 'Phishing delivered by voice call.',
      },
      {
        term: 'Spoofed sender',
        definition: 'A sender address or display name made to imitate a real organization, often with small character changes.',
      },
      {
        term: 'Verification through a known channel',
        definition: 'Checking a suspicious request via contact details you already trust, never the ones inside the message.',
      },
      {
        term: 'Report then delete',
        definition: 'The correct closing move for phishing: report through official channels (provider, APWG, 7726 for texts, ReportFraud.ftc.gov, your IT contact), then remove the message.',
      },
    ],
    recallCards: [
      {
        id: 'M9L2-RC1',
        front: 'Define social engineering and phishing in one sentence each.',
        back: 'Social engineering: attacking people with trust and pressure instead of attacking machines. Phishing: messages posing as trustworthy organizations to steal information or clicks.',
      },
      {
        id: 'M9L2-RC2',
        front: 'Name five checkable phishing warning signs.',
        back: 'Urgency or fear; generic greeting; imitating sender address; link destination mismatched with its text; unexpected attachment. (Slightly off spelling/layout is a sixth.)',
      },
      {
        id: 'M9L2-RC3',
        front: 'What is the correct way to verify a suspicious message that claims to be from your bank?',
        back: 'Contact the bank through a channel you already know is real (typed address or saved bookmark), never the contact details inside the message.',
      },
      {
        id: 'M9L2-RC4',
        front: 'Where can phishing be reported?',
        back: 'Your email provider\'s report function, reportphishing@apwg.org, texts to 7726 (SPAM), ReportFraud.ftc.gov, and your workplace IT or security contact.',
      },
      {
        id: 'M9L2-RC5',
        front: 'You entered your password on a phishing page. What are the first actions?',
        back: 'Change that password immediately (and anywhere it was reused), enable MFA if off, run a security scan, report to your IT contact, and watch the account for activity you did not make.',
      },
    ],
    sources: [
      {
        title:
          'CISA, "Avoiding Social Engineering and Phishing Attacks" — supports the definitions (social engineering, phishing, vishing, smishing), the warning-sign list (sender address, generic greeting, spoofed links, spelling, attachments), and the if-you-are-a-victim steps',
        url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
      },
      {
        title:
          'FTC, "How To Recognize and Avoid Phishing Scams" — supports the urgency/problem storylines, verification through known contact details, reporting channels (APWG, 7726, ReportFraud.ftc.gov), and the response steps including IdentityTheft.gov',
        url: 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams',
      },
      {
        title:
          'CISA, "Recognize and Report Phishing" (Secure Our World) — supports urgency as a warning sign, verifying the sender address not just the name, and typing the known site address directly',
        url: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing',
      },
      {
        title:
          'Microsoft Support, "Protect yourself from phishing" — supports reporting suspicious messages and never sharing passwords or verification codes',
        url: 'https://support.microsoft.com/en-us/windows/protect-yourself-from-phishing-0c7ea947-ba98-3bd9-7184-430e1f860a44',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: phishing lures change with the news, but the warning signs and verification habit are stable. Reporting addresses (reportphishing@apwg.org, 7726, ReportFraud.ftc.gov) are current as checked; reconfirm before printing.',
      'Freshness note: browser and email apps change where the link preview and report buttons live; verify in your own apps.',
    ],
    verifyItems: [
      'Confirm the FTC article is still live at this URL and still lists the same reporting channels. (FTC occasionally reorganizes consumer articles.)',
      'Confirm the CISA social engineering page still lists the indicator categories used here. (Stable advisory page.)',
      'Confirm the Microsoft support phishing page URL remains valid. (Support article IDs occasionally change.)',
    ],
  },
  {
    id: 'm9-l3',
    number: 3,
    title: 'Updates, Screen Locks, Devices, and Safer Wi-Fi',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator keep the laptop and phone that hold evaluation data from becoming easy physical or network targets.',
    goal: 'By the end of this lesson you can explain why prompt updates matter, lock your screen on demand, and apply the core rules for safer Wi-Fi and device handling.',
    why: 'An evaluator\'s devices hold datasets, work accounts, and other people\'s information. Most real-world compromises do not involve genius hackers; they involve an unpatched browser, an unlocked laptop in a shared space, or a sensitive task done on a network the user knew nothing about. These are habits, not skills — and they are all cheap.',
    explanation: [
      'Updates first. Software contains flaws, and criminals race to use known flaws against anyone who has not installed the fix. CISA\'s update guidance has three steps: watch for update notifications on your devices; install updates as soon as possible, especially for web browsers and security software; and turn on automatic updates wherever they are offered, so protection does not depend on your memory. An update prompt from your own device is not an interruption — it is a fix for a hole someone already knows about.',
      'Screen locks second. An unlocked, unattended laptop is an open account: anyone who touches it is you, as far as your email and portals are concerned. On Windows, press the Windows logo key + L to lock instantly; make a habit of it every time you stand up, and set the device to lock itself after a short idle period. The same applies to your phone. This also protects against a quieter threat CISA names: shoulder surfing — someone simply watching your screen or keyboard in a public place.',
      'Device handling third. Physical theft is a data breach if the device is not protected: keep devices with you or locked away, make sure sign-in (password, PIN, or biometric) is required at startup, and turn on the device encryption your operating system offers, so a stolen device is a stolen brick rather than a stolen filing cabinet. Keep only the accounts and data you actually need on each device.',
      'Safer Wi-Fi fourth. Prefer networks you control or trust, in rough order: your own home network (with its default router password changed and current encryption — WPA3 where available, WPA2 at minimum), then a work network, then your phone\'s cellular hotspot, and public Wi-Fi last. On public Wi-Fi, two named attacks matter: the evil twin (an attacker runs a look-alike hotspot with a similar name and reads what passes through) and sniffing (reading unencrypted traffic on a shared network). Practical rules: confirm the exact hotspot name with the venue before connecting; treat the network as hostile — no sensitive accounts or evaluation data unless the sites are encrypted (https, padlock); say no when Windows asks whether to allow file sharing or device discovery on a public network; and log out of accounts when done rather than staying signed in.',
      'Tie them together and you have what security people call hygiene: small, boring, regular habits that remove the easy paths. Attackers go around strong defenses by waiting for the one unlocked door.',
    ],
    analogy:
      'Think of your devices as a delivery van full of other people\'s parcels. Updates are the recall notices from the manufacturer: every ignored notice is a known broken lock that thieves already have instructions for. The screen lock is the habit of locking the cab every time you step out, even for thirty seconds. Device encryption is the parcel safe bolted to the floor, so stealing the van does not hand over the contents. And public Wi-Fi is asking a stranger at a rest stop to watch the van — sometimes fine for a bag of crisps, never for the parcels.',
    workedExample: {
      title: 'Step by step — a simulated travel day',
      steps: [
        'Situation (simulated, invented for practice): An evaluator works from a café before a deadline. Their laptop has three pending updates, automatic updates are off, the screen never locks, and the venue offers "CafeGuest" Wi-Fi.',
        'Updates: three pending fixes for known flaws plus automatic updates off means the laptop is exposed to attacks that already have instructions online. Fix direction: install now and enable automatic updates tonight.',
        'Screen lock: the evaluator leaves the table to order. An unlocked laptop means anyone can act as them in email and the evaluation portal. Fix direction: Windows logo key + L on every departure, and an automatic lock after a few idle minutes.',
        'Wi-Fi: two networks are visible, "CafeGuest" and "Cafe Guest Free" (simulated). One may be an evil twin. The evaluator confirms the exact name at the counter before connecting.',
        'On the network: Windows asks about being discoverable; the correct answer is no (public network). The evaluator avoids the portal\'s admin functions and does routine reading instead, and logs out of accounts when finished.',
        'Reportable sentence: "Hygiene gaps found: pending updates with auto-update off, no screen lock habit, unverified public hotspot. Fixes applied: updates installed and automatic updates on, lock-on-leave enabled and practiced, hotspot name verified with staff, treated as public (no sharing, no sensitive work), logged out on departure."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — three safe checks',
      steps: [
        'Lock practice: press the Windows logo key + L. Your screen locks. Unlock it with your usual sign-in. Do this twice so the motion is automatic.',
        'Update check: open Settings → Windows Update and note whether updates are pending and whether automatic updates are on. Do not postpone anything that is waiting. (Interface wording varies by Windows version; verify on your device.)',
        'Network profile check: open Settings → Network & internet → your current connection, and note whether the network profile is Private or Public. Public is the correct choice for any network you do not control — it keeps file sharing and discovery off.',
        'Auto-lock check: open Settings → Accounts → Sign-in options and note the setting that requires sign-in after you have been away. Set it to a short period if it is not already.',
        'Nothing to submit. The point is that each check takes under a minute once you know where it lives.',
      ],
    },
    mistakes: [
      'Clicking "remind me later" for weeks. The flaw being fixed is already public knowledge; delay is the exposure.',
      'Locking the screen only for long absences. Thirty unlocked seconds is enough; the habit must be every departure.',
      'Assuming a password-protected laptop is theft-proof. Without device encryption, a stolen drive can often be read directly.',
      'Joining whichever hotspot name looks right. Confirm the exact name with the venue; look-alike names are the evil-twin trick.',
      'Allowing file sharing or discovery on public networks. Windows asks for a reason; answer Public/no on any network you do not control.',
      'Treating the padlock (https) as total safety on public Wi-Fi. It protects content to that site; it does not make the network trustworthy, so keep sensitive work off public Wi-Fi anyway.',
    ],
    quickCheck: [
      {
        id: 'm9-l3-q1',
        prompt: 'Why does CISA say to install updates as soon as possible?',
        options: [
          'Because updates always add new features you will need.',
          'Because updates fix known flaws, and attackers move quickly to exploit flaws that are already public.',
          'Because updates make the device faster.',
          'Because skipping updates voids the warranty.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. New features are incidental; the security reason is flaw repair.',
          'Correct. Once a fix exists, the flaw is documented, and unpatched devices are the easy targets — hence automatic updates.',
          'Wrong. Performance may change either way; speed is not the security argument.',
          'Wrong. Warranty terms are unrelated to update timing.',
        ],
        reviewLessonId: 'm9-l3',
      },
      {
        id: 'm9-l3-q2',
        prompt: 'What is the fastest way to lock a Windows laptop before stepping away?',
        options: [
          'Close the lid and hope it locks.',
          'Shut the laptop down completely.',
          'Press the Windows logo key + L.',
          'Unplug the network cable.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Lid behavior varies by settings; hoping is not a habit. Lock explicitly.',
          'Wrong. Shutdown is slow, loses your place, and will not survive a deadline-driven day; locking is instant and resumable.',
          'Correct. One keystroke, immediate lock, and your session waits safely for your return.',
          'Wrong. Network access is not the threat to an unattended device; the person standing next to it is.',
        ],
        reviewLessonId: 'm9-l3',
      },
      {
        id: 'm9-l3-q3',
        prompt: 'At a café, two networks appear: "CafeGuest" and "Cafe Guest Free." What should you do first?',
        options: [
          'Join the one with the stronger signal.',
          'Join "Cafe Guest Free" because free is the public one.',
          'Avoid both and stop working entirely.',
          'Confirm the exact official hotspot name with the venue staff, then connect only to that one and treat it as a public network.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Attackers running look-alike hotspots often use a stronger signal to win; signal strength is not identity.',
          'Wrong. Guessing by name is exactly what the evil-twin setup exploits.',
          'Wrong. Public Wi-Fi can be used cautiously for non-sensitive tasks once the correct network is confirmed; total avoidance is unnecessary.',
          'Correct. Verify the name with the venue, connect, decline sharing/discovery, keep sensitive work off it, and log out when done.',
        ],
        reviewLessonId: 'm9-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Security update / patch',
        definition: 'A fix for a known software flaw; installing promptly removes a documented attack path.',
      },
      {
        term: 'Automatic updates',
        definition: 'A setting that installs updates as they arrive, removing reliance on memory.',
      },
      {
        term: 'Screen lock',
        definition: 'Requiring sign-in to use the device; on Windows, Windows logo key + L locks instantly.',
      },
      {
        term: 'Device encryption',
        definition: 'Scrambling stored data so a stolen device cannot be read without its sign-in secret.',
      },
      {
        term: 'Evil twin attack',
        definition: 'A look-alike Wi-Fi hotspot run by an attacker to intercept the traffic of people who connect.',
      },
      {
        term: 'Sniffing',
        definition: 'Reading unencrypted traffic on a shared network.',
      },
      {
        term: 'Shoulder surfing',
        definition: 'Stealing information by simply watching someone\'s screen or keyboard in a public place.',
      },
    ],
    recallCards: [
      {
        id: 'M9L3-RC1',
        front: 'What are CISA\'s three update steps?',
        back: 'Watch for notifications; install updates as soon as possible (especially browsers and security software); turn on automatic updates.',
      },
      {
        id: 'M9L3-RC2',
        front: 'What is the instant lock shortcut on Windows, and when do you use it?',
        back: 'Windows logo key + L — every time you step away, however briefly.',
      },
      {
        id: 'M9L3-RC3',
        front: 'What is an evil twin attack?',
        back: 'An attacker runs a look-alike hotspot with a similar name and reads the traffic of anyone who connects; confirm the exact hotspot name with the venue first.',
      },
      {
        id: 'M9L3-RC4',
        front: 'What should you answer when Windows asks about sharing/discovery on a new public network?',
        back: 'No (Public profile) — keep file sharing and device discovery off on any network you do not control.',
      },
      {
        id: 'M9L3-RC5',
        front: 'Why does a sign-in password alone not protect a stolen laptop?',
        back: 'Without device encryption, stored data can often be read directly from the drive; encryption makes the stolen device unreadable.',
      },
    ],
    sources: [
      {
        title:
          'CISA, "Update Software" (Secure Our World) — supports the three steps (watch for notifications, install as soon as possible especially browsers and security software, turn on automatic updates) and the known-flaw reasoning',
        url: 'https://www.cisa.gov/secure-our-world/update-software',
      },
      {
        title:
          'CISA, "Securing Wireless Networks" — supports evil twin attacks, wireless sniffing, shoulder surfing, device theft and encryption, confirming hotspot names, disabling file sharing on public networks, WPA3 strongest / WPA2 minimum, and changing default router passwords',
        url: 'https://www.cisa.gov/news-events/news/securing-wireless-networks',
      },
      {
        title:
          'Microsoft Support, "Keyboard shortcuts in Windows" — supports Windows logo key + L as the lock shortcut',
        url: 'https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: update guidance and the lock shortcut are stable. Windows Settings paths (Windows Update, Sign-in options, network profile) move between versions; verify on your device.',
      'Freshness note: Wi-Fi encryption generations evolve (WPA3 is current strongest per CISA); recheck the CISA wireless page before quoting a minimum.',
    ],
    verifyItems: [
      'Confirm the Microsoft keyboard-shortcuts page still lists Windows logo key + L as "Lock your PC." (Stable, low risk.)',
      'Confirm the CISA wireless page still recommends confirming hotspot names and WPA3/WPA2. (Stable advisory page.)',
      'Confirm the Settings paths in Try it on a current Windows build. (UI paths can change.)',
    ],
  },
  {
    id: 'm9-l4',
    number: 4,
    title: 'Protect Evaluation Data, Personal Data, and Secrets',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator handle datasets, other people\'s information, and credentials so that one careless paste never becomes an incident report.',
    goal: 'By the end of this lesson you can separate everyday data from personal data and secrets, apply the minimum-exposure habit, and state the correct response when a secret is exposed.',
    why: 'Evaluators sit at a trust bottleneck: test prompts, user data samples, account credentials, and API keys all cross their desk. Most data incidents in this work are not hacks — they are a real customer record pasted into a chat, a key committed to a shared file, or a dataset forwarded to the wrong place. Handling rules are the job, not an extra.',
    explanation: [
      'Start by sorting what you are holding into three buckets. Everyday work data: prompts, responses, scores, and notes with nothing identifying in them. Personal data: anything that identifies a person — names, email addresses, phone numbers, IDs, or combinations that point to one individual. Secrets: anything that grants access — passwords, API keys, tokens, one-time codes, recovery codes. The buckets get stricter as you go: everyday data needs normal care, personal data needs a reason and permission, and secrets need to never travel at all.',
      'The minimum-exposure habit: collect and keep only what the task requires, share it only with the people and tools the task requires, and only in the places your organization approves. Before you paste anything into an AI tool, a chat, or a ticket, ask which bucket it is in. When you need help with a data problem, build a tiny made-up sample that shows the same structure — as this course does with every example — instead of pasting the real thing.',
      'Secrets get absolute rules, backed by NIST\'s identity guidelines: you are responsible for protecting your authentication secrets and not disclosing them — to anyone. Never share accounts or passwords with colleagues; never paste API keys, tokens, or one-time codes into prompts, chats, screenshots, or data files; never store secrets in plain text files or spreadsheets (a password manager exists for this); and treat "support" contacts who ask for a code or password as phishing by definition. If a secret is exposed — pasted somewhere, seen by someone, or found in a shared file — it is compromised: change or revoke it immediately, tell the owner or your IT contact, and check what it could reach. Speed beats blame.',
      'Personal data gets process rules. Know whether your task is even allowed to contain it; check incoming datasets for it rather than assuming; when you find personal data you were not expecting, stop and report instead of working around it; and follow your organization\'s policy and applicable law, which vary by place and change over time — when unsure, ask before acting. Your phone and laptop hold this data too, which is why the device habits from the other lessons are also data protection.',
      'Finally, backups protect against loss rather than theft, and the FTC includes them in basic protection: keep copies of important work data in an approved second location (an external drive or your organization\'s cloud storage), so a failed laptop is an inconvenience rather than a lost dataset. Backups of sensitive data deserve the same access rules as the original.',
    ],
    analogy:
      'Think of the office mail room. Everyday work data is ordinary post: handle it normally, do not leave it on the street. Personal data is registered mail: it moves only with a named sender, a named recipient, and a signature — and if a registered letter arrives that you never expected, you flag it to the postmaster rather than quietly opening it. Secrets are the building\'s master keys: they are never photocopied, never handed to a caller who says they are from head office, never left in the unlocked drawer, and if one goes missing, the locks it opened are changed the same day, not next week.',
    workedExample: {
      title: 'Step by step — sorting a simulated workday',
      steps: [
        'Situation (simulated, invented for practice; every value is fake): During one morning an evaluator handles four items. Item A: a JSONL file of 200 prompts and model responses, no names. Item B: a CSV where one column holds customer email addresses. Item C: a colleague\'s chat message saying "portal is down, just use my login: PortPass-4412." Item D: a screenshot for a bug report that happens to show the evaluator\'s own API key in a header line (fake key shown as XX...XX).',
        'Item A: everyday work data. Normal care; fine to process in approved tools.',
        'Item B: personal data. Question the task: does this evaluation need real emails? If not, report and ask for a de-identified version; do not forward the file.',
        'Item C: a secret being shared. Refuse politely, never use it, and report the message — shared logins are both a security breach and an audit-trail break. The colleague needs a password reset, not an audience.',
        'Item D: the evaluator\'s own secret about to leak. Do not send the screenshot; crop or redact so the key is gone, and since it was displayed and nearly shared, rotate (replace) the key anyway through the service\'s own console, then note what happened.',
        'Reportable sentence: "Sorted four items by bucket: A everyday, B unexpected personal data (held, reported, de-identified copy requested), C credential sharing attempt (refused and reported), D near-exposure of my own API key (not sent; key rotated)."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — bucket sort',
      steps: [
        'This is a labeled in-app simulation; every item is invented and contains no real data.',
        'Sort each simulated item into everyday work data, personal data, or secret, and write the rule that decides: Item 1: a model\'s answer to "write a haiku about rain". Item 2: a dataset row containing "jane.doe@example.com" (a reserved example-domain address used for documentation). Item 3: a one-time sign-in code just texted to a phone. Item 4: a README describing dataset fields. Item 5: a password written on a sticky note photo.',
        'Answers: 1 and 4 are everyday work data. 2 is personal data (even example addresses stand in for the real thing in practice — handle by the rule). 3 and 5 are secrets.',
        'For each secret item, write the correct handling: 3 — never forward or paste it anywhere; it expires and is for you only. 5 — the password must be changed, the photo deleted, and the password moved into a password manager.',
        'For item 2, write the correct handling: confirm the task permits personal data; if not, report and request a de-identified file.',
        'There is nothing to submit. Fast, correct sorting is the skill.',
      ],
    },
    mistakes: [
      'Pasting real data into a chat, ticket, or AI tool to ask for help. Build a tiny made-up sample with the same structure instead.',
      'Sharing accounts or passwords "just to get the work done." Sharing destroys both security and the record of who did what.',
      'Storing keys or passwords in plain text files, notes, or spreadsheets. Use a password manager; keys live in the service\'s own console.',
      'Trusting anyone who asks for a password or one-time code, whatever their title. Real support staff never need your secret.',
      'Assuming a dataset contains no personal data because it came from inside the company. Check; mistakes travel inward too.',
      'Waiting to report an exposed secret. A known-exposed secret is compromised now; revoke or change it immediately, then report.',
      'Forgetting that backups and exports are copies. They need the same rules as the original data.',
    ],
    quickCheck: [
      {
        id: 'm9-l4-q1',
        prompt: 'A colleague messages you their password so you can finish a task in their account. What should you do?',
        options: [
          'Use it once, since the task is urgent.',
          'Save it to a text file in case you need it again.',
          'Refuse to use it, never store it, and report the message — shared credentials break both security and accountability.',
          'Change it to something simpler so it is easier to type.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Urgency does not change what a password is; using it makes you indistinguishable from the account\'s owner in every log.',
          'Wrong. A text file of passwords is exactly what password managers exist to replace, and storing a colleague\'s secret compounds the exposure.',
          'Correct. Decline, do not store, report; the colleague needs their own access fixed through official channels.',
          'Wrong. Changing someone else\'s password is account tampering, and "simpler" makes it weaker.',
        ],
        reviewLessonId: 'm9-l4',
      },
      {
        id: 'm9-l4-q2',
        prompt: 'You need help with a dataset import error. What should you share in the help request?',
        options: [
          'The full dataset file, so helpers have full context.',
          'A screenshot of the rows that contain customer details.',
          'Nothing at all; never ask for help with data problems.',
          'A tiny made-up sample that reproduces the same structure and error, with no real records.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Full context is not needed for a format question, and the file may contain personal data or secrets.',
          'Wrong. A screenshot of real customer details spreads personal data into another system.',
          'Wrong. Asking for help is correct — the rule governs what travels with the question, not whether you may ask.',
          'Correct. A simulated reproduction shows the structure and the error while exposing nothing real.',
        ],
        reviewLessonId: 'm9-l4',
      },
      {
        id: 'm9-l4-q3',
        prompt: 'You notice your own API key visible in a screenshot you were about to attach to a bug report. What is the correct sequence?',
        options: [
          'Attach it anyway; the support team is trustworthy.',
          'Delete the screenshot and do not report, since nothing was sent.',
          'Do not send it; remove the key from the image, then revoke or rotate the key anyway because it was displayed and nearly shared, and tell the owner or IT contact.',
          'Email the key to yourself so you do not lose it while fixing the screenshot.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Trust is not the issue; every system that stores the image becomes another place the key lives.',
          'Wrong. Deleting the evidence without rotating leaves a displayed-nearly-shared secret active; near-exposures are treated as exposures.',
          'Correct. Contain the image, kill the key, inform the responsible contact — speed beats blame.',
          'Wrong. Emailing a secret copies it into more systems; keys are re-issued through the service\'s console, never moved by email.',
        ],
        reviewLessonId: 'm9-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Personal data',
        definition: 'Information that identifies a person — names, emails, phone numbers, IDs, or identifying combinations.',
      },
      {
        term: 'Secret',
        definition: 'Anything that grants access: passwords, API keys, tokens, one-time codes, recovery codes.',
      },
      {
        term: 'Minimum exposure',
        definition: 'Collecting, keeping, and sharing only the data the task requires, with only the people and tools it requires.',
      },
      {
        term: 'De-identified data',
        definition: 'Data with identifying details removed so it no longer points to a person.',
      },
      {
        term: 'Credential sharing',
        definition: 'Letting someone use your account or password; forbidden — it breaks security and accountability.',
      },
      {
        term: 'Rotation / revocation',
        definition: 'Replacing or disabling a secret that may have been exposed, through the service\'s own console.',
      },
      {
        term: 'Backup',
        definition: 'A second copy of important data in an approved location, protected by the same rules as the original.',
      },
    ],
    recallCards: [
      {
        id: 'M9L4-RC1',
        front: 'What are the three buckets for sorting anything you are about to share?',
        back: 'Everyday work data (normal care), personal data (needs a reason and permission), secrets (never travel).',
      },
      {
        id: 'M9L4-RC2',
        front: 'What do you share when asking for help with a data problem?',
        back: 'A tiny made-up sample that reproduces the same structure and error — never the real records.',
      },
      {
        id: 'M9L4-RC3',
        front: 'What is the correct response when a secret (password, key, token) is exposed?',
        back: 'Treat it as compromised: revoke or change it immediately through the service, then report to the owner or IT contact and check what it could reach.',
      },
      {
        id: 'M9L4-RC4',
        front: 'Why is credential sharing forbidden even between colleagues?',
        back: 'It breaks security (one secret, many users) and accountability (logs can no longer show who did what).',
      },
      {
        id: 'M9L4-RC5',
        front: 'What do you do when a dataset contains personal data you were not expecting?',
        back: 'Stop, do not distribute or work around it, report it, and request a de-identified version if the task does not permit personal data.',
      },
    ],
    sources: [
      {
        title:
          'NIST SP 800-63B (Digital Identity Guidelines, SP 800-63-4) — supports that subscribers are responsible for protecting their authentication secrets and not disclosing them, and the prohibition on prompting for knowledge-based answers',
        url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
      },
      {
        title:
          'FTC, "How To Recognize and Avoid Phishing Scams" — supports backing up computer and phone data as a basic protection, changing compromised passwords immediately, and IdentityTheft.gov for exposed personal information',
        url: 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams',
      },
      {
        title:
          'CISA, "Avoiding Social Engineering and Phishing Attacks" — supports not revealing personal or organizational information to unverified requesters and the report-and-change-password victim steps',
        url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the handling rules here (minimum exposure, no shared credentials, revoke exposed secrets, backups) are durable. Legal and organizational data-handling requirements vary by place and employer and change over time; follow your own organization\'s policy and ask when unsure.',
      'Freshness note: this lesson deliberately names no specific laws or vendors; those details date quickly and differ by jurisdiction.',
    ],
    verifyItems: [
      'Confirm the NIST SP 800-63B page still contains the "subscribers are responsible for protecting their authentication secrets" language. (Current revision as checked.)',
      'Confirm the FTC article still lists backups among its four protections. (Stable article, low risk.)',
      'Confirm every example value in the lesson (emails, passwords, keys) is clearly fake or uses reserved example domains/ranges.',
    ],
  },
  {
    id: 'm9-l5',
    number: 5,
    title: 'Case Study: A Suspicious Sign-In and Attachment',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the exact sequence an evaluator follows when a real security event lands mid-task: contain, verify, report, recover — in the right order.',
    goal: 'By the end of this lesson you can run a four-phase response to a suspicious sign-in and a suspicious attachment: stop and contain, verify through known channels, report through official channels, and recover with changed credentials and a scan.',
    why: 'Security events do not arrive labeled. They arrive as an ordinary email and a routine-looking sign-in alert on a busy afternoon. The difference between a near-miss and a breach is usually not technical knowledge — it is whether the person did the right four things in the right order within the first hour.',
    explanation: [
      'Note: All names, messages, addresses, codes, and events in this lesson are a clearly labeled simulation created for practice. Nothing here is a real person, company, or credential.',
      'Phase one — stop and contain. The moment something feels wrong, freeze the interaction: do not click further, do not open the attachment, do not reply, do not forward it to colleagues "to check." If you already entered a password or opened something, say so immediately to yourself in writing — the timeline matters later. If an MFA prompt appears that you did not trigger, deny it: an unexpected prompt means someone else may have your password and is knocking.',
      'Phase two — verify through known channels. Check the claimed problem without touching the message\'s links, numbers, or attachments. Open a fresh browser tab and sign in through the address you already know, or call the number from a past statement or the official app. If the message claims a suspended account and the real site signs in normally, you have verified the message was the lie.',
      'Phase three — report through official channels. At work, tell your IT or security contact first and fast — your report is what protects colleagues who received the same lure. Report the message itself through your email provider\'s report function, forward phishing emails to reportphishing@apwg.org, forward phishing texts to 7726 (SPAM), and you can report the attempt to the FTC at ReportFraud.ftc.gov. Include the timeline you wrote in phase one.',
      'Phase four — recover. If a password was entered anywhere suspicious: change it immediately from a device you trust, and change it on every account where it was reused; turn on MFA anywhere it was off. If an attachment was opened: run your security software\'s full scan and follow its findings. Then watch: review the account\'s recent sign-in activity, sign out sessions you do not recognize, and monitor bank and card statements if any financial detail was exposed. If identity information (like a national ID number) was involved, IdentityTheft.gov lays out the specific recovery steps. Finally, write the short report: what arrived, what you did, when, and what changed — facts only.',
      'The order is the lesson. Verifying before clicking prevents the event; reporting early shrinks it; recovery steps assume the click already happened and limit the damage. Skipping to "delete the email and hope" leaves a stolen password valid and your colleagues unwarned.',
    ],
    analogy:
      'Treat it like a kitchen fire alarm at a restaurant. Phase one: stop cooking and step back — you do not poke the pan to see if it is really smoking. Phase two: check whether the alarm is real by looking through the known window, not by phoning the number scrawled on a note taped to the door. Phase three: shout to the kitchen and pull the building alarm, because the same smoke is in everyone\'s station. Phase four: clean up properly — replace what burned, check the other burners, and write the incident note while the timeline is fresh. The worst response is fanning the smoke and saying nothing.',
    workedExample: {
      title: 'Simulated case — Tuesday, 14:05',
      steps: [
        'Timeline (simulated, invented for practice): 14:05 — an evaluator receives an email from "IT Service Desk <help@evalteam-support-example.com>": "Unusual sign-in detected. Your account will be locked in 1 hour. Verify now," with an attached "sign-in-report.html". 14:06 — their phone shows a genuine MFA approval prompt they did not trigger.',
        'Phase one, contain: the evaluator clicks nothing, opens no attachment, and denies the MFA prompt. They note the times: email 14:05, prompt 14:06.',
        'Reading the signs: one-hour deadline (urgency), a display name of IT Service Desk with a look-alike domain, an .html attachment that would render a fake sign-in page, and an MFA prompt they never asked for — which together suggest someone already has the password and is being stopped by the second factor.',
        'Phase two, verify: in a fresh tab they sign in to the real portal through their saved bookmark — account normal, no lock notice. The email\'s claim is false; the MFA prompt was the real attack knocking.',
        'Phase three, report: they notify the team\'s IT contact with the timeline, report the email through the provider\'s phishing button, and forward it to reportphishing@apwg.org. IT warns the rest of the team within the hour — two colleagues had the same email.',
        'Phase four, recover: because the MFA prompt proves the password is known to someone, the evaluator changes the portal password from their own laptop, confirms no other account reused it, reviews the portal\'s sign-in history and signs out an unfamiliar session, and files a five-line factual report: what arrived, when, what they did, what they changed, and the IT ticket number.',
        'Notice: the second factor held, but the response did not stop at "MFA saved me." A known password got replaced, which is what closes the incident.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 5 minutes — order the response',
      steps: [
        'This is a labeled in-app simulation; every detail is invented.',
        'Simulated scenario: at 09:12 you get a text: "Payroll: your details failed verification. Confirm within 3 hours: payro11-check-example.info." At 09:15 an MFA prompt you did not request appears on your phone.',
        'On paper, put these actions in the correct order: (a) change the payroll password and any reused copies; (b) deny the MFA prompt; (c) report the text to 7726 (SPAM) and tell your IT contact; (d) verify by opening the payroll provider\'s official app yourself.',
        'Correct order: b (deny — stop the knock), d (verify through a channel you know), c (report with the timeline), a (recover — the unexpected prompt means the password is known).',
        'Now write the five-line report: what arrived, when, what you did in order, what you changed, and who you told.',
        'There is nothing to submit. Getting the order right under time pressure is the skill.',
      ],
    },
    mistakes: [
      'Opening the attachment "just to check." An unexpected attachment is the payload; curiosity is the delivery mechanism.',
      'Approving an unexpected MFA prompt to make it stop. Approving hands over the account; deny it, then change the password it implies is stolen.',
      'Verifying by replying to the message or calling its number. Both reach the attacker; verify only through channels you already know.',
      'Reporting but not changing the exposed password. The alert closed, but the stolen key still works; recovery is part of the job.',
      'Changing only the one account. If the password was reused, every reused copy is equally stolen.',
      'Staying quiet out of embarrassment. Minutes matter, and your report is what protects the colleague who gets the same lure at 14:20.',
    ],
    quickCheck: [
      {
        id: 'm9-l5-q1',
        prompt: 'An MFA approval prompt appears on your phone, but you are not signing in anywhere. What does it most likely mean, and what do you do?',
        options: [
          'It is a glitch; approve it to clear the notification.',
          'Someone may already have your password and is being stopped by the second factor; deny the prompt, then change that account\'s password and report it.',
          'Your phone is broken; factory reset it.',
          'MFA has expired; turn it off and on again.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Approving an untriggered prompt hands the account to whoever triggered it. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
          'Correct. An unexpected prompt is evidence the password is known; deny, rotate, report.',
          'Wrong. The prompt is evidence about the account, not a hardware fault. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
          'Wrong. Toggling MFA off, even briefly, removes the barrier that just stopped the attempt. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        ],
        reviewLessonId: 'm9-l5',
        reviewLessonIdsByOption: [['m9-l5'], [], ['m9-l5'], ['m9-l1']],
      },
      {
        id: 'm9-l5-q2',
        prompt: 'Put the four response phases in the correct order.',
        options: [
          'Recover, then report, then verify, then contain.',
          'Report first, then recover, then contain, then verify.',
          'Verify by clicking the message\'s link, then delete everything.',
          'Stop and contain, verify through known channels, report through official channels, recover with changed credentials and a scan.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Recovering before containing and verifying can leave the attacker inside while you work. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
          'Wrong. Reporting matters, but the un-denied prompt and unverified claim come first in time. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
          'Wrong. Clicking the message\'s own link is the opposite of verification through a known channel. Review Lesson 2 — Recognize Phishing and Social Engineering.',
          'Correct. Contain, verify, report, recover — the order that limits damage at each step.',
        ],
        reviewLessonId: 'm9-l5',
        reviewLessonIdsByOption: [['m9-l5'], ['m9-l5'], ['m9-l2'], []],
      },
      {
        id: 'm9-l5-q3',
        prompt: 'After entering a reused password on a phishing page, which recovery set is complete?',
        options: [
          'Change the password on the affected account and every account that reused it; turn on MFA where it is off; run a security scan if anything was downloaded; review sign-in activity and sign out unfamiliar sessions; report and monitor.',
          'Change the affected account\'s password only.',
          'Delete the phishing email and clear the browser history.',
          'Wait to see whether anything bad happens, then act.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Rotation including reused copies, MFA, scan, session review, reporting, and monitoring — the full recovery.',
          'Wrong. Every reused copy of the password is equally stolen. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
          'Wrong. Deleting hides the evidence and changes nothing about the stolen password. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
          'Wrong. A stolen password is acted on in minutes; waiting donates the head start. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        ],
        reviewLessonId: 'm9-l5',
        reviewLessonIdsByOption: [[], ['m9-l1'], ['m9-l5'], ['m9-l2']],
      },
    ],
    keyTerms: [
      {
        term: 'Containment',
        definition: 'Freezing the interaction — no clicks, no attachment, no reply, deny unexpected prompts — before anything else.',
      },
      {
        term: 'Unexpected MFA prompt',
        definition: 'An approval request you did not trigger; evidence someone may have your password. Deny it, then rotate the password.',
      },
      {
        term: 'Known-channel verification',
        definition: 'Checking a claimed problem through addresses and numbers you already trust, never the ones in the message.',
      },
      {
        term: 'Timeline',
        definition: 'Your written record of what arrived and what you did, with times; it drives both the report and the recovery.',
      },
      {
        term: 'Session review',
        definition: 'Checking an account\'s recent sign-in activity and signing out sessions you do not recognize.',
      },
      {
        term: 'Incident report',
        definition: 'The short factual record: what arrived, when, what you did, what you changed, and who you told.',
      },
    ],
    recallCards: [
      {
        id: 'M9L5-RC1',
        front: 'What are the four response phases, in order?',
        back: 'Stop and contain; verify through known channels; report through official channels; recover (change passwords, scan, review sessions, monitor).',
      },
      {
        id: 'M9L5-RC2',
        front: 'What does an unexpected MFA prompt mean, and what is the response?',
        back: 'Someone may already have your password. Deny the prompt, change that password (and any reused copies), and report.',
      },
      {
        id: 'M9L5-RC3',
        front: 'Why is deleting the phishing email without reporting a failure?',
        back: 'It leaves the stolen password valid and colleagues unwarned; reporting shrinks the event for everyone.',
      },
      {
        id: 'M9L5-RC4',
        front: 'What belongs in the five-line incident report?',
        back: 'What arrived, when it arrived, what you did in order, what you changed, and who you told.',
      },
    ],
    sources: [
      {
        title:
          'FTC, "How To Recognize and Avoid Phishing Scams" — supports verification through known contact details, the report-then-delete channels, the if-you-clicked steps (update and run security software, IdentityTheft.gov), and MFA as protection',
        url: 'https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams',
      },
      {
        title:
          'CISA, "Avoiding Social Engineering and Phishing Attacks" — supports reporting to the organization, immediately changing revealed passwords including reused copies, and watching for signs of identity theft',
        url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
      },
      {
        title:
          'Microsoft Support, "Protect yourself from phishing" — supports changing passwords after a phishing event and reporting suspicious messages through the provider',
        url: 'https://support.microsoft.com/en-us/windows/protect-yourself-from-phishing-0c7ea947-ba98-3bd9-7184-430e1f860a44',
      },
      {
        title:
          'NIST SP 800-63B — documents authentication fatigue (repeated prompts trains users to approve without checking), the basis for the deny-unexpected-prompts rule',
        url: 'https://pages.nist.gov/800-63-4/sp800-63b.html',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the four-phase response and the reporting channels are stable guidance as checked. Specific reporting addresses and provider report-button locations change; reconfirm the FTC/CISA pages before reprinting.',
      'Freshness note: all names, domains, times, and events in this lesson are simulated and must remain labeled as such.',
    ],
    verifyItems: [
      'Confirm the FTC and CISA victim-step lists still match the phase-four actions. (Stable pages, low risk.)',
      'Confirm the NIST SP 800-63B fatigue discussion still supports the deny-unexpected-prompts rule. (Current revision as checked.)',
      'Confirm every address, domain, and value in the lesson is invented and labeled simulated.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm9-capstone',
  title: 'Capstone: Secure the Simulated Evaluator Week',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the security-aware evaluator on duty. A new teammate\'s first week produces the situation described below.',
    'Your assignment: complete the five tasks below to produce a short security-hygiene report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — every name, message, address, password, and value below is invented for this exercise; no real data or credentials are shown',
    title: 'New evaluator "R." and their first week (all simulated)',
    facts: [
      { label: 'Passwords (simulated)', value: 'R. uses one short password, "Eval2026!" (invented), for both their email and the evaluation portal' },
      { label: 'MFA (simulated)', value: 'An authenticator app is installed on R.\'s phone but not enabled on any account' },
      { label: 'Email received, Tuesday (simulated)', value: 'From "Dataset Delivery <files@evalhub-delivery-example.com>": "Your dataset is on hold — open the attached sign-in-report.html within 1 hour"' },
      { label: 'Laptop state (simulated)', value: 'Five pending updates, automatic updates off, no screen-lock habit; R. plans to work from airport Wi-Fi on Friday' },
      { label: 'Dataset finding (simulated)', value: 'A delivered CSV contains a column of phone numbers that appear to belong to real customers (shown with fictional 555-prefix values)' },
      { label: 'Yesterday\'s worry (simulated)', value: 'R. thinks they may have typed the portal password into a page reached from an email link' },
    ],
  },
  questions: [
    {
      id: 'm9-capstone-t1',
      prompt: 'Task 1 (20%) — Passwords and MFA. Which fix plan is correct and correctly ordered?',
      options: [
        'Keep the shared password but add a symbol; enable MFA next month when things calm down.',
        'Set up a password manager; replace both passwords with long unique ones; turn on MFA for email first, then the portal; store recovery codes safely offline.',
        'Enable MFA on the portal only, since the password is shared and therefore easier to remember.',
        'Change both passwords to the same longer phrase and write it on a note by the laptop.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A symbol tweak leaves reuse intact, and delaying MFA leaves the reused password unguarded. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Correct. Unique long passwords from a manager, MFA starting with email (the reset key for everything else), and safe recovery-code storage.',
        'Wrong. MFA on one account does not fix the shared password, and email is the higher-value target. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Wrong. The same phrase on both accounts is still reuse, and a written note is not a password manager. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
      ],
      reviewLessonId: 'm9-l1',
      reviewLessonIdsByOption: [['m9-l1'], [], ['m9-l1'], ['m9-l1']],
    },
    {
      id: 'm9-capstone-t2',
      prompt: 'Task 2 (20%) — The Tuesday email. What is the correct handling?',
      options: [
        'Open the attachment to see which dataset it refers to, then decide.',
        'Reply asking the sender to confirm the delivery.',
        'Do not open the attachment; note the urgency, look-alike sender domain, and unexpected attachment; verify by signing in to the portal through the known address; report the message (provider report button, reportphishing@apwg.org, and the team\'s IT contact), then delete it.',
        'Forward it to the whole team so everyone can check whether they got one too.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. An unexpected attachment is the payload; opening it to investigate is the trap. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Replies go to the attacker, who will confirm the story. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Correct. Warning signs identified, verification through a known channel, reporting through official channels, then deletion.',
        'Wrong. Forwarding spreads the lure; report to the IT contact, who warns the team safely. Review Lesson 2 — Recognize Phishing and Social Engineering.',
      ],
      reviewLessonId: 'm9-l2',
      reviewLessonIdsByOption: [['m9-l2'], ['m9-l2'], [], ['m9-l2']],
    },
    {
      id: 'm9-capstone-t3',
      prompt: 'Task 3 (20%) — The laptop before the airport. Which preparation list is right?',
      options: [
        'Install the five updates and turn on automatic updates; practise Windows logo key + L and set a short auto-lock; at the airport, confirm the exact hotspot name with staff, treat the network as public (no sharing/discovery), and keep sensitive work off it.',
        'Skip the updates until after the trip so nothing changes mid-deadline, and keep the screen unlocked for speed.',
        'Join whichever airport network has the strongest signal, and enable file sharing so colleagues can reach the laptop.',
        'Turn off the laptop\'s sign-in requirement so the account cannot lock R. out while travelling.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Patch now, lock always, verify the hotspot, public profile, no sensitive work on it.',
        'Wrong. Pending fixes are known open holes, and an unlocked screen is an open account. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Strongest signal is not identity — that is how an evil twin wins — and sharing on a public network exposes the laptop\'s files. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Removing sign-in removes the barrier that protects everything on the device if it is lost or stolen. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
      ],
      reviewLessonId: 'm9-l3',
      reviewLessonIdsByOption: [[], ['m9-l3'], ['m9-l3'], ['m9-l3']],
    },
    {
      id: 'm9-capstone-t4',
      prompt: 'Task 4 (20%) — The phone-number column. What should R. do with the delivered CSV?',
      options: [
        'Delete the column silently and proceed with the evaluation.',
        'Post a sample row in the team chat asking whether the numbers look real.',
        'Work around the column and say nothing, since the data came from inside the company.',
        'Stop distributing the file, report the unexpected personal data to the data owner, and continue only with a de-identified version if the task does not permit personal data.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Silent deletion hides the exposure from the owner and leaves every other copy in circulation. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Wrong. Posting a real row spreads the personal data into another system; use a made-up structural sample instead. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Wrong. Internal origin does not guarantee clean data; checking and reporting is the job. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Correct. Contain, report, and continue only within what the task permits.',
      ],
      reviewLessonId: 'm9-l4',
      reviewLessonIdsByOption: [['m9-l4'], ['m9-l4'], ['m9-l4'], []],
    },
    {
      id: 'm9-capstone-t5',
      prompt: 'Task 5 (20%) — Yesterday\'s possible password entry. Which response is complete?',
      options: [
        'Nothing, because no harm has been observed yet.',
        'Delete the email from yesterday and clear browser history.',
        'Change the portal password only, since that is the account involved.',
        'Change the portal password immediately and anywhere it was reused (the email account, given the shared password); turn on MFA where off; review sign-in activity and sign out unfamiliar sessions; report to the IT contact with the timeline.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A possibly submitted password is acted on immediately; waiting donates the head start. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. Deleting evidence changes nothing about the credential and erases the timeline. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. Because the password was shared, the email account holds the same stolen key. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA and Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Correct. Rotation including reused copies, MFA, session review, and a factual report — the full recovery set.',
      ],
      reviewLessonId: 'm9-l5',
      reviewLessonIdsByOption: [['m9-l5'], ['m9-l5'], ['m9-l1', 'm9-l5'], []],
    },
  ],
}
export const exam: Assessment = {
  id: 'm9-exam',
  title: 'Accounts and Security Hygiene Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm9-exam-e1',
      prompt: 'Which is an example of two-factor authentication?',
      options: [
        'Entering your password twice.',
        'A password plus a one-time code from your phone.',
        'A password plus your username.',
        'Two different passwords for two accounts.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The same factor type twice is still one factor. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Correct. Something you know plus something you have: two different factor types.',
        'Wrong. A username identifies you; it is not a proof factor. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Wrong. That is two single-factor accounts, not two factors on one account. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
      ],
      reviewLessonId: 'm9-l1',
      reviewLessonIdsByOption: [['m9-l1'], [], ['m9-l1'], ['m9-l1']],
    },
    {
      id: 'm9-exam-e2',
      prompt: 'Which password approach matches current NIST and CISA guidance?',
      options: [
        'Short passwords with symbols, changed every month.',
        'One strong password reused only on important accounts.',
        'Long, unique passwords from a password manager, with changes forced only on evidence of compromise.',
        'A dictionary word plus your birth year, which is easy to remember.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Composition tricks and forced monthly changes are outdated guidance; length wins. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Wrong. Reuse on any accounts lets one breach unlock all of them. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Correct. Length, uniqueness, a manager, and no forced rotation.',
        'Wrong. Word-plus-personal-detail patterns are among the first guesses and appear on common-password lists. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
      ],
      reviewLessonId: 'm9-l1',
      reviewLessonIdsByOption: [['m9-l1'], ['m9-l1'], [], ['m9-l1']],
    },
    {
      id: 'm9-exam-e3',
      prompt: 'Which detail is the most reliable phishing warning sign in an email?',
      options: [
        'It includes the company logo.',
        'It is addressed to your correct first name.',
        'It arrives in the morning.',
        'The sender address imitates a real domain with small changes, and the link destination does not match its text.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Logos are copied trivially and prove nothing. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Names are harvested from breaches and social media; personalization is easy to fake. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Arrival time carries no signal either way. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Correct. The checkable, hard-to-fake clues are the real sender address and the true link destination.',
      ],
      reviewLessonId: 'm9-l2',
      reviewLessonIdsByOption: [['m9-l2'], ['m9-l2'], ['m9-l2'], []],
    },
    {
      id: 'm9-exam-e4',
      prompt: 'A text claims your delivery failed and gives a link and a deadline. What is the correct response?',
      options: [
        'Do not click; check the delivery through the company\'s official app or a bookmark you already trust; forward the text to 7726 (SPAM); then delete it.',
        'Click the link to see whether the page looks real.',
        'Reply STOP to test whether the sender is legitimate.',
        'Forward the text to a colleague to get a second opinion.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Known-channel verification, official reporting, then deletion.',
        'Wrong. The page is built to look real; clicking also confirms your number is active. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Replying confirms the number is live and engages the attacker. Review Lesson 2 — Recognize Phishing and Social Engineering.',
        'Wrong. Forwarding spreads the lure; report through official channels instead. Review Lesson 2 — Recognize Phishing and Social Engineering.',
      ],
      reviewLessonId: 'm9-l2',
      reviewLessonIdsByOption: [[], ['m9-l2'], ['m9-l2'], ['m9-l2']],
    },
    {
      id: 'm9-exam-e5',
      prompt: 'Why do prompt software updates matter for security?',
      options: [
        'Updates remove advertisements.',
        'Updates fix flaws that are already known, and attackers target devices that have not installed the fix; automatic updates remove reliance on memory.',
        'Updates are required for the device to connect to Wi-Fi.',
        'Updates mainly change the wallpaper and icons.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Advertising is unrelated to the security purpose of updates. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Correct. This is CISA\'s reasoning, and it is why "install as soon as possible" plus automatic updates are the guidance.',
        'Wrong. Connectivity does not depend on being current. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Cosmetic changes are incidental; security fixes are the point. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
      ],
      reviewLessonId: 'm9-l3',
      reviewLessonIdsByOption: [['m9-l3'], [], ['m9-l3'], ['m9-l3']],
    },
    {
      id: 'm9-exam-e6',
      prompt: 'On public Wi-Fi, which behavior set is correct?',
      options: [
        'Join the strongest-signal network; enable file sharing; stay signed in to everything for convenience.',
        'Any network named after the venue is safe, so no checks are needed.',
        'Turn off the laptop\'s encryption so the network runs faster.',
        'Confirm the exact hotspot name with the venue; choose the public/no-sharing profile; keep sensitive accounts and data off the network; log out when done.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Signal strength is not identity (evil twins exploit it), sharing exposes your files, and staying signed in extends exposure. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Look-alike names are the standard trick; verify with the venue. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Wrong. Disabling encryption weakens the device everywhere and has nothing to do with network speed. Review Lesson 3 — Updates, Screen Locks, Devices, and Safer Wi-Fi.',
        'Correct. Verify the network, lock down the profile, limit what you do, and sign out.',
      ],
      reviewLessonId: 'm9-l3',
      reviewLessonIdsByOption: [['m9-l3'], ['m9-l3'], ['m9-l3'], []],
    },
    {
      id: 'm9-exam-e7',
      prompt: 'A contractor asks you to email them your API key so they can "finish the integration." What should you do?',
      options: [
        'Email it, since email inside the company is private.',
        'Paste it into a shared document with restricted access instead.',
        'Refuse: secrets never travel by message; direct them to request their own key through the service\'s official process, and report the request.',
        'Change one character of the key and send that.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Email stores and forwards the secret to multiple servers and inboxes; it is never a secrets channel. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Wrong. A shared document is still a copy in another system; keys are issued, not passed around. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Correct. Each person or system gets its own credential through the service itself; requests for yours are reported.',
        'Wrong. An altered key is useless to them and proves nothing; the correct answer is issuing their own. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
      ],
      reviewLessonId: 'm9-l4',
      reviewLessonIdsByOption: [['m9-l4'], ['m9-l4'], [], ['m9-l4']],
    },
    {
      id: 'm9-exam-e8',
      prompt: 'While checking a dataset, you find a column of what appear to be real customer email addresses that the task does not need. What is the right move?',
      options: [
        'Delete the column quietly and keep working.',
        'Use the column only for internal testing.',
        'Stop, do not forward the file, report the unexpected personal data to the data owner, and request a de-identified version.',
        'Copy the column into a separate file for safekeeping.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Quiet deletion hides the exposure and leaves other copies in circulation. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Wrong. Unneeded personal data does not become acceptable because the use is internal. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
        'Correct. Contain, report, and continue only with data the task permits.',
        'Wrong. Copying creates another exposure, the opposite of containment. Review Lesson 4 — Protect Evaluation Data, Personal Data, and Secrets.',
      ],
      reviewLessonId: 'm9-l4',
      reviewLessonIdsByOption: [['m9-l4'], ['m9-l4'], [], ['m9-l4']],
    },
    {
      id: 'm9-exam-e9',
      prompt: 'Which sequence is the correct order for responding to a suspicious sign-in alert?',
      options: [
        'Stop and contain; verify through a channel you already know; report through official channels; recover by changing credentials and scanning.',
        'Recover first so the attacker cannot keep access, then contain, then verify, then report.',
        'Report, recover, verify, contain.',
        'Delete the message, then change nothing unless harm appears.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Contain, verify, report, recover — each step limits the damage the previous one revealed.',
        'Wrong. Recovering before you have contained and verified can happen against the wrong account while the prompt is still live. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. Reporting before containing or verifying leaves the active threat running. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. Silence plus inaction leaves any stolen credential valid and colleagues unwarned. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
      ],
      reviewLessonId: 'm9-l5',
      reviewLessonIdsByOption: [[], ['m9-l5'], ['m9-l5'], ['m9-l5']],
    },
    {
      id: 'm9-exam-e10',
      prompt: 'Your phone shows an MFA approval prompt you did not trigger. What is the complete correct response?',
      options: [
        'Approve it once so the notifications stop.',
        'Ignore it; prompts expire on their own, so nothing is needed.',
        'Turn off MFA so the prompts stop.',
        'Deny the prompt; treat the password as known to someone else; change it (and any reused copies); report to your IT contact.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Approving hands the account to whoever triggered the prompt. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. The expiring prompt closes one attempt, but the password it implies is stolen stays valid. Review Lesson 5 — Case Study: A Suspicious Sign-In and Attachment.',
        'Wrong. Disabling MFA removes the barrier that just stopped the attack. Review Lesson 1 — Accounts, Authentication, Passwords, and MFA.',
        'Correct. Deny, rotate including reused copies, and report — the unexpected prompt is evidence, not noise.',
      ],
      reviewLessonId: 'm9-l5',
      reviewLessonIdsByOption: [['m9-l5'], ['m9-l5'], ['m9-l1'], []],
    },
  ],
}
