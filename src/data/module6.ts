import type { Assessment, Lesson } from '@/types/learning'

// Module 6 — How the Internet Works.
// Drafted to match src/data/module1.ts. Do not renumber IDs.
// All scenarios, logs, and product names are explicitly labeled simulations.

export const lessons: Lesson[] = [
  {
    id: 'm6-l1',
    number: 1,
    title: 'Internet, Web, Browsers, and URLs',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator tell an internet-connection problem apart from a website or browser problem when a web-based AI tool fails to load.',
    goal: 'By the end of this lesson you can explain the difference between the internet and the web, name the roles of browsers, clients, and servers, and take apart the pieces of a URL.',
    why: 'Almost every AI evaluation tool you will use at work is a website. When one fails to load, your first job is to say where the failure is: your connection, your browser, the address, or the server. That is impossible without a mental map of the internet, the web, and URLs.',
    explanation: [
      'The internet is the physical and technical infrastructure: a global network of networks built from cables, routers, and Internet Service Providers (ISPs), all agreeing on shared rules for moving data. Module 5 covered routers, IP addresses, and DNS; this module builds on them. The internet carries many different services at once — web pages, email, video calls, and more.',
      'The World Wide Web (the web) is one service that runs on top of the internet: a vast collection of linked pages and files stored on servers and viewed through browsers. The internet and the web are not the same thing. Email travels over the internet but is not the web; a phone call app uses the internet but is not the web. The web is the part that browsers speak.',
      'The two roles in every web interaction are the client and the server. The client is your device plus its web software — usually a browser such as Edge, Chrome, or Firefox. The server is a computer that stores websites and answers requests by sending copies of pages and files. When you open a page, the page\'s code travels from the server to your client, and your browser assembles and displays it.',
      'A URL (Uniform Resource Locator) is the address of one specific resource on the internet. Its main parts: the scheme (for example https) says which protocol to use; the domain name (for example example.org, possibly with a subdomain like portal.example.org) says which server; the path (for example /reports/list) says which resource on that server; optional parameters after a question mark (for example ?id=42, with pairs joined by &) pass extra information; and an optional anchor after # names a spot inside the page — the anchor is never sent to the server.',
      'What happens when you press Enter on a URL, in outline: the browser asks DNS (the internet\'s address book) for the IP address behind the domain name; it sends an HTTP request to that server; the server answers with a status and then sends the page\'s files — HTML, styling, scripts, images — in small chunks called packets; the browser assembles the chunks into the page you see. Lesson 2 covers requests, responses, and status codes in detail.',
      'A brief web history. The internet began as a US-government-funded research network in the late 1960s and grew into public infrastructure during the 1980s. The web is much younger: the British scientist Tim Berners-Lee invented it at CERN in 1989 so that researchers at universities and institutes around the world could share information instantly. The first website described the web project itself and was hosted at info.cern.ch. On 30 April 1993 CERN placed the web software in the public domain, which allowed it to spread worldwide. The order matters for troubleshooting: the internet came first, and the web rides on it — so a broken web page does not mean a broken internet connection.',
    ],
    analogy:
      'Think of the internet as a country\'s entire postal road network: roads, sorting offices, and trucks, able to carry many kinds of mail. The web is just one delivery service that uses those roads — letters in a standard envelope format that any post office can handle. Your browser is your front door and letter opener: parcels arrive there and get unpacked into something readable. A URL is the address written on the envelope: the country and courier (the scheme), the town (the domain), the building (the path), apartment details (the parameters), and a note saying "hand it to the person at desk 3" (the anchor, which only matters once the letter is opened).',
    workedExample: {
      title: 'Step by step',
      steps: [
        'Situation: A teammate messages you: "Open https://portal.example.org/evals/report?id=17#summary and tell me what you see." (example.org is a domain officially reserved for documentation and practice.)',
        'Take the URL apart before clicking: scheme = https; domain = portal.example.org (portal is a subdomain of example.org); path = /evals/report; parameter = id=17; anchor = #summary (a section inside the page).',
        'Predict the journey: the browser asks DNS for the IP address of portal.example.org, sends an HTTP request for the path /evals/report with the parameter id=17, receives files in packets, assembles the page, and scrolls to the summary section.',
        'Note what each piece would mean if it failed: no internet connection → nothing resolves; wrong domain → wrong server or no server; wrong path → the server answers but says it cannot find the resource (Lesson 2 calls this a 404).',
        'Conclusion: you can now describe precisely where in the chain a failure sits — connection, address, server, or page — which is the core skill of this module.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes',
      steps: [
        'Open your browser and type example.org into the address bar, then press Enter. (This is a safe, reserved documentation site.)',
        'Look at the address bar now: the browser probably added https:// in front. That is the scheme it chose for you.',
        'Hover your mouse over the link on the page without clicking. Most browsers preview the real destination in a corner of the window. Read it. (Browser preview behavior varies; if you see no preview, check your browser\'s current documentation.)',
        'On paper, write down the full address of one work tool you use and label its scheme, domain, and path. If you cannot find the parts, review this lesson\'s Plain explanation.',
        'On your Samsung phone: open the same site, tap the address bar once, and notice the phone reveals the full URL — phones hide most of it by default.',
        'There is nothing to submit. Being able to see and label a URL is the skill.',
      ],
    },
    mistakes: [
      'Using "the internet" and "the web" as synonyms. The internet is the network infrastructure; the web is one service using it. The difference matters when you report where a failure lives.',
      'Thinking the browser is the internet. A browser is one client app; email and other apps use the same connection without any browser.',
      'Skipping the URL\'s parts. The domain, path, parameters, and anchor answer different questions; reading only the visible text wastes the information the address gives you.',
      'Assuming the anchor (#section) is sent to the server. It is not — it only tells your browser where to scroll after the page arrives.',
      'Believing www. is a required part of every web address. It is just a conventional subdomain; many sites work with or without it.',
    ],
    quickCheck: [
      {
        id: 'm6-l1-q1',
        prompt: 'What is the relationship between the internet and the web?',
        options: [
          'They are two names for the same thing.',
          'The web is the physical infrastructure and the internet is a service on it.',
          'The internet is the global network infrastructure; the web is one service (linked pages viewed in browsers) that runs on top of it.',
          'The internet is a program you install on your computer.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Email, for example, uses the internet without being part of the web — so the two cannot be identical. Review this lesson\'s Plain explanation, paragraphs 1 and 2.',
          'Wrong. This is backwards. The network of cables, routers, and ISPs is the internet; the web rides on it.',
          'Correct. The web is one of many services — alongside email and calls — carried by the internet\'s infrastructure.',
          'Wrong. The internet is a network of networks, not an app; your browser is an app, but it is a client of the web, not the internet itself.',
        ],
        reviewLessonId: 'm6-l1',
      },
      {
        id: 'm6-l1-q2',
        prompt: 'In the URL https://portal.example.org/evals/report?id=17#summary, which part is the path?',
        options: [
          'https',
          'portal.example.org',
          '/evals/report',
          '#summary',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. https is the scheme — the protocol the browser will use. Review this lesson\'s URL paragraph.',
          'Wrong. portal.example.org is the domain name — it identifies which server to contact.',
          'Correct. The path names the specific resource on that server: /evals/report.',
          'Wrong. #summary is the anchor, a position inside the page that is never sent to the server.',
        ],
        reviewLessonId: 'm6-l1',
      },
      {
        id: 'm6-l1-q3',
        prompt: 'You press Enter on a URL. What happens first, according to MDN\'s description?',
        options: [
          'The browser asks DNS for the IP address behind the domain name.',
          'The browser contacts CERN, which runs the web.',
          'The browser displays the page from its memory without any network traffic.',
          'The URL is emailed to the website\'s owner for approval.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. DNS is the address book: the browser resolves the domain to an IP address, then sends an HTTP request there.',
          'Wrong. CERN is where the web was invented in 1989; it does not operate the web, which is decentralized across millions of independent servers. Review this lesson\'s history paragraph.',
          'Wrong. A page only displays after files travel from a server; a saved cached copy is an exception, not the rule.',
          'Wrong. Web requests are direct client-to-server messages; no approval email is involved.',
        ],
        reviewLessonId: 'm6-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Internet',
        definition: 'The global network of networks — cables, routers, ISPs, and shared rules — that carries many services including the web.',
      },
      {
        term: 'World Wide Web',
        definition: 'One service running on the internet: linked pages and files stored on servers and viewed through browsers.',
      },
      {
        term: 'Browser',
        definition: 'The client application (Edge, Chrome, Firefox, and similar) that requests web resources and assembles them into the page you see.',
      },
      {
        term: 'Client / server',
        definition: 'The two roles in a web interaction: the client (your device and browser) asks; the server (a computer storing the site) answers.',
      },
      {
        term: 'URL (Uniform Resource Locator)',
        definition: 'The address of one specific resource, with scheme, domain name, path, optional parameters, and an optional anchor.',
      },
      {
        term: 'Domain name',
        definition: 'The human-readable name of a server location in a URL, for example portal.example.org.',
      },
      {
        term: 'DNS (Domain Name System)',
        definition: 'The internet\'s address book: it matches a domain name you typed to the IP address of the server behind it.',
      },
    ],
    recallCards: [
      {
        id: 'M6L1-RC1',
        front: 'What is the difference between the internet and the web?',
        back: 'The internet is the global network infrastructure; the web is one service (linked pages in browsers) that runs on top of it.',
      },
      {
        id: 'M6L1-RC2',
        front: 'Name the two roles in every web interaction and who plays them.',
        back: 'Client (your device plus its browser, which requests) and server (a computer storing the site, which answers with files).',
      },
      {
        id: 'M6L1-RC3',
        front: 'Name the main parts of a URL in order.',
        back: 'Scheme, domain name, path, optional parameters after ?, optional anchor after #.',
      },
      {
        id: 'M6L1-RC4',
        front: 'Which part of a URL is never sent to the server?',
        back: 'The anchor (the part after #); it only tells the browser where to position the received page.',
      },
      {
        id: 'M6L1-RC5',
        front: 'Who invented the web, where, and when — and what happened on 30 April 1993?',
        back: 'Tim Berners-Lee at CERN in 1989; on 30 April 1993 CERN put the web software in the public domain, allowing it to spread.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "How does the Internet work?" — supports the internet as a network of networks (routers, ISPs) and its 1960s research origin growing into public infrastructure in the 1980s',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work',
      },
      {
        title:
          'MDN, "How the web works" — supports clients/servers, DNS lookup, HTTP request, packet delivery, and browser assembly of the page',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      },
      {
        title:
          'CERN, "The birth of the Web" — supports Tim Berners-Lee inventing the web at CERN in 1989, the first site at info.cern.ch, and the 30 April 1993 public-domain release',
        url: 'https://home.cern/science/computing/birth-web',
      },
      {
        title:
          'MDN, "What is a URL?" — supports URL anatomy: scheme, domain, path, parameters, anchor, and the anchor never being sent to the server',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Browser address-bar and link-preview behavior varies between browsers and changes over time; verify against your current browser\'s documentation. The internet-versus-web distinction and URL anatomy are stable standards.',
    ],
    verifyItems: [
      'Confirm the two MDN Learn pages still exist at these URLs; MDN reorganized its Learn section in 2024–2025, so check for redirects.',
      'Confirm the CERN page still states the 1989 invention and the 30 April 1993 public-domain release. (Historical facts, low risk.)',
      'Confirm example.org is still reserved for documentation use before using it in any new example.',
    ],
  },
  {
    id: 'm6-l2',
    number: 2,
    title: 'Requests, Responses, Servers, and Status Codes',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets you read the status code behind a failed page load and say whether the problem sits with your request, the address, or the service itself.',
    goal: 'By the end of this lesson you can describe the request-response cycle, name the parts of a request and a response, and read the common HTTP status codes by their class.',
    why: 'A browser message like 404 or 503 is not decoration; it is the server\'s official verdict on what went wrong. Evaluators who read status codes write precise reports — "the submit endpoint returned 500" — instead of "it did not work," and precise reports get fixed.',
    explanation: [
      'HTTP (Hypertext Transfer Protocol) is the language that web clients and servers speak. The cycle is always the same shape: the client sends a request, the server processes it, and the server sends back a response. HTTP is stateless, meaning each request is independent — the protocol itself carries no memory of previous requests. Lesson 3 shows how cookies work around this to keep you signed in.',
      'A request has four parts. The method is the verb saying what you want: GET retrieves a resource; POST sends data (for example a form\'s answers) and usually causes a change or side effect on the server. The URL says which resource. Headers are small named pieces of information about the request — for example which browser is asking or what content types it accepts. The optional body carries the data being sent with methods like POST.',
      'A response has three parts. The status code is a three-digit verdict. Headers carry information about the response, such as its content type. The body carries the content itself — the page, the image, or the data.',
      'Status codes are grouped by their first digit. 1xx: informational (rarely seen directly). 2xx: success — 200 OK means the request succeeded. 3xx: redirection — 301 Moved Permanently means the resource now lives at a new address given in the response. 4xx: client error, meaning the request side has the problem — 400 Bad Request (the server cannot process the request as sent), 401 Unauthorized (you must authenticate first), 403 Forbidden (the server knows who you are but will not allow it), 404 Not Found (no such resource at that address). 5xx: server error, meaning the service side has the problem — 500 Internal Server Error (a generic failure inside the service) and 503 Service Unavailable (the service is not ready, often maintenance or overload, and usually temporary).',
      'The first digit is the fastest diagnostic you own: 4xx says "look at what was asked"; 5xx says "look at the service." A "server" is also software, not just a machine — one physical machine can run many services, and a 500 comes from the service software hitting an internal problem. Whenever you report a web failure, record the exact status code and any message shown; both are evidence.',
    ],
    analogy:
      'Imagine a busy order counter at a depot. You hand in an order slip (the request): it names what you want done (the method), which shelf (the URL), and notes about you (the headers), sometimes with a parcel attached (the body). The clerk returns a stamped ticket (the response): a stamp code plus the goods or a note. Stamp 200 means "served, here it is." Stamp 301 means "that shelf moved; here is the new location." Stamps in the 400s mean the slip itself has a problem — unreadable (400), you have not shown your pass (401), your pass does not cover this shelf (403), no such shelf (404). Stamps in the 500s mean the depot failed: something broke inside (500) or the counter is closed for restocking (503). The first digit tells you which side of the counter must act.',
    workedExample: {
      title: 'Step by step (simulated exchanges)',
      steps: [
        'Situation: All request and response lines below are simulated for practice; they are not real network captures.',
        'Exchange one: GET /evals from portal.example.org → response 200 OK with the page in the body. Reading: success; the files arrive and the browser assembles the page.',
        'Exchange two: GET /evalz (a typo) → 404 Not Found. First digit 4: the request side. The address names a resource the server does not have. Action: fix the URL.',
        'Exchange three: GET /admin without being signed in → 401 Unauthorized. First digit 4 again, but a different cause: authentication is required. Action: sign in, then retry.',
        'Exchange four: GET /evals during the service\'s maintenance window → 503 Service Unavailable. First digit 5: the service side. Action: wait and retry later; report only if it persists.',
        'Notice the method used in all four: same tool, four verdicts, four different owners of the problem — decided by reading the code before changing anything.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Open your browser and go to example.org.',
        'Press F12 to open the browser\'s developer tools, then open the Network tab. (Developer-tools layout differs between browsers and versions; if your browser looks different, check its current documentation.)',
        'Reload the page with the Network tab open. You will see a list of requests the browser made — the page itself plus its files.',
        'Click the first entry (the page itself) and find its status code — you should see 200. Look for the response headers listed beneath it.',
        'Now type a deliberately wrong path, for example example.org/no-such-page, and watch the Network tab: the entry should show 404. You have just produced and read a real client-error verdict.',
        'Close the developer tools. Nothing to submit — reading a live status code once is the skill.',
      ],
    },
    mistakes: [
      'Treating every error as "the site is down." A 404 is not an outage; the first digit separates your-side problems from service-side problems.',
      'Blaming the internet connection for a 404. A 404 proves the connection worked — the server answered; it simply has no resource at that address.',
      'Ignoring the exact wording and number. "Error" is not a diagnosis; 401, 403, and 404 have different owners and different fixes.',
      'Assuming a 200 means the content is correct. 200 only means the request succeeded; judging the content is still your job as an evaluator.',
      'Thinking POST and GET are interchangeable. GET retrieves and should not change anything; POST sends data and often causes a change on the server.',
    ],
    quickCheck: [
      {
        id: 'm6-l2-q1',
        prompt: 'A page returns 404 Not Found. What does it mean?',
        options: [
          'The server answered, but it has no resource at the requested address — a client-side (request) problem such as a wrong URL.',
          'The service is down for maintenance.',
          'Your internet connection dropped mid-request.',
          'You must sign in before viewing the page.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. First digit 4 marks a client error: the request reached a working server that cannot find that resource.',
          'Wrong. Maintenance and overload are 5xx territory (503). A 404 says the server is up and answering. Review this lesson\'s status-class paragraph.',
          'Wrong. A dropped connection produces no server answer at all; a 404 is itself a complete, successful answer from the server.',
          'Wrong. That is 401 Unauthorized. 404 concerns the address, not authentication.',
        ],
        reviewLessonId: 'm6-l2',
      },
      {
        id: 'm6-l2-q2',
        prompt: 'Which list correctly names the parts of an HTTP response?',
        options: [
          'Method, URL, headers, body.',
          'Status code, headers, and usually a body.',
          'Scheme, domain, path, anchor.',
          'Cookies, cache, sessions.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Method and URL belong to the request, not the response. Review this lesson\'s request and response paragraphs.',
          'Correct. The server answers with a three-digit status, descriptive headers, and (usually) the content in the body.',
          'Wrong. Those are parts of a URL, which is a component of a request. Review this lesson\'s response paragraph.',
          'Wrong. Cookies and cache are browser mechanisms built around HTTP, not the structural parts of one response.',
        ],
        reviewLessonId: 'm6-l2',
      },
      {
        id: 'm6-l2-q3',
        prompt: 'During an evaluation run, the tool returns 503 Service Unavailable. What is the best reading?',
        options: [
          'You typed the address wrong.',
          'Your sign-in has expired.',
          'The service itself is not ready to handle the request — commonly maintenance or overload — and the condition is usually temporary.',
          'The page moved permanently to a new address.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. A wrong address produces 404, a 4xx client error. 503 is a 5xx server-side verdict. Review this lesson\'s status-class paragraph.',
          'Wrong. An expired sign-in produces 401, not 503.',
          'Correct. First digit 5 names the service side; 503 specifically means not ready right now, so waiting and retrying is the reasonable action.',
          'Wrong. That is 301 Moved Permanently, a 3xx redirection.',
        ],
        reviewLessonId: 'm6-l2',
      },
    ],
    keyTerms: [
      {
        term: 'HTTP (Hypertext Transfer Protocol)',
        definition: 'The application protocol that defines the language clients and servers use to request and deliver web resources.',
      },
      {
        term: 'Request',
        definition: 'The message a client sends: a method, a URL, headers, and sometimes a body of data.',
      },
      {
        term: 'Response',
        definition: 'The message a server returns: a status code, headers, and usually a body containing the content.',
      },
      {
        term: 'Method',
        definition: 'The verb of a request saying what to do; GET retrieves, POST sends data and usually causes a change.',
      },
      {
        term: 'Header',
        definition: 'A named piece of information attached to a request or response, such as content type or browser identity.',
      },
      {
        term: 'Status code',
        definition: 'The three-digit verdict in every response, grouped by first digit: 2xx success, 3xx redirection, 4xx client error, 5xx server error.',
      },
      {
        term: 'Stateless',
        definition: 'A protocol property where each request is independent and carries no memory of earlier requests.',
      },
    ],
    recallCards: [
      {
        id: 'M6L2-RC1',
        front: 'Name the four parts of an HTTP request.',
        back: 'Method (verb), URL (target), headers (information about the request), and an optional body (data being sent).',
      },
      {
        id: 'M6L2-RC2',
        front: 'Name the parts of an HTTP response.',
        back: 'Status code (three-digit verdict), headers, and usually a body with the content.',
      },
      {
        id: 'M6L2-RC3',
        front: 'What does each status-code class mean: 2xx, 3xx, 4xx, 5xx?',
        back: '2xx success; 3xx redirection; 4xx client error (the request side); 5xx server error (the service side).',
      },
      {
        id: 'M6L2-RC4',
        front: 'What is the difference between 401 and 404?',
        back: '401 means you must authenticate first; 404 means the server has no resource at the requested address.',
      },
      {
        id: 'M6L2-RC5',
        front: 'Why does a 404 prove your internet connection worked?',
        back: 'A 404 is a complete answer from the server — the request travelled there and back successfully; the problem is the address, not the connection.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "Overview of HTTP" — supports the client-server request/response cycle, HTTP at the application layer, and HTTP being stateless but not sessionless',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      },
      {
        title:
          'MDN, "HTTP messages" — supports the structure of requests (method, target, headers, body) and responses (status line, headers, body)',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
      },
      {
        title:
          'MDN, "HTTP response status codes" — supports the five classes and the meanings of 200, 301, 400, 401, 403, 404, 500, and 503',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status',
      },
      {
        title:
          'RFC 9110, "HTTP Semantics" (IETF, June 2022) — the current Internet Standard definition of HTTP methods, status codes, and header semantics',
        url: 'https://www.rfc-editor.org/rfc/rfc9110',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Method and status-code semantics are fixed by RFC 9110 (2022, Internet Standard STD 97) and change rarely. Browser developer-tools layout and wording change between versions; verify the Network-tab steps against your browser\'s current documentation.',
    ],
    verifyItems: [
      'Confirm the MDN HTTP Guides and Reference URLs still resolve; MDN moved HTTP content into Guides/Reference subtrees in 2024–2025.',
      'Confirm RFC 9110 is still the current HTTP Semantics standard (it obsoleted the RFC 7230–7235 series).',
      'Confirm the Try it steps still match current browser developer tools; re-word if the Network tab layout changed.',
    ],
  },
  {
    id: 'm6-l3',
    number: 3,
    title: 'HTTPS, Cookies, Sessions, and Cache',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This explains why a web AI tool sometimes "forgets" you or shows an old version, and when clearing cache or cookies is — and is not — a sensible diagnostic step.',
    goal: 'By the end of this lesson you can say what HTTPS does and does not guarantee, how cookies and sessions let a stateless web remember you, and how the browser cache can show stale content.',
    why: 'Two of the most common causes of "the tool behaves differently for me than for my colleague" are expired sessions and stale cached copies. An evaluator who knows these mechanisms can separate local browser state from a genuine service problem before filing a report.',
    explanation: [
      'HTTPS is HTTP sent over an encrypted connection, using a security layer called TLS. It gives you two guarantees: other parties on the network cannot read or alter your traffic, and the site proves its identity with a certificate before the exchange begins. Just as important is what HTTPS does not guarantee: it says nothing about whether the site\'s content is honest or safe. A padlock means the connection is encrypted — nothing more. A fraudulent site can have a perfectly valid padlock.',
      'Cookies are small name-value pairs that a server stores in your browser by sending a Set-Cookie header in a response. On later requests to the same site, the browser sends them back automatically in a Cookie header. Cookies have a lifetime: session cookies vanish when the browsing session ends; persistent cookies carry an expiry date or maximum age. Their main uses are session management (sign-in state), personalization (preferences such as language), and — controversially — tracking.',
      'Sessions are how a stateless protocol (Lesson 2) remembers you. After you sign in, the server creates a session ID and stores it on you in a cookie. Every later request carries that ID, and the server looks it up to know who is asking. Sessions expire. When yours does, the site quietly stops recognizing you: pages may bounce you to the sign-in screen or return 401. That is not the tool "breaking"; it is your membership lapsing.',
      'The browser cache stores copies of files (pages, scripts, images) so the next visit loads faster and uses less network. A stored copy is considered fresh for a limited time; after that it is stale. The failure mode that matters to you: a stale copy can keep showing an old version of a tool even after the server was fixed or updated. A force reload (Ctrl + F5) bypasses the cache and asks the server for fresh copies. Clearing site data removes a site\'s cookies and cached files — effective, but it also signs you out, so use it deliberately, not blindly.',
      'Evaluator rules of thumb: before reporting a web tool as broken, check whether you are still signed in, try a force reload, and try the tool in a private (incognito) window, which starts without your stored cookies or cache for that session. If the tool works in a private window but not in your normal window, the difference is your local browser state, not the service. Never clear all browsing data as a first step — target the one site, and only after you have recorded the evidence.',
    ],
    analogy:
      'Picture a members-only club. HTTPS is the sealed envelope your letters travel in: no one can read or swap the contents in transit, and the club\'s seal proves the letterhead is genuine — but the club could still print nonsense inside. Your session cookie is the membership card the club issued when you joined tonight: you show it at every door, and it expires when the evening ends. The browser cache is a photocopy of the menu you took home last week: handy and fast, but the kitchen may have changed the specials since — asking for tonight\'s menu (a force reload) settles it.',
    workedExample: {
      title: 'Step by step (simulated exchange lines)',
      steps: [
        'Situation: All header lines and identifiers below are simulated for practice; they are not real captures and contain no real credentials.',
        'Sign-in: you submit the sign-in form. The simulated response includes Set-Cookie: session=SIM-EXAMPLE-001. Your browser stores that name-value pair.',
        'Next page: your browser automatically sends Cookie: session=SIM-EXAMPLE-001 with the request. The server looks up the ID and knows it is still you — statelessness worked around.',
        'A week later: the session has expired server-side. The same request now returns 401 and the app shows the sign-in screen again. Diagnosis: expired session, fix: sign in again. Not a bug.',
        'Version mismatch: a colleague sees the tool\'s updated page; you still see yesterday\'s. Your browser had kept a cached copy. A force reload (Ctrl + F5) fetches the fresh files and the versions match. Diagnosis: stale cache, not a server fault.',
        'Notice the pattern: each symptom was matched to one mechanism — session cookie or cache — using a test (private window, force reload) before any conclusion.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Open a website you already use and click the padlock or tune icon at the left of the address bar to view site information. Find the entry for cookies or site data and look — read-only — at how many cookies the site has stored. (Menu wording varies by browser and version; check your browser\'s current help if it differs.)',
        'Do not delete anything yet. Just note that these small entries are how the site recognizes you.',
        'Pick any page and press Ctrl + F5 (force reload). Watch it reload a little differently — the browser just bypassed its cached copies and asked the server for fresh files.',
        'Open a private (InPrivate/incognito) window and visit the same site. Notice you are signed out there: a private window starts without your stored cookies and cache. Close the private window — its data is discarded.',
        'There is nothing to submit. Knowing where these levers are is the skill; pulling them blindly is the mistake.',
      ],
    },
    mistakes: [
      'Believing the padlock certifies a site\'s honesty. HTTPS guarantees encrypted transport and server identity, not truthful content.',
      'Clearing all cookies and cache as a first resort. It signs you out everywhere and destroys evidence; target one site, and only after recording symptoms.',
      'Confusing cache with cookies. Cookies are small identity/preference pairs sent back to the server; the cache is stored copies of files kept for speed. Different mechanisms, different fixes.',
      'Concluding "the server was fixed" when a private window works. It means your normal window\'s local state (cookies or cache) was the difference — a local cause.',
      'Assuming a session lasts forever. Sessions expire by design; being bounced to sign-in is often normal behavior, not a defect.',
    ],
    quickCheck: [
      {
        id: 'm6-l3-q1',
        prompt: 'What does HTTPS actually guarantee about a website?',
        options: [
          'The site\'s content is honest and safe.',
          'The site will load faster than an HTTP site.',
          'The connection is encrypted and the server proved its identity with a certificate — while the content itself could still be false or harmful.',
          'The site stores no cookies.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Encryption protects data in transit; it cannot judge whether a page\'s content is truthful. A fraudulent site can have a valid padlock. Review this lesson\'s HTTPS paragraph.',
          'Wrong. HTTPS is a security property, not a speed property; speed is where the cache (same lesson) matters.',
          'Correct. Transport encryption plus server identity — and explicitly nothing about honesty.',
          'Wrong. HTTPS and cookies are unrelated mechanisms; HTTPS sites set cookies constantly.',
        ],
        reviewLessonId: 'm6-l3',
      },
      {
        id: 'm6-l3-q2',
        prompt: 'HTTP is stateless, yet a site keeps you signed in across many pages. How?',
        options: [
          'The server remembers every visitor\'s IP address permanently.',
          'HTTPS keeps a permanent connection open to you.',
          'The browser stays on the site the whole time, so no memory is needed.',
          'The server stores a session ID in a cookie, and your browser sends that ID back with each request so the server can look you up.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. IP addresses are not a sign-in mechanism, and "permanently" contradicts how stateless requests work. Review this lesson\'s Sessions paragraph.',
          'Wrong. HTTPS encrypts transport; it does not create identity or memory.',
          'Wrong. Even a continuous visit is made of many independent requests; the site still needs a way to tie them to you.',
          'Correct. The session ID cookie is the standard workaround for statelessness: sent automatically with each request, looked up by the server, and expired by design.',
        ],
        reviewLessonId: 'm6-l3',
      },
      {
        id: 'm6-l3-q3',
        prompt: 'A colleague sees a tool\'s newly updated page; you still see the old version at the same URL. What is the most likely cause and the right first test?',
        options: [
          'Your account was banned; contact support.',
          'The server is showing different content to different users by design.',
          'Your browser is showing a stale cached copy; do a force reload (Ctrl + F5) to fetch fresh files.',
          'Your HTTPS certificate has expired.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Nothing in the symptom points to an account action, and guessing first violates the evidence-first routine. Review this lesson\'s evaluator rules.',
          'Wrong. Possible in principle, but far less common than stale cache; test the cheap local explanation first.',
          'Correct. This is the classic stale-cache signature from this lesson: same URL, old content, cured by bypassing the cache.',
          'Wrong. A certificate problem produces a browser security warning, not an old-looking page.',
        ],
        reviewLessonId: 'm6-l3',
      },
    ],
    keyTerms: [
      {
        term: 'HTTPS',
        definition: 'HTTP over an encrypted (TLS) connection; guarantees transport encryption and server identity, not content honesty.',
      },
      {
        term: 'Cookie',
        definition: 'A small name-value pair a server stores in your browser (Set-Cookie) that the browser sends back on later requests (Cookie header).',
      },
      {
        term: 'Session',
        definition: 'A server-issued identifier kept in a cookie that ties your separate requests together; expires by design.',
      },
      {
        term: 'Cache',
        definition: 'The browser\'s stored copies of web files, kept for speed; copies are fresh for a limited time, then stale.',
      },
      {
        term: 'Stale',
        definition: 'A cached copy old enough that it may no longer match what the server would send now.',
      },
      {
        term: 'Force reload',
        definition: 'A reload that bypasses cached copies and asks the server for fresh files (Ctrl + F5 on Windows browsers).',
      },
    ],
    recallCards: [
      {
        id: 'M6L3-RC1',
        front: 'What two things does HTTPS guarantee — and what does it not guarantee?',
        back: 'Encrypted transport and server identity via certificate; it does not guarantee the content is honest or safe.',
      },
      {
        id: 'M6L3-RC2',
        front: 'What is a cookie and which headers carry it each way?',
        back: 'A small name-value pair stored in the browser; the server sets it with Set-Cookie, the browser returns it in the Cookie header.',
      },
      {
        id: 'M6L3-RC3',
        front: 'How does a session keep you signed in on a stateless protocol?',
        back: 'The server stores a session ID in a cookie; the browser sends it with every request and the server looks it up. Sessions expire by design.',
      },
      {
        id: 'M6L3-RC4',
        front: 'What is the stale-cache failure mode and its quick test?',
        back: 'A stored old copy keeps displaying after the server changed; a force reload (Ctrl + F5) fetches fresh files to confirm.',
      },
      {
        id: 'M6L3-RC5',
        front: 'What does "works in a private window but not in my normal window" tell you?',
        back: 'The difference is your local browser state — cookies or cache — not the service, because a private window starts without them.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "Using HTTP cookies" — supports Set-Cookie/Cookie flow, session management as a main use, session vs persistent lifetimes, and the session-ID sign-in flow',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
      },
      {
        title:
          'MDN, "HTTP caching" — supports fresh vs stale cached responses and reload/force-reload behavior from the browser side',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching',
      },
      {
        title:
          'RFC 6265, "HTTP State Management Mechanism" (IETF, April 2011) — the standards-track definition of the Cookie and Set-Cookie header fields',
        url: 'https://www.rfc-editor.org/rfc/rfc6265',
      },
      {
        title:
          'MDN, "Overview of HTTP" — supports HTTP being stateless but not sessionless, with cookies creating shared state across requests',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Browser menus for viewing cookies/site data and the exact force-reload shortcut vary by browser and change over time; verify against your browser\'s current help. Cookie and caching protocol behavior (RFC 6265, RFC 9111) is stable.',
    ],
    verifyItems: [
      'Confirm the MDN Cookies and Caching guides still live under Web/HTTP/Guides; MDN moved these pages in 2024–2025.',
      'Confirm RFC 6265 remains the current cookie standard (a 6265bis draft exists; check whether it has been published as a new RFC).',
      'Confirm Ctrl + F5 force reload still applies to the current browsers you document, and that private-window behavior matches the lesson text.',
    ],
  },
  {
    id: 'm6-l4',
    number: 4,
    title: 'Evaluate Links, Forms, Uploads, and Web Behavior',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets you check links, forms, and upload steps in a web AI tool methodically and record exactly where a flow breaks.',
    goal: 'By the end of this lesson you can read a link\'s true destination before opening it, describe how forms and uploads send data, and write a precise evidence record when web behavior fails.',
    why: 'Evaluation work is full of links to portals, forms that submit test items, and upload steps for datasets. "The upload failed" helps no one; "the upload to the submit page returned a file-too-large message at 40 MB" gets fixed. Methodical link reading is also your first defense against lookalike addresses.',
    explanation: [
      'Reading a link before you open it. Hover over the link (long-press on a phone) and the browser previews the real destination — which may not match the visible text. Check two things. First, the scheme: prefer https. Second, the domain, read right to left: the part just before the first single slash is the host, and its right-hand end is the registered domain that identifies the actual owner. In https://portal.example.org/login the owner is example.org. A lookalike such as https://portal.example.org.badname-example.net/login is not that site: the registered domain is badname-example.net, and portal.example.org is merely a subdomain label it chose. (The example names here use domains reserved for documentation.)',
      'Forms. A web form is a set of fields plus a submit button. Each field has a name. When you press submit, the browser packages your answers as name-value pairs and sends them to the form\'s destination URL using the form\'s method — usually POST, since data is being sent (Lesson 2). The response to that submission — a success page, a validation message, or a status code — is part of what you evaluate.',
      'Uploads. An upload is a form submission that includes a file. Common legitimate failure causes: the file exceeds the server\'s size limit, the file type is not accepted, the connection drops mid-upload on a slow network, or your session expired while the file was travelling (Lesson 3). Each cause produces a specific message or status code — record the exact one.',
      'Recording web behavior like an evaluator. For each failed step, write five lines: the exact URL; what you clicked or entered (never real passwords or real personal data); what you expected; what actually happened, including the exact message and status code; and whether it happens again when you repeat the step (reproducibility). This record turns "it is buggy" into a report a developer can act on without calling you back.',
    ],
    analogy:
      'Treat a link like the return address on an envelope asking for your signature: before mailing anything back, you check that the company name and street really belong to who they claim — reading the finest print, not the logo. A form is the paper questionnaire inside: each box has a label (the field name), and sealing the envelope sends your answers to the printed address (the destination URL) by registered post (the method). An upload is tucking a document into that envelope: if the envelope comes back marked "exceeds weight limit," that stamp — not a vague "it failed" — is what you report.',
    workedExample: {
      title: 'Step by step (simulated links and messages)',
      steps: [
        'Situation: All addresses and messages below are simulated for practice on reserved documentation-style domains; no real sites are referenced.',
        'Step one — read two links before opening either: Link A reads https://portal.example.org/login; its registered domain (read right to left before the path) is example.org. Link B reads https://portal.example.org.badname-example.net/login; its registered domain is badname-example.net — a different owner wearing a familiar-looking prefix. Verdict: open A, treat B as untrusted.',
        'Step two — evaluate a form: the evaluation tool\'s submit form has fields named item_id and rating, and its destination is the path /submit with method POST. You submit test answers and expect a confirmation page.',
        'Step three — an upload fails: attaching a 40 MB CSV returns the message "file too large." Record: URL /submit, action = upload 40 MB CSV, expected = confirmation, actual = file-too-large message, reproducible = yes, twice.',
        'Step four — classify: a size-limit message is a server rule, not your file being "corrupt." Next checks: the tool\'s documented size limit, or a smaller test file to confirm the limit theory.',
        'Conclusion: two skills used — reading the true domain behind a link, and writing a five-line failure record that someone can act on.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Open example.org in your browser. Hover over its link ("More information...") without clicking and read the destination preview your browser shows, usually at the bottom of the window. (Preview behavior varies by browser; check current browser help if you see nothing.)',
        'Write down that destination and underline the registered domain — the two right-hand name parts before the path (for iana.org that is iana.org).',
        'On your Samsung phone: open the same page and long-press the link to see the preview. Same skill, touch version.',
        'On paper, draw the five-line failure record (URL; action; expected; actual with exact message; reproducible?) and fill it in for one past annoyance you remember — purely as practice, nothing to submit.',
        'Do not click unknown links as part of this exercise; the skill is reading, not visiting.',
      ],
    },
    mistakes: [
      'Trusting the link\'s visible text instead of the real destination preview. Text can say anything; the destination is the evidence.',
      'Reading domains left to right. The owner is identified from the right-hand end of the host; a familiar word at the left is often a subdomain costume.',
      'Entering real credentials or real personal data while testing a form. Use test values; evaluation rarely requires genuine secrets.',
      'Reporting "the form is broken" without the response. The response message or status code is the difference between a guess and a diagnosis.',
      'Not checking reproducibility. A one-time failure and an every-time failure are different reports.',
    ],
    quickCheck: [
      {
        id: 'm6-l4-q1',
        prompt: 'Which organization actually controls https://portal.example.org.badname-example.net/login?',
        options: [
          'example.org, because its name appears in the address.',
          'badname-example.net, because the registered domain is the right-hand end of the host, and portal.example.org is just a subdomain label under it.',
          'The browser maker, because it displays the page.',
          'No one — subdomains are ownerless.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Appearing in the address proves nothing; a name can sit in the subdomain position of someone else\'s domain. Review this lesson\'s link-reading paragraph.',
          'Correct. Read the host right to left: badname-example.net is the registered owner; everything before it is labels it controls.',
          'Wrong. The browser only displays what a server sends; it confers no ownership.',
          'Wrong. Every dotted name is controlled by whoever registered the domain at its right-hand end.',
        ],
        reviewLessonId: 'm6-l4',
      },
      {
        id: 'm6-l4-q2',
        prompt: 'What happens when you press a form\'s submit button?',
        options: [
          'The answers stay in the browser until the server asks for them.',
          'The form is emailed to the site owner.',
          'The page simply reloads with empty fields.',
          'The browser packages the field answers as name-value pairs and sends them to the form\'s destination URL using the form\'s method, usually POST.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Submission is initiated by your browser at the moment you press submit; the server does not pull the answers.',
          'Wrong. Forms travel as HTTP requests, not email.',
          'Wrong. A reload sends nothing; submission is a real request with your data, and the response is what you evaluate.',
          'Correct. This is the standard form mechanism: named fields, destination URL, and a method such as POST.',
        ],
        reviewLessonId: 'm6-l4',
      },
      {
        id: 'm6-l4-q3',
        prompt: 'An upload of a dataset fails. Which record is written like an evaluator?',
        options: [
          '"The upload is broken."',
          '"The internet was slow that day."',
          '"The site hates large files."',
          '"POST to /submit with a 40 MB CSV; expected confirmation; actual message: file too large; reproduced twice. Next: check the documented size limit."',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. No URL, no action, no message, no reproducibility — nothing anyone can act on. Review this lesson\'s five-line record.',
          'Wrong. An untested guess presented as a cause; the recorded message points at a size limit, not the connection.',
          'Wrong. Anthropomorphizing is not evidence; the exact server message is.',
          'Correct. Destination, action with detail, expectation, exact actual message, reproducibility, and a next check — the full record from this lesson.',
        ],
        reviewLessonId: 'm6-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Hyperlink (link)',
        definition: 'A clickable reference to a URL; its visible text and its true destination are independent facts.',
      },
      {
        term: 'Registered domain',
        definition: 'The owned name identified from the right-hand end of the host (for example example.org in portal.example.org).',
      },
      {
        term: 'Subdomain',
        definition: 'A label to the left of the registered domain (portal in portal.example.org), controlled by the domain\'s owner.',
      },
      {
        term: 'Form',
        definition: 'A set of named fields plus a submit button; submitting sends the answers as name-value pairs to a destination URL with a method.',
      },
      {
        term: 'Field name',
        definition: 'The label each form answer travels under, so the server can handle each piece of data by name.',
      },
      {
        term: 'Upload',
        definition: 'A form submission that includes a file; common failures are size limits, file type, connection drops, and expired sessions.',
      },
      {
        term: 'Reproducibility',
        definition: 'Whether a failure happens again when the same steps are repeated; a required line in an evaluator\'s record.',
      },
    ],
    recallCards: [
      {
        id: 'M6L4-RC1',
        front: 'How do you find who really controls a web address?',
        back: 'Read the host right to left: the registered domain is the right-hand end before the path; familiar words to the left are just subdomain labels.',
      },
      {
        id: 'M6L4-RC2',
        front: 'Why is hovering over a link a security habit?',
        back: 'The preview shows the real destination, which can differ from the visible text — the main way lookalike addresses are caught.',
      },
      {
        id: 'M6L4-RC3',
        front: 'What does pressing submit actually do?',
        back: 'Sends the fields\' answers as name-value pairs to the form\'s destination URL using the form\'s method, usually POST.',
      },
      {
        id: 'M6L4-RC4',
        front: 'Name four legitimate causes of an upload failure.',
        back: 'File over the server\'s size limit, unaccepted file type, connection drop mid-upload, expired session.',
      },
      {
        id: 'M6L4-RC5',
        front: 'What are the five lines of an evaluator\'s failure record?',
        back: 'Exact URL; action performed; expected result; actual result with exact message/status; reproducibility.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "What is a URL?" — supports scheme/authority/path anatomy, subdomains, and reading the host portion of an address',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
      },
      {
        title:
          'MDN, "Your first form" — supports form controls, field name attributes, and the action and method attributes sending name-value pairs to a URL',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form',
      },
      {
        title:
          'MDN, "How the web works" — supports clients/servers and the request mechanics behind form submissions and page loads',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Browser link-preview placement varies and changes; verify against your current browser. URL structure and form submission mechanics are stable web standards.',
    ],
    verifyItems: [
      'Confirm the MDN forms tutorial is still at this URL (MDN reorganized its Learn section in 2024–2025; follow redirects if needed).',
      'Confirm the lookalike-domain examples still use documentation-reserved names (example.org) and remain clearly labeled as simulated.',
      'Confirm hover/long-press link preview still works as described in current desktop and mobile browsers.',
    ],
  },
  {
    id: 'm6-l5',
    number: 5,
    title: 'Case Study: A Web Tool Works for One Evaluator but Not Another',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises telling local browser state apart from a genuine service fault when two evaluators get different results from the same web tool.',
    goal: 'By the end of this lesson you can follow an evidence-based routine — confirm the same URL, read status evidence, test in a private window — and write a short factual report on a "works for me" dispute.',
    why: '"Works on my machine" arguments waste evaluation time and erode trust in reports. A short routine with browser evidence usually shows whether the difference is sign-in state, stale cache, a wrong address, or a real service problem — and your report then settles the dispute with facts.',
    explanation: [
      'Note: All names, tools, logs, and addresses in this lesson are a clearly labeled simulation created for practice. They are not real products or measurements.',
      'Why the same tool can genuinely differ between two people: browsers differ in stored cookies, cached copies, extensions, and versions, and people differ in sign-in state and the exact URLs they visit. Different results do not automatically mean the service is at fault — and do not automatically mean anyone "did it wrong."',
      'The diagnostic routine (memorize this order):',
      'Step one — record both people\'s exact symptom and exact URL, letter by letter. A single wrong character in the address can be the entire story (Lessons 1 and 4).',
      'Step two — gather status evidence. Open the browser\'s Network view (Lesson 2) or read the error page: 404 means the address is wrong for everyone; 401 or 403 point at sign-in state; 500 or 503 point at the service.',
      'Step three — run the private-window test. A private (incognito) window starts without stored cookies or cache (Lesson 3). If the tool works there but not in the normal window, the difference is local browser state — an expired session cookie or a stale cached copy.',
      'Step four — match the evidence to one cause and a fix direction: sign in again (session), force reload or clear that one site\'s data (cache), correct the address (URL), or report to the service with your status evidence (5xx).',
      'Step five — write the finding before touching anything else: cause, evidence, fix direction, and what to verify after the fix. Fixes applied before the record is written destroy the evidence that explains them.',
    ],
    analogy:
      'Two club members argue that "the door is broken" because one gets in and one does not. The steward does not argue; she checks both membership cards (the session cookies), finds one expired last week, and notes that the "broken" door opens fine for a visitor with a fresh day pass (the private window, which carries no stored cards). The door — the server — was innocent the whole time. The fix is renewing the card, and the report says exactly that, with the evidence attached.',
    workedExample: {
      title: 'Simulated case',
      steps: [
        'Ticket (simulated): "Evaluators Ana and Bo both open https://webeval.example.org/dashboard. Ana sees today\'s task list and can submit. Bo sees yesterday\'s list, and when she tries to submit she is bounced to the sign-in page, then back to the old list. Bo reports the portal is broken."',
        'Step one — compare exact URLs: identical, both https://webeval.example.org/dashboard. The address is not the story today. (Notice the check still came first.)',
        'Step two — status evidence (simulated capture): Bo\'s dashboard request returns 200, but the page\'s script files come from disk cache (marked as cached in the Network view). Her submit request returns 401 Unauthorized.',
        'Reading the evidence: 401 says her sign-in is no longer accepted — an expired session. Cached script files explain yesterday\'s page — a stale cache.',
        'Step three — private-window test: Bo opens a private window, signs in fresh, and the portal works. Conclusion: local browser state, not a service fault.',
        'Step four — fix direction: in her normal window, sign in again (fresh session cookie) and force reload the page (fresh files). Verify by submitting one test item.',
        'Report (simulated): "Finding: Bo\'s failures were local browser state. Evidence: identical URLs; submit returned 401 (expired session); dashboard assets served from cache (stale copies); tool works in a private window. Fix: re-sign-in plus force reload; verified with a test submission. No service fault found."',
        'Notice what did not appear: blame, guessing, or "clear everything and hope."',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes',
      steps: [
        'Pick a site you are signed into. Open it in a normal window and confirm you are recognized.',
        'Open a private (InPrivate/incognito) window and visit the same site. You should be signed out there — you have just seen Lesson 3\'s session mechanism with your own eyes.',
        'In the normal window, press F12, open the Network tab, reload the page, and find at least one entry marked as served from cache (wording varies by browser; check current browser help if unclear).',
        'Recite the five-step routine from memory: same URL → status evidence → private-window test → match cause to fix → write the finding.',
        'Optional simulation: re-read the Worked example ticket, hide the analysis, and produce your own five-step diagnosis before comparing.',
      ],
    },
    mistakes: [
      'Assuming different results between people means a server bug. Local state differs per browser; test before blaming the service.',
      'Skipping the URL comparison. One mistyped character is a common and complete explanation — check it first, every time.',
      'Clearing all cookies and cache before recording evidence. You have just destroyed the evidence that would have explained the failure.',
      'Stopping at "works in a private window" without a conclusion. The test\'s meaning is: local browser state is the difference — say so.',
      'Recommending fixes before the finding is written. Record first, fix second, verify third.',
    ],
    quickCheck: [
      {
        id: 'm6-l5-q1',
        prompt: 'Bo\'s submit request returns 401 and the portal works when she signs in through a private window. What is the best-supported conclusion?',
        options: [
          'Bo\'s stored session cookie expired or became invalid; the difference is her local browser state, not the service.',
          'The service is broken for everyone.',
          'The portal moved to a new address.',
          'Bo\'s internet connection is faulty.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. A 401 marks an authentication problem, and the private-window test isolates the cause to her stored local state. This matches Lesson 5 (this lesson) and the session mechanics of Lesson 3.',
          'Wrong. It works for Ana and works for Bo in a private window — the service is fine. Review Lesson 5 (this lesson) on what the private-window test proves.',
          'Wrong. A move would produce a redirection (3xx) for everyone, not a 401 for one person. Review Lesson 2 on status classes.',
          'Wrong. Her requests reach the server and receive verdicts; the connection is working. Review Lesson 2 on what any received status code proves.',
        ],
        reviewLessonId: 'm6-l5',
        reviewLessonIdsByOption: [[], ['m6-l5'], ['m6-l2'], ['m6-l2']],
      },
      {
        id: 'm6-l5-q2',
        prompt: 'Why is the private-window test informative in a "works for me" dispute?',
        options: [
          'Private windows make the internet faster.',
          'A private window starts without stored cookies or cache, so it isolates local browser state as the variable between the two setups.',
          'Private windows bypass the server entirely.',
          'Private windows fix expired sessions automatically.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Speed is not what the test measures; it changes what is stored, not how fast the network is. Review Lesson 5 (this lesson), step three.',
          'Correct. Same URL, same network, no stored cookies or cache — any remaining difference is local state, per Lesson 5 (this lesson) and Lesson 3\'s mechanisms.',
          'Wrong. A private window still talks to the same server over the same connection. Review Lesson 5 (this lesson).',
          'Wrong. Nothing is fixed automatically; the test is diagnostic, and the fix (sign in again, force reload) happens back in the normal window. Review Lesson 3 on sessions and cache.',
        ],
        reviewLessonId: 'm6-l5',
        reviewLessonIdsByOption: [['m6-l5'], [], ['m6-l5'], ['m6-l3']],
      },
      {
        id: 'm6-l5-q3',
        prompt: 'Which report best closes the Ana-versus-Bo ticket?',
        options: [
          '"The portal is broken; the vendor should fix it."',
          '"Bo should clear her entire browser history and reinstall the browser."',
          '"Finding: local browser state, not a service fault. Evidence: identical URLs; 401 on submit (expired session); stale cached page assets; works in a private window. Fix: re-sign-in and force reload; verified by a test submission."',
          '"User error; no further action needed."',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. The evidence shows the service is fine; this report contradicts the status and private-window evidence. Review Lesson 5 (this lesson), step five.',
          'Wrong. A scorched-earth fix with no finding, and it destroys the evidence. Review Lesson 3 on targeted clearing and Lesson 5 (this lesson) on record-first.',
          'Correct. Cause, evidence, fix, verification — the exact report shape from Lesson 5 (this lesson).',
          'Wrong. "User error" is blame, not a mechanism; the report must name the state (expired session, stale cache) and the evidence. Review Lesson 5 (this lesson).',
        ],
        reviewLessonId: 'm6-l5',
        reviewLessonIdsByOption: [['m6-l5'], ['m6-l3', 'm6-l5'], [], ['m6-l5']],
      },
    ],
    keyTerms: [
      {
        term: '"Works for me" dispute',
        definition: 'A disagreement where a tool behaves differently for different people, usually caused by local state rather than the service.',
      },
      {
        term: 'Private (incognito) window',
        definition: 'A browser window that starts without stored cookies or cache, used to isolate local browser state as a variable.',
      },
      {
        term: 'Session expiry',
        definition: 'The designed end of a session ID\'s validity, producing 401s or sign-in loops until you sign in again.',
      },
      {
        term: 'Stale cache evidence',
        definition: 'Network-view entries showing page files served from the cache, explaining an outdated view of a tool.',
      },
      {
        term: 'Status evidence',
        definition: 'The exact status codes recorded during a failure, classifying whose side owns the problem.',
      },
      {
        term: 'Targeted clearing',
        definition: 'Removing one site\'s cookies/cache deliberately — after recording evidence — instead of wiping all browsing data.',
      },
      {
        term: 'Evidence-based report',
        definition: 'Finding + evidence + fix direction + verification, written before fixes are applied.',
      },
    ],
    recallCards: [
      {
        id: 'M6L5-RC1',
        front: 'What is the five-step routine for a "works for me" dispute?',
        back: 'Compare exact URLs → gather status evidence → private-window test → match cause to fix direction → write finding, evidence, fix, verification.',
      },
      {
        id: 'M6L5-RC2',
        front: 'Why does the private-window test isolate local browser state?',
        back: 'It starts without stored cookies or cache, so any difference from the normal window is caused by that stored state.',
      },
      {
        id: 'M6L5-RC3',
        front: 'What do 401 plus "works in a private window" indicate together?',
        back: 'An expired or invalid local session cookie — a local state problem, not a service fault.',
      },
      {
        id: 'M6L5-RC4',
        front: 'Why must the finding be written before fixes are applied?',
        back: 'Fixes like clearing data destroy the evidence; the record explains the failure and makes the fix verifiable.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "Using HTTP cookies" — supports session cookies, expiry, and the sign-in bounce behavior behind the case',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies',
      },
      {
        title:
          'MDN, "HTTP caching" — supports cached responses being reused and browser reload/force-reload behavior',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching',
      },
      {
        title:
          'MDN, "Overview of HTTP" — supports stateless HTTP with cookie-based sessions as the mechanism being diagnosed',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Browser Network-view wording for cached entries and private-window names (InPrivate, incognito) vary by browser and version; verify against current browser help. The diagnostic logic is stable.',
    ],
    verifyItems: [
      'Confirm all scenario names, captures, and identifiers in this lesson remain clearly labeled as simulated.',
      'Confirm current browsers still mark cache-served entries in the Network view and still offer private windows without stored cookies/cache.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm6-capstone',
  title: 'Capstone: Diagnose the Evaluation Portal',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. A teammate hands you a trouble ticket about the team\'s web-based evaluation portal (full scenario below).',
    'Your assignment: complete the five tasks below to produce a web-behavior diagnosis. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — all tools, addresses, captures, and messages below are invented for this exercise and are not real products or sites',
    title: 'Ticket: the "WebEval Portal" (simulated) behaves inconsistently',
    facts: [
      { label: 'Tool under test (simulated)', value: 'WebEval Portal, a web app at https://webeval.example.org/dashboard' },
      {
        label: 'Teammate\'s report',
        value: '"The guidelines link fails, the portal forgot me mid-task, my dataset upload failed, and Ana sees a newer page than I do."',
      },
      { label: 'Guidelines link address (simulated)', value: 'https://webeval.example.org/guidlines (note the spelling)' },
      { label: 'Guidelines link result (simulated capture)', value: '404 Not Found' },
      { label: 'Mid-task submit result (simulated capture)', value: '401 Unauthorized; the app then shows the sign-in screen' },
      { label: 'Upload attempt (simulated)', value: 'POST to /submit with a 40 MB CSV; response message: "file too large"' },
      { label: 'Version mismatch (simulated capture)', value: 'Ana\'s dashboard scripts are dated today; yours are served from the browser cache' },
    ],
  },
  questions: [
    {
      id: 'm6-capstone-t1',
      prompt: 'Task 1 (20%) — Read the failing link. The guidelines link is https://webeval.example.org/guidlines and it returns 404. What is the best-supported reading?',
      options: [
        'The portal is down for everyone.',
        'The teammate\'s internet connection is broken.',
        'The server requires sign-in before showing guidelines.',
        'The address names a resource the server does not have — the misspelled path ("guidlines") is the likely cause; correct the URL.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A 404 is a complete answer from a working server; an outage would not produce one. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. Receiving a 404 proves the connection carried a request and a response. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. Authentication problems return 401, not 404. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Correct. First digit 4 names the request side, and the captured URL contains a typo — exactly the "check the exact address" habit from this module.',
      ],
      reviewLessonId: 'm6-l2',
      reviewLessonIdsByOption: [['m6-l2'], ['m6-l2'], ['m6-l2'], []],
    },
    {
      id: 'm6-capstone-t2',
      prompt: 'Task 2 (20%) — Classify the mid-task 401. You were working normally, then a submit returned 401 and the app showed the sign-in screen. What is the best reading?',
      options: [
        'Your session expired, so the server stopped recognizing you; sign in again and resubmit.',
        'The submit address is wrong.',
        'The portal deleted your account.',
        'Your cache is too full to hold the response.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. A 401 marks an authentication problem, and an expired session producing exactly this bounce is this module\'s standard mechanism.',
        'Wrong. A wrong address returns 404, not 401. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. Nothing in the evidence mentions account deletion; 401 after working normally is the session-expiry signature. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
        'Wrong. Cache concerns stored file copies; it does not cause authentication verdicts. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache on the difference between cache and cookies.',
      ],
      reviewLessonId: 'm6-l3',
      reviewLessonIdsByOption: [[], ['m6-l2'], ['m6-l3'], ['m6-l3']],
    },
    {
      id: 'm6-capstone-t3',
      prompt: 'Task 3 (20%) — Read the upload failure. A POST to /submit with a 40 MB CSV returned the message "file too large." What is the correct reading and next step?',
      options: [
        'The CSV file is corrupt; recreate it from scratch.',
        'The server is refusing unauthenticated uploads.',
        'Your connection dropped the file mid-upload.',
        'The server enforces an upload size limit; confirm by checking the tool\'s documented limit or by trying a small test file.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The message names size, not corruption; guessing a new cause ignores the recorded evidence. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
        'Wrong. An authentication refusal would be 401; the recorded message is about size. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior on recording exact messages.',
        'Wrong. A dropped connection produces no server message; here the server answered with a specific limit message. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
        'Correct. Exact message recorded, cause classified as a server rule, and a cheap confirming test proposed.',
      ],
      reviewLessonId: 'm6-l4',
      reviewLessonIdsByOption: [['m6-l4'], ['m6-l4'], ['m6-l4'], []],
    },
    {
      id: 'm6-capstone-t4',
      prompt: 'Task 4 (20%) — Resolve the version mismatch. Ana sees today\'s dashboard; you see yesterday\'s, and your capture shows the scripts came from the browser cache. What is the cause and fix?',
      options: [
        'Your browser kept a stale cached copy; force reload (Ctrl + F5) to fetch fresh files, then compare again.',
        'Ana has a different account tier that unlocks newer pages.',
        'The server is deliberately serving you an old version.',
        'Your HTTPS certificate expired.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Cache-served old files are the stale-cache signature, and a force reload is the targeted test-and-fix.',
        'Wrong. Nothing in the evidence mentions account tiers; the capture already names the mechanism — cache. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
        'Wrong. Possible in principle, but your own capture shows the old files came from your cache, not the server. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache on reading cache evidence.',
        'Wrong. A certificate problem produces a browser security warning, not an old-looking page. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache on what HTTPS covers.',
      ],
      reviewLessonId: 'm6-l3',
      reviewLessonIdsByOption: [[], ['m6-l3'], ['m6-l3'], ['m6-l3']],
    },
    {
      id: 'm6-capstone-t5',
      prompt: 'Task 5 (20%) — Write the ticket\'s closing report. Which sentence is correctly evidence-based?',
      options: [
        '"The portal is unreliable and should be replaced."',
        '"Three local/address issues, no service fault: guidelines link 404 from a misspelled path (fix the URL); mid-task 401 from an expired session (sign in again); upload rejected by a server size limit (check documented limit); stale dashboard from cached scripts (force reload applied, now current). All verified after fixes."',
        '"The user should reinstall the browser and clear all history."',
        '"The portal works fine; the ticket was user error."',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A verdict with no evidence, contradicted by the captures, which all point away from the service. Review Lesson 5 — Case Study on evidence-based reports.',
        'Correct. Each finding has its evidence, each fix is targeted, and verification is stated — the exact report shape from the case study.',
        'Wrong. A scorched-earth fix with no findings, and it would destroy the evidence. Review Lesson 5 — Case Study and Lesson 3 — HTTPS, Cookies, Sessions, and Cache on targeted clearing.',
        'Wrong. "User error" is blame without a mechanism; the report must name the four mechanisms and their evidence. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm6-l5',
      reviewLessonIdsByOption: [['m6-l5'], [], ['m6-l3', 'm6-l5'], ['m6-l5']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm6-exam',
  title: 'How the Internet Works Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm6-exam-e1',
      prompt: 'Which statement correctly separates the internet from the web?',
      options: [
        'They are the same thing with two names.',
        'The web is the cable infrastructure and the internet is the pages.',
        'The internet is the global network infrastructure; the web is one service of linked pages, stored on servers and viewed in browsers, that runs on top of it.',
        'The internet exists only inside a browser window.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Email uses the internet without being the web, so they cannot be identical. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
        'Wrong. This is exactly backwards. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
        'Correct. Infrastructure versus service — the distinction this module\'s troubleshooting depends on.',
        'Wrong. The browser is one client app; the internet carries traffic for many apps. Review Lesson 1 — Internet, Web, Browsers, and URLs.',
      ],
      reviewLessonId: 'm6-l1',
      reviewLessonIdsByOption: [['m6-l1'], ['m6-l1'], [], ['m6-l1']],
    },
    {
      id: 'm6-exam-e2',
      prompt: 'In https://portal.example.org/reports?id=7#top, which part is the domain name?',
      options: [
        'https',
        '/reports',
        'portal.example.org',
        '#top',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. https is the scheme. Review Lesson 1 — Internet, Web, Browsers, and URLs on URL anatomy.',
        'Wrong. /reports is the path. Review Lesson 1 — Internet, Web, Browsers, and URLs on URL anatomy.',
        'Correct. The domain names which server to contact; portal is a subdomain of example.org.',
        'Wrong. #top is the anchor, which is never sent to the server. Review Lesson 1 — Internet, Web, Browsers, and URLs on the anchor.',
      ],
      reviewLessonId: 'm6-l1',
      reviewLessonIdsByOption: [['m6-l1'], ['m6-l1'], [], ['m6-l1']],
    },
    {
      id: 'm6-exam-e3',
      prompt: 'A response arrives with status 500 Internal Server Error. Whose side of the exchange does the first digit point to?',
      options: [
        'The request side — something about what was asked.',
        'The network cables between the two.',
        'No one — 500 is an informational message.',
        'The service side — the server hit an internal problem it could not map to a more specific code.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. That is the 4xx class. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. A received 500 proves the network delivered the exchange; cables are not the verdict. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. Informational is 1xx. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Correct. 5xx is the server-error class; 500 is its generic member.',
      ],
      reviewLessonId: 'm6-l2',
      reviewLessonIdsByOption: [['m6-l2'], ['m6-l2'], ['m6-l2'], []],
    },
    {
      id: 'm6-exam-e4',
      prompt: 'Which of these belongs in an HTTP request but not in an HTTP response?',
      options: [
        'The status code.',
        'The method, such as GET or POST.',
        'The body.',
        'Headers.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. The status code is the response\'s verdict. Review Lesson 2 — Requests, Responses, Servers, and Status Codes on message parts.',
        'Correct. The method is the request\'s verb; the response answers with a status code instead.',
        'Wrong. Both messages can carry a body. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Wrong. Both messages carry headers. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
      ],
      reviewLessonId: 'm6-l2',
      reviewLessonIdsByOption: [['m6-l2'], [], ['m6-l2'], ['m6-l2']],
    },
    {
      id: 'm6-exam-e5',
      prompt: 'A colleague says: "This site has a padlock, so everything on it must be true." What is the accurate correction?',
      options: [
        'The padlock means the connection is encrypted and the server proved its identity — it says nothing about whether the content is honest.',
        'The colleague is right; HTTPS certifies content.',
        'The padlock only means the site has no cookies.',
        'The padlock means the page is loading from cache.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Transport encryption plus server identity — explicitly not content honesty.',
        'Wrong. A fraudulent site can hold a valid certificate and padlock. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
        'Wrong. Cookies and HTTPS are unrelated mechanisms. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
        'Wrong. The padlock is a security indicator; caching is a separate storage mechanism. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
      ],
      reviewLessonId: 'm6-l3',
      reviewLessonIdsByOption: [[], ['m6-l3'], ['m6-l3'], ['m6-l3']],
    },
    {
      id: 'm6-exam-e6',
      prompt: 'You are bounced to the sign-in screen mid-task and a retry of your last action returns 401. The most likely mechanism is:',
      options: [
        'A stale cached copy of the page.',
        'The server moved the page permanently.',
        'Your session expired, so the session-ID cookie no longer authenticates you; sign in again.',
        'The site switched from HTTPS to HTTP.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Stale cache shows old content; it does not produce authentication verdicts. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache on cache versus sessions.',
        'Wrong. A move is a 3xx redirection. Review Lesson 2 — Requests, Responses, Servers, and Status Codes.',
        'Correct. Sessions expire by design, and 401 plus a sign-in bounce is the signature.',
        'Wrong. A scheme change is not what a 401 reports. Review Lesson 3 — HTTPS, Cookies, Sessions, and Cache.',
      ],
      reviewLessonId: 'm6-l3',
      reviewLessonIdsByOption: [['m6-l3'], ['m6-l2'], [], ['m6-l3']],
    },
    {
      id: 'm6-exam-e7',
      prompt: 'A message contains the link https://webeval.example.org.secure-check-example.net/login. What should an evaluator conclude?',
      options: [
        'The true owner is secure-check-example.net (read the host right to left), so the link is a lookalike and should not be trusted.',
        'It is safe because it starts with https.',
        'It belongs to webeval.example.org because that name appears first.',
        'It is safe because it contains the word secure.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The registered domain is the right-hand end of the host; everything before it is labels controlled by that owner.',
        'Wrong. The scheme says nothing about the owner; lookalikes use https too. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
        'Wrong. A familiar name in the left-hand labels is the classic subdomain costume. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
        'Wrong. Words in an address are not evidence of safety; the registered domain is. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
      ],
      reviewLessonId: 'm6-l4',
      reviewLessonIdsByOption: [[], ['m6-l4'], ['m6-l4'], ['m6-l4']],
    },
    {
      id: 'm6-exam-e8',
      prompt: 'Which is a complete evaluator record of a failed form submission?',
      options: [
        '"POST to /submit at https://webeval.example.org/submit; entered test item 7 with a test rating; expected confirmation page; actual: 400 Bad Request with message "rating out of range"; reproduced three times with the same test values."',
        '"The form did not work."',
        '"The site was probably busy."',
        '"I will try again tomorrow."',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Method, URL, action, expectation, exact actual message and code, and reproducibility — all five lines.',
        'Wrong. No URL, action, expectation, message, or reproducibility. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior on the five-line record.',
        'Wrong. An untested guess is not a record. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
        'Wrong. A plan, not a record; it captures no evidence. Review Lesson 4 — Evaluate Links, Forms, Uploads, and Web Behavior.',
      ],
      reviewLessonId: 'm6-l4',
      reviewLessonIdsByOption: [[], ['m6-l4'], ['m6-l4'], ['m6-l4']],
    },
    {
      id: 'm6-exam-e9',
      prompt: 'In a "works for me" dispute, the tool works for you in a private window but fails in your normal window. What does this establish?',
      options: [
        'The service is broken.',
        'Your colleague\'s computer is at fault.',
        'The URL is wrong.',
        'The difference is your normal window\'s local state — stored cookies or cache — because the private window started without them.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. The private window reached the same service successfully. Review Lesson 5 — Case Study on the private-window test.',
        'Wrong. The failure followed your window, not your colleague. Review Lesson 5 — Case Study.',
        'Wrong. The same URL worked in the private window. Review Lesson 5 — Case Study, step one.',
        'Correct. Isolating local state is exactly what the test is for.',
      ],
      reviewLessonId: 'm6-l5',
      reviewLessonIdsByOption: [['m6-l5'], ['m6-l5'], ['m6-l5'], []],
    },
    {
      id: 'm6-exam-e10',
      prompt: 'What is the correct order of the case-study diagnostic routine?',
      options: [
        'Fix first, then record, then test.',
        'Compare exact URLs → gather status evidence → private-window test → match cause to fix direction → write the finding with evidence and verification.',
        'Clear all browsing data → ask a colleague → close the ticket.',
        'Report the vendor → wait → reinstall the browser.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Fixing first destroys the evidence the record needs. Review Lesson 5 — Case Study, step five.',
        'Correct. Compare, gather evidence, isolate local state, match cause, then write — in that order.',
        'Wrong. Untargeted clearing destroys evidence and signs you out everywhere. Review Lesson 5 — Case Study on targeted action.',
        'Wrong. Nothing here gathers evidence before escalation. Review Lesson 5 — Case Study.',
      ],
      reviewLessonId: 'm6-l5',
      reviewLessonIdsByOption: [['m6-l5'], [], ['m6-l5'], ['m6-l5']],
    },
  ],
}
