import type { Assessment, Lesson } from '@/types/learning'

// Module 7 — Web APIs.
// Drafted to match src/data/module1.ts. Do not renumber IDs.
// Every request, response, credential, and product name in this module is a
// labeled simulation. There are no real keys, tokens, secrets, or live calls.

export const lessons: Lesson[] = [
  {
    id: 'm7-l1',
    number: 1,
    title: 'APIs, Endpoints, and Structured Requests',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This lets an evaluator understand what an AI service expects when a task says "call the API" instead of "open the website."',
    goal: 'By the end of this lesson you can explain what an API is, what an endpoint is, and the shape of a structured request and its response.',
    why: 'AI evaluation platforms increasingly deliver results through APIs, not just web pages. When a task sheet says "submit the items to the scoring endpoint," an evaluator who already knows the words endpoint, method, and request body can start immediately — and can tell a documentation problem apart from a usage mistake.',
    explanation: [
      'API stands for Application Programming Interface: a documented set of rules by which one program asks another program to do something or provide something. The key idea is that the complex internal code is hidden; you only need to know the published rules. A website is an interface for humans — it returns pages for people to read. A web API is an interface for programs — it returns data for software to process.',
      'A web API is an API reached over HTTP, the same protocol browsers use (Module 6). Instead of clicking links, a program sends a structured request — a message with fixed, documented parts — and receives structured data back, most commonly in a format called JSON (Lesson 3). Because APIs speak HTTP, everything from Module 6 still applies: URLs, methods, status codes.',
      'An endpoint is one specific URL the API exposes for one specific job. An API is documented as a base URL plus a list of endpoints: for example (simulated), a base of https://api.practicegrader.example.org with endpoints like POST /v1/scores for submitting scores and GET /v1/items for listing items. Each endpoint also documents which method it expects and what data it accepts. You never guess endpoints — you read them from the documentation.',
      'The shape of a structured request, in one line: method + endpoint URL + headers + an optional body of data. The response mirrors Module 6 exactly: a status code (the verdict), headers, and a body (the data or the error details). Lesson 2 unpacks each part; here you only need the overall shape.',
      'A brief web-API history. Once websites proved that HTTP could reliably connect a client to a server, companies began in the early 2000s to expose their services directly to other programs over the same protocol — the first web APIs. In 2000, Roy Fielding\'s doctoral dissertation had described REST (Representational State Transfer), the architectural style behind the web itself: resources identified by URLs, manipulated through a small set of standard methods, with stateless requests. APIs following that style spread widely, and JSON — later standardized as RFC 8259 in 2017 — became their common data format. Today most AI services offer an HTTP API that returns JSON, which is exactly the shape this module teaches you to read.',
    ],
    analogy:
      'A website is a restaurant dining room: menus with pictures, waiters, and plated dishes — all designed for humans. An API is the same kitchen\'s catering order form: fixed fields, no decoration, and answers that come back in standard boxes another program can unpack. Each line on the form is an endpoint — "sandwich platter," "drinks delivery" — and the form tells you exactly what to fill in (the request parts) and what the kitchen will send back (the response). You would never phone the kitchen and improvise; you use the form, because the form is the published interface.',
    workedExample: {
      title: 'Step by step (simulated documentation)',
      steps: [
        'Situation: All names and addresses below are simulated for practice; there is no real service at these addresses, and no request is actually sent.',
        'A task sheet says: "The PracticeGrader API (simulated) docs list: Base URL https://api.practicegrader.example.org. Endpoints: GET /v1/items — list items awaiting review; POST /v1/scores — submit a score." Your job: identify the parts before doing anything.',
        'Base URL: https://api.practicegrader.example.org — the scheme (https) plus the API\'s home domain.',
        'Endpoint one: GET /v1/items. Full address = base URL + path = https://api.practicegrader.example.org/v1/items. Method GET = retrieve. Job: fetch the list.',
        'Endpoint two: POST /v1/scores. Full address = https://api.practicegrader.example.org/v1/scores. Method POST = send data that causes a change. Job: submit a score, so this request will carry a body.',
        'Predict the responses per Module 6: GET /v1/items should return 200 with data; a typo in the path should return 404; a missing credential (Lesson 4) should return 401. You now read API documentation as a map, not as a mystery.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated documentation reading, about 4 minutes — no network calls are made',
      steps: [
        'Read this simulated API card (invented for practice): Base URL https://api.evaltools-example.org. Endpoints: GET /v1/projects — list your projects; GET /v1/projects/{id}/items — list items in one project; POST /v1/reports — request a new report.',
        'On paper, write the full URL for listing projects. (Base URL + the endpoint path.)',
        'The docs say GET /v1/projects/{id}/items needs the project\'s id placed where {id} stands. Write the full URL for project 7.',
        'Match the job to the endpoint: (a) see what projects exist, (b) request a report, (c) see items inside project 7.',
        'Check yourself: (a) GET /v1/projects, (b) POST /v1/reports, (c) GET /v1/projects/7/items. If any mismatch, re-read this lesson\'s Plain explanation.',
        'Nothing is sent anywhere and there is nothing to submit. Reading docs as a map is the skill.',
      ],
    },
    mistakes: [
      'Treating an API like a website. An API returns data for programs, not pages for people; there is nothing to "look at" until software renders it.',
      'Guessing endpoints. Endpoints are documented contracts; inventing paths produces 404s, not results.',
      'Ignoring the method an endpoint documents. The same path with the wrong method is a different, usually failing, request.',
      'Assuming an API needs a browser. Any program that can send HTTP can call an API; a browser is just one possible client.',
    ],
    quickCheck: [
      {
        id: 'm7-l1-q1',
        prompt: 'What is the difference between a website and a web API?',
        options: [
          'A website returns pages for humans to read; a web API returns structured data for programs to process.',
          'There is none; both always return pages.',
          'A web API cannot use the internet.',
          'A website is for programs; a web API is for people.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Same HTTP transport, different audience: human-readable pages versus machine-readable data.',
          'Wrong. The two differ precisely in their audience and output. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. A web API is reached over HTTP — the web\'s own protocol. Review this lesson\'s paragraph 2.',
          'Wrong. That is exactly inverted. Review this lesson\'s paragraph 1.',
        ],
        reviewLessonId: 'm7-l1',
      },
      {
        id: 'm7-l1-q2',
        prompt: 'An API\'s base URL is https://api.example.org and it documents the endpoint GET /v1/status. What is the full address a program would request?',
        options: [
          'https://api.example.org',
          '/v1/status',
          'GET https://api.example.org',
          'https://api.example.org/v1/status',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. That is only the base; the endpoint path is missing. Review this lesson\'s Endpoints paragraph.',
          'Wrong. A path alone is not a complete address; the base URL tells the program which server to contact. Review this lesson\'s Endpoints paragraph.',
          'Wrong. GET is the method — a separate part of the request, not part of the address. Review this lesson\'s Structured-request paragraph.',
          'Correct. Full address = base URL + endpoint path, with GET as the method.',
        ],
        reviewLessonId: 'm7-l1',
      },
      {
        id: 'm7-l1-q3',
        prompt: 'Where should an evaluator find out which endpoints an AI service offers and what data they accept?',
        options: [
          'Guess common paths like /data until one works.',
          'Ask a colleague to dictate them from memory.',
          'View the website\'s source code.',
          'The service\'s official API documentation, which lists each endpoint with its method and accepted data.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Guessing produces 404s and, on real services, can trigger rate limits or security blocks. Review this lesson\'s Endpoints paragraph.',
          'Wrong. Memory is not a contract; the docs are. Review this lesson\'s Endpoints paragraph.',
          'Wrong. A website\'s source describes its pages, not the API\'s published rules. Review this lesson\'s Plain explanation.',
          'Correct. The documentation is the contract: endpoints, methods, parameters, and example responses.',
        ],
        reviewLessonId: 'm7-l1',
      },
    ],
    keyTerms: [
      {
        term: 'API (Application Programming Interface)',
        definition: 'A documented set of rules by which one program requests services or data from another.',
      },
      {
        term: 'Web API',
        definition: 'An API reached over HTTP that returns structured data (usually JSON) instead of pages.',
      },
      {
        term: 'Endpoint',
        definition: 'One specific URL an API exposes for one specific job, documented with its method and accepted data.',
      },
      {
        term: 'Base URL',
        definition: 'The common front part of every endpoint address: the scheme plus the API\'s domain.',
      },
      {
        term: 'Structured request',
        definition: 'A message with fixed, documented parts: method + endpoint URL + headers + optional body.',
      },
      {
        term: 'API documentation',
        definition: 'The published contract listing endpoints, methods, parameters, authentication, and examples.',
      },
      {
        term: 'REST',
        definition: 'The architectural style behind the web — resources at URLs, standard methods, stateless requests — that many web APIs follow.',
      },
    ],
    recallCards: [
      {
        id: 'M7L1-RC1',
        front: 'What is an API, in one sentence?',
        back: 'A documented set of rules by which one program asks another program for services or data, with the internal complexity hidden.',
      },
      {
        id: 'M7L1-RC2',
        front: 'How does a web API differ from a website?',
        back: 'Both use HTTP; a website returns pages for humans, a web API returns structured data (usually JSON) for programs.',
      },
      {
        id: 'M7L1-RC3',
        front: 'What is an endpoint?',
        back: 'One specific URL an API exposes for one specific job, documented with its method and accepted data.',
      },
      {
        id: 'M7L1-RC4',
        front: 'Name the four parts of a structured API request.',
        back: 'Method, endpoint URL, headers, and an optional body of data.',
      },
      {
        id: 'M7L1-RC5',
        front: 'Where do REST and JSON come from historically?',
        back: 'REST was described in Roy Fielding\'s 2000 dissertation on the web\'s architecture; JSON was standardized as RFC 8259 in 2017.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "Introduction to web APIs" — supports APIs as constructs that abstract complexity, and browser vs third-party API categories',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs/Introduction',
      },
      {
        title:
          'MDN, "Client-side web APIs" — supports third-party APIs as services not built into the browser that developers retrieve over the web',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_APIs',
      },
      {
        title:
          'MDN Glossary, "REST" — supports REST as Representational State Transfer and HTTP APIs colloquially called RESTful',
        url: 'https://developer.mozilla.org/en-US/docs/Glossary/REST',
      },
      {
        title:
          'R. Fielding, "Architectural Styles and the Design of Network-based Software Architectures," Chapter 5 (2000) — original description of the REST architectural style',
        url: 'https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm',
      },
      {
        title:
          'RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — the current Internet Standard for JSON',
        url: 'https://www.rfc-editor.org/rfc/rfc8259',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Individual AI services\' endpoint lists, versions, and documentation layouts change constantly and are deliberately not covered; the stable skill is reading any current documentation. The REST dissertation and RFC 8259 are fixed historical/standards documents.',
    ],
    verifyItems: [
      'Confirm the MDN Learn API pages still resolve at these URLs; MDN reorganized its Learn section in 2024–2025.',
      'Confirm the Fielding dissertation chapter 5 URL is still served by UC Irvine.',
      'Confirm RFC 8259 remains the current JSON standard (check for a successor RFC before reprinting).',
    ],
  },
  {
    id: 'm7-l2',
    number: 2,
    title: 'Methods, Parameters, Headers, and Responses',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets you read an API task sheet and know exactly which part of a request to change when a call fails.',
    goal: 'By the end of this lesson you can choose the right HTTP method for a job, place parameters in the correct location (path, query, or body), name the common headers, and read a response\'s structure.',
    why: 'When an API call fails, the fix is always in one specific part of the request: the wrong method, a parameter in the wrong place, a missing header. Evaluators who can name the parts can locate the fault instead of rewriting everything and hoping.',
    explanation: [
      'Methods say what you want done. The five you will meet: GET retrieves a resource and should only retrieve (it changes nothing and carries no body); POST submits data and usually causes a change or side effect, such as creating something; PUT replaces a resource entirely; PATCH applies partial changes; DELETE removes a resource. An endpoint documents which methods it accepts, and the wrong method produces errors like 404 or 405.',
      'Parameters are the details, and they live in three different places. Path parameters sit inside the URL path and identify which item you mean: in GET /v1/items/42, the 42 selects one item. Query parameters come after a question mark as key=value pairs joined by &, and act as filters or options: GET /v1/items?status=pending&limit=10 asks for pending items, ten at a time. The request body carries larger structured data — for example the score you are submitting — and belongs to methods like POST and PUT, not GET.',
      'Headers are labeled notes attached to the request. Three matter most at this level: Content-Type says what format your body is in (application/json for JSON); Accept says what format you want back; Authorization carries credentials and gets its own lesson (Lesson 4). A missing or wrong Content-Type is a classic cause of 400 or 415 errors when sending JSON.',
      'The response has the same skeleton as in Module 6: a status code (the verdict), headers, and a body. For APIs the body is usually JSON: on success it holds the data you asked for; on failure it often holds an error object with a message field. Read the status code first — a body that "looks like data" can still arrive with an error code, and a helpful error message is still an error.',
      'Putting it together, a full request description reads like a sentence: "POST to https://api.practicegrader.example.org/v1/scores (simulated) with Content-Type: application/json and a JSON body containing the item id and score." Being able to say that sentence precisely is what separates an evaluator\'s report from a user\'s complaint.',
    ],
    analogy:
      'Think of the library request slip. The method is the tick-box at the top: fetch (GET), donate a new book (POST), replace a damaged copy (PUT), correct one field in the catalog (PATCH), withdraw (DELETE). The path parameter is the shelf number — it says which book. The query parameters are the option boxes: "large print only," "at most ten." The body is the envelope you clip to the slip when you are handing something over — you would not clip an envelope to a pure fetch request. The headers are the notes on the envelope: "contents are in French" (Content-Type), "reply in English please" (Accept), "member card number" (Authorization).',
    workedExample: {
      title: 'Step by step (simulated calls)',
      steps: [
        'Situation: All calls below are simulated against the invented PracticeGrader API from Lesson 1. Nothing is sent anywhere.',
        'Job one — list pending items: retrieval, so GET; the filter "pending" is an option, so it goes in the query: GET /v1/items?status=pending.',
        'Job two — fetch one specific item: retrieval again, but the item\'s identity is a path parameter: GET /v1/items/42.',
        'Job three — submit a score for item 42: a change with structured data, so POST to /v1/scores, header Content-Type: application/json, and a JSON body such as {"item_id": "42", "score": 4}.',
        'Job four — read the response to job three: simulated reply 201 Created with a JSON body confirming the stored score. Read the status first (201 = created), then the body.',
        'Contrast the failures: job one with POST would not match the endpoint\'s documented method; job three with the score in the URL instead of the body would not match the documented parameter location — both produce 4xx errors with messages worth reading.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated method-and-parameter practice, about 4 minutes — no network calls are made',
      steps: [
        'Use the simulated PracticeGrader API card: base https://api.practicegrader.example.org; endpoints GET /v1/items (query option: status), GET /v1/items/{id}, POST /v1/scores (JSON body: item_id, score), DELETE /v1/scores/{id}.',
        'For each job, write method + full path + where each piece of data goes: (a) list all items with status flagged; (b) fetch item 9; (c) submit score 5 for item 9; (d) delete the score with id 77.',
        'Check yourself: (a) GET /v1/items?status=flagged; (b) GET /v1/items/9; (c) POST /v1/scores with JSON body; (d) DELETE /v1/scores/77.',
        'For job (c), also name the header you must attach and its value: Content-Type: application/json.',
        'If any answer differed, re-read the Parameters paragraph. Nothing is sent; the placement decisions are the skill.',
      ],
    },
    mistakes: [
      'Using GET to change things. GET is for retrieval only; changes belong to POST, PUT, PATCH, or DELETE as documented.',
      'Stuffing large data into the URL. Query parameters are for small filters and options; payloads belong in the body.',
      'Forgetting Content-Type when sending JSON. The server then cannot tell what your body is and answers 400 or 415.',
      'Reading only the response body and not the status code. Bodies can accompany errors; the status code is the verdict.',
      'Inventing parameter names. Names come from the documentation; status=pending works only if the docs say status.',
    ],
    quickCheck: [
      {
        id: 'm7-l2-q1',
        prompt: 'You need to submit a new score to an AI evaluation API. Which method and data placement are correct?',
        options: [
          'POST to the documented endpoint with the score in a JSON request body.',
          'GET with the score appended to the URL path.',
          'DELETE with the score in a query parameter.',
          'GET with the score in the Authorization header.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Submitting new data is POST\'s job, and structured data belongs in the body.',
          'Wrong. GET retrieves and changes nothing; it should not carry a payload. Review this lesson\'s Methods paragraph.',
          'Wrong. DELETE removes resources; query parameters are small filters, not payloads. Review this lesson\'s Methods and Parameters paragraphs.',
          'Wrong. The Authorization header carries credentials, never payload data; and GET is the wrong method for submitting. Review this lesson\'s Methods and Headers paragraphs.',
        ],
        reviewLessonId: 'm7-l2',
      },
      {
        id: 'm7-l2-q2',
        prompt: 'In GET /v1/items?status=pending&limit=10, what are status=pending and limit=10?',
        options: [
          'Path parameters identifying one item.',
          'Headers describing the request body.',
          'Query parameters acting as filters or options on the request.',
          'The request body.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Path parameters sit inside the path itself, like the 42 in /v1/items/42. Review this lesson\'s Parameters paragraph.',
          'Wrong. Headers are separate named lines, not the part after the question mark. Review this lesson\'s Headers paragraph.',
          'Correct. After the ?, key=value pairs joined by & act as options — here, pending items, ten at a time.',
          'Wrong. A GET request has no body; these pairs live in the URL. Review this lesson\'s Parameters paragraph.',
        ],
        reviewLessonId: 'm7-l2',
      },
      {
        id: 'm7-l2-q3',
        prompt: 'A POST with JSON data fails with an error about an unsupported or missing media type. Which missing piece is the classic cause?',
        options: [
          'The Accept-Encoding status code.',
          'A longer URL.',
          'A second query parameter.',
          'The Content-Type: application/json header telling the server the body is JSON.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Accept-Encoding is not the issue here, and it is a header, not a status code. Review this lesson\'s Headers paragraph.',
          'Wrong. URL length has nothing to do with how the server interprets the body\'s format.',
          'Wrong. More query parameters do not describe the body; the body\'s format is declared by a header.',
          'Correct. Without Content-Type: application/json, the server cannot tell your body is JSON and rejects it — the textbook 400/415 cause.',
        ],
        reviewLessonId: 'm7-l2',
      },
    ],
    keyTerms: [
      {
        term: 'HTTP method',
        definition: 'The verb of a request: GET retrieves, POST submits/creates, PUT replaces, PATCH partially updates, DELETE removes.',
      },
      {
        term: 'Path parameter',
        definition: 'A value inside the URL path that identifies which specific item you mean, as in /v1/items/42.',
      },
      {
        term: 'Query parameter',
        definition: 'A key=value pair after the ? in a URL (pairs joined by &) acting as a filter or option.',
      },
      {
        term: 'Request body',
        definition: 'The structured data payload sent with methods like POST or PUT; not used with GET.',
      },
      {
        term: 'Content-Type',
        definition: 'The request header declaring the body\'s format, for example application/json.',
      },
      {
        term: 'Accept',
        definition: 'The request header saying which response format you want back.',
      },
      {
        term: 'Response body',
        definition: 'The content of a response — the data on success, often a JSON error object with a message on failure.',
      },
    ],
    recallCards: [
      {
        id: 'M7L2-RC1',
        front: 'Match the five common methods to their jobs.',
        back: 'GET retrieve; POST submit/create; PUT replace; PATCH partially update; DELETE remove.',
      },
      {
        id: 'M7L2-RC2',
        front: 'What are the three parameter locations and what goes in each?',
        back: 'Path (which item), query (filters/options after ?), body (larger structured payload, with POST/PUT).',
      },
      {
        id: 'M7L2-RC3',
        front: 'What do Content-Type and Accept declare?',
        back: 'Content-Type: the format of the body you send; Accept: the format you want back.',
      },
      {
        id: 'M7L2-RC4',
        front: 'Why should you read the status code before the response body?',
        back: 'The status is the verdict; bodies can accompany errors, so a data-looking body is not proof of success.',
      },
      {
        id: 'M7L2-RC5',
        front: 'What is the classic cause of 400/415 errors when sending JSON?',
        back: 'A missing or wrong Content-Type: application/json header.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "HTTP request methods" — supports GET/POST/PUT/PATCH/DELETE semantics, GET retrieving only, and safe/idempotent properties',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods',
      },
      {
        title:
          'MDN, "HTTP messages" — supports request and response structure: method, target, headers, body, and the status line',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
      },
      {
        title:
          'MDN, "What is a URL?" — supports query parameters as key/value pairs after ? joined by &',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL',
      },
      {
        title:
          'RFC 9110, "HTTP Semantics" (IETF, June 2022) — the current standard defining method semantics and status codes including 400/415',
        url: 'https://www.rfc-editor.org/rfc/rfc9110',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Method and header semantics are fixed by RFC 9110 (2022) and stable. Individual APIs\' parameter names and endpoint layouts change constantly; always read the current documentation of the specific API you are evaluating.',
    ],
    verifyItems: [
      'Confirm the MDN methods and messages pages still resolve at these URLs.',
      'Confirm RFC 9110 remains the current HTTP Semantics standard.',
      'Confirm every example call in this lesson still uses the simulated PracticeGrader endpoints and contains no real addresses or credentials.',
    ],
  },
  {
    id: 'm7-l3',
    number: 3,
    title: 'Read JSON Responses and API Documentation',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets you extract scores, messages, and error details from an AI service\'s JSON answers and navigate its documentation without getting lost.',
    goal: 'By the end of this lesson you can read JSON objects, arrays, and values; spot broken JSON; and find your way around a typical API documentation page.',
    why: 'Most AI service APIs answer in JSON. The score you need, the error that explains a failure, and the limit you just hit are all inside that JSON. An evaluator who can read it can self-serve answers; one who cannot is stuck waiting for someone to translate.',
    explanation: [
      'JSON (JavaScript Object Notation) is a lightweight, text-based, language-independent format for structured data, defined by the Internet Standard RFC 8259. Despite the name, it is used by every modern programming language and by nearly every web API.',
      'JSON has exactly six building blocks. An object is a set of key-value pairs inside curly braces, like {"item_id": "A-104", "score": 4} — each key is a string in double quotes, followed by a colon and a value. An array is an ordered list inside square brackets, like ["clarity", "accuracy"]. The remaining values are strings (double quotes), numbers, the booleans true and false, and null — which means "deliberately empty or not applicable," not zero and not an empty string.',
      'Blocks nest: an object\'s value can be another object or an array of objects, which is how one response carries rich structure. Three rules beginners break most: keys must be in double quotes; no comma is allowed after the last pair or item (a trailing comma breaks the whole document); and JSON has no comments — a line starting with // makes it invalid.',
      'Reading API documentation like an evaluator: find the base URL; scan the endpoint list for your job; for your endpoint, note the required method, the parameters it accepts (and where: path, query, or body — Lesson 2), and the authentication it needs (Lesson 4); then read the example request and the example response side by side — the example response is your map of the JSON you will receive. Finish with the errors section, which lists the status codes that endpoint returns and what each means for that service.',
      'When a response arrives, match it against the documented example: do the documented keys exist? Are the types as documented (a score that should be a number is a number)? Is anything null, and does the doc say why? Differences between the documented example and the real response are themselves a reportable finding.',
    ],
    analogy:
      'JSON is a labeled filing cabinet described in plain text. An object is a drawer whose folders all have labeled tabs (the keys); opening a folder may reveal a document (a string or number), an empty marker meaning "intentionally blank" (null), or another drawer (a nested object). An array is a binder of identical forms in a fixed order — no tabs, you flip to form 1, 2, 3. The documentation is the cabinet\'s printed inventory: it tells you which drawers exist and what each folder should contain, so when a folder is missing or holds the wrong kind of document, you can say exactly what is off.',
    workedExample: {
      title: 'Step by step (simulated response)',
      steps: [
        'Situation: The following JSON is simulated for practice; it is not output from a real service.',
        'Simulated response body: {"item_id": "A-104", "scores": {"clarity": 4, "accuracy": 5}, "flags": [], "reviewer": null}',
        'Question one — what are the top-level keys? item_id, scores, flags, reviewer.',
        'Question two — what type is scores? An object (curly braces), nested inside the top-level object, with its own keys clarity and accuracy.',
        'Question three — what is flags? An empty array: a list that currently holds nothing. Different from null: [] means "the list exists and is empty."',
        'Question four — what does reviewer: null mean? The reviewer field is deliberately empty — no reviewer assigned yet — which is not the same as the number 0 or the string "none".',
        'Question five — the docs promised a numeric score for each metric. clarity is 4 (a number): matches. If it arrived as "4" (a string, in quotes), that mismatch would be a reportable finding against the documented example.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated JSON reading and doc scavenger hunt, about 4 minutes',
      steps: [
        'Read this simulated response: {"job": "score", "status": "queued", "position": 3, "errors": [], "eta_seconds": null}',
        'On paper: list the keys; name each value\'s type (string, number, array, null); say what eta_seconds: null tells you.',
        'Now break it deliberately: add a comma after the last pair. That single trailing comma makes the whole document invalid JSON — this is why "looks almost right" is not right.',
        'Doc scavenger hunt (simulated): on the PracticeGrader doc card from Lesson 2, locate and write down: the base URL, the endpoint for submitting scores, its method, its body fields, and where its authentication is described.',
        'If you could not find one of those five, say which — on a real task that gap is a documentation question to raise, not something to guess.',
      ],
    },
    mistakes: [
      'Treating a trailing comma or single quotes as harmless. Both make the document invalid JSON.',
      'Confusing null, 0, "", and []. They mean four different things: deliberately empty, the number zero, an empty string, an empty list.',
      'Assuming key order in an object matters. Objects are unordered key collections; look keys up by name.',
      'Skipping the errors section of the docs. It is where service-specific status code meanings live.',
      'Trusting a documentation page without checking it matches the API version you are calling.',
    ],
    quickCheck: [
      {
        id: 'm7-l3-q1',
        prompt: 'In {"scores": {"clarity": 4}, "flags": [], "reviewer": null}, what is the value of flags and what does it mean?',
        options: [
          'null — no flags exist.',
          'A string containing the word flags.',
          'An invalid value that breaks the JSON.',
          'An empty array — the flags list exists and currently contains nothing.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. null is a different value with a different meaning (deliberately empty); flags is shown as []. Review this lesson\'s building-blocks paragraph.',
          'Wrong. flags is the key, not a value; the value is the array after the colon.',
          'Wrong. [] is perfectly valid JSON. Review this lesson\'s building-blocks paragraph.',
          'Correct. Square brackets make it an array; empty brackets mean an existing, empty list.',
        ],
        reviewLessonId: 'm7-l3',
      },
      {
        id: 'm7-l3-q2',
        prompt: 'Which of these makes a JSON document invalid?',
        options: [
          'A key written in double quotes.',
          'A trailing comma after the last pair in an object.',
          'A nested object as a value.',
          'The value null.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Double-quoted keys are required by JSON. Review this lesson\'s rules paragraph.',
          'Correct. A comma after the final pair breaks the whole document — the most common beginner breakage.',
          'Wrong. Nesting is how JSON carries rich structure. Review this lesson\'s rules paragraph.',
          'Wrong. null is one of JSON\'s six building blocks.',
        ],
        reviewLessonId: 'm7-l3',
      },
      {
        id: 'm7-l3-q3',
        prompt: 'You open an API\'s documentation to prepare a call. Which reading order matches this lesson?',
        options: [
          'Errors section first, then guess the endpoint.',
          'The blog posts about the API, then the base URL.',
          'Base URL → endpoint list → your endpoint\'s method, parameters, and authentication → the example request and example response → the errors section.',
          'The example response only; everything else is filler.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Errors come last, after you know what the call is supposed to do; and endpoints are read, not guessed. Review this lesson\'s documentation paragraph.',
          'Wrong. Commentary is not the contract; start from the reference material. Review this lesson\'s documentation paragraph.',
          'Correct. This order builds the full picture: where, which job, how to call it, what comes back, and what can go wrong.',
          'Wrong. The example response alone tells you nothing about method, parameters, or authentication. Review this lesson\'s documentation paragraph.',
        ],
        reviewLessonId: 'm7-l3',
      },
    ],
    keyTerms: [
      {
        term: 'JSON (JavaScript Object Notation)',
        definition: 'A lightweight, text-based, language-independent format for structured data; the standard is RFC 8259.',
      },
      {
        term: 'Object',
        definition: 'A JSON collection of key-value pairs in curly braces; keys are double-quoted strings.',
      },
      {
        term: 'Key-value pair',
        definition: 'One named entry in an object: "key": value.',
      },
      {
        term: 'Array',
        definition: 'An ordered JSON list in square brackets.',
      },
      {
        term: 'null',
        definition: 'The JSON value meaning deliberately empty or not applicable — not zero, not an empty string.',
      },
      {
        term: 'Trailing comma',
        definition: 'A comma after the last pair or item; invalid in JSON and a common breakage.',
      },
      {
        term: 'Example response',
        definition: 'The documented sample of what an endpoint returns; your map for reading the real JSON.',
      },
    ],
    recallCards: [
      {
        id: 'M7L3-RC1',
        front: 'Name JSON\'s six building blocks.',
        back: 'Object, array, string, number, boolean (true/false), null.',
      },
      {
        id: 'M7L3-RC2',
        front: 'What are the three JSON rules beginners break most?',
        back: 'Keys need double quotes; no trailing commas; no comments.',
      },
      {
        id: 'M7L3-RC3',
        front: 'What is the difference between null, 0, "", and []?',
        back: 'Deliberately empty; the number zero; an empty string; an existing but empty list.',
      },
      {
        id: 'M7L3-RC4',
        front: 'What is the documentation reading order from this lesson?',
        back: 'Base URL → endpoint list → method/parameters/authentication → example request and response → errors section.',
      },
      {
        id: 'M7L3-RC5',
        front: 'A response differs from the documented example response. What is the evaluator move?',
        back: 'Treat the mismatch itself as a reportable finding: name the key, the documented type, and the actual value.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "Working with JSON" (Learn web development) — supports JSON as a lightweight data-interchange format, objects, arrays, and parsing rules',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON',
      },
      {
        title:
          'RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — the Internet Standard defining JSON grammar, including no comments and no trailing commas',
        url: 'https://www.rfc-editor.org/rfc/rfc8259',
      },
      {
        title:
          'MDN, "HTTP messages" — supports the response body as the carrier of JSON data in API responses',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The JSON grammar (RFC 8259) is an Internet Standard and does not drift. Individual API documentation layouts and version structures vary and change; the reading order in this lesson is a method, not a description of one service.',
    ],
    verifyItems: [
      'Confirm the MDN JSON lesson still resolves at this URL; MDN reorganized its Learn section in 2024–2025.',
      'Confirm RFC 8259 remains the current JSON standard (check for a successor before reprinting).',
      'Confirm all JSON examples in this lesson remain valid per RFC 8259 (no trailing commas, double quotes throughout).',
    ],
  },
  {
    id: 'm7-l4',
    number: 4,
    title: 'Authentication Concepts, Rate Limits, and Safe Error Handling',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets you handle "unauthorized" and "too many requests" responses calmly, and keep credentials safe while you debug.',
    goal: 'By the end of this lesson you can explain API keys and tokens as secrets, the Authorization header\'s shape, what rate limits and 429/Retry-After mean, and a safe order for handling API errors.',
    why: 'Most API failures an evaluator meets are authentication failures or rate limits, not mysteries. Knowing 401 from 403, and knowing never to paste a real token into a ticket or a chatbot, is the difference between a professional debug and a security incident.',
    explanation: [
      'Why APIs authenticate: the server must know which account is calling, both to control access and to meter usage. The credential — an API key or a token — is a secret string issued by the service that proves your identity. Treat it like a password.',
      'The standard place for the credential is the Authorization request header, most commonly in the Bearer shape: Authorization: Bearer followed by the token. (The Bearer scheme comes from OAuth 2.0, RFC 6750.) Two placement rules protect you: never put a secret in the URL itself, because URLs get logged, bookmarked, and shared; and never paste a real key or token into tickets, screenshots, shared documents, or chatbots. Every credential in this course is a labeled placeholder such as SIMULATED-TOKEN. If a real secret ever leaks, treat it as compromised: report it and have it replaced (rotated) through the provider.',
      '401 versus 403, precisely: 401 Unauthorized means not authenticated — the credentials are missing, invalid, or expired, and the response carries a WWW-Authenticate header naming the scheme the server expects (for example Bearer). 403 Forbidden means the server knows who you are and you are still not allowed — re-sending credentials will not help; access must be granted.',
      'Rate limits: services cap how many requests one client may send in a period. Cross the cap and you get 429 Too Many Requests, often with a Retry-After header stating how many seconds to wait. The correct response is to slow down and wait the stated time, then resume; retrying harder is how a slowdown becomes a suspension.',
      'Safe error-handling order (memorize): one — read the status code class; two — read the headers that explain it (WWW-Authenticate on a 401, Retry-After on a 429 or 503); three — read the body\'s error message; four — act by class: for 4xx fix the request rather than blindly retrying (a repeated identical 4xx will fail identically), for 429 wait the stated time and retry, for 5xx wait and retry later, then report with evidence if it persists; five — record what you saw and did, so the next person does not start from zero.',
    ],
    analogy:
      'An API key is your office keycard. You hold it to the reader at every door — that tap is the Authorization header. A 401 is the reader not recognizing the card: expired or wrong card, and the little sign on the reader (WWW-Authenticate) says what it accepts. A 403 is the reader knowing your card perfectly well and still keeping that door locked: you need the facility manager to grant access, not more tapping. A rate limit is the building\'s delivery rule — "at most ten deliveries per hour" — with a sign saying when the dock reopens (Retry-After). And you never photocopy your keycard and pin it to the notice board: that is what pasting a token into a ticket is.',
    workedExample: {
      title: 'Step by step (simulated transcript)',
      steps: [
        'Situation: All requests, responses, and credentials below are simulated for practice. SIMULATED-TOKEN is a placeholder, not a real credential, and no calls are made.',
        'Call one: GET /v1/items with no Authorization header → 401 Unauthorized, header WWW-Authenticate: Bearer. Reading: not authenticated; the server says it expects a Bearer token.',
        'Call two: GET /v1/items with Authorization: Bearer SIMULATED-TOKEN → 401 again, body message "token expired". Reading: credentials present but invalid; the fix is a fresh token from the provider, not retries.',
        'Call three: same request with a fresh (simulated) token → 200 OK with the items JSON. Note for your report: the 401s named the mechanism, the body named the cause.',
        'Call four onward: a script fires twenty requests in two seconds → 429 Too Many Requests with Retry-After: 30. Reading: rate limit; wait 30 seconds, then resume at a slower pace.',
        'Later: a single call returns 500 Internal Server Error with body message "internal error, reference E-417" (simulated). Reading: the service\'s side; wait, retry later, and if it persists, report the reference with your timestamps.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated error-handling drill, about 4 minutes — all items are invented; no credentials or calls involved',
      steps: [
        'For each simulated response, write the correct next action before checking: (a) 401 with WWW-Authenticate: Bearer; (b) 403 Forbidden; (c) 429 with Retry-After: 45; (d) 400 with body message "unknown parameter: stats"; (e) 500 with a reference code.',
        'Check yourself: (a) attach or renew the credential, then retry once; (b) stop retrying — request access instead; (c) wait 45 seconds, then resume slower; (d) fix the parameter name (the docs say status), then retry; (e) wait and retry later; report with the reference if it persists.',
        'Secret-hygiene check (say each aloud): a token goes in the Authorization header, not the URL; never paste a real token into tickets, screenshots, documents, or chatbots; a leaked token is reported and rotated.',
        'Recite the five-step error-handling order from memory: status class → explaining headers → body message → act by class → record.',
        'If any answer differed, re-read this lesson\'s paragraphs on 401/403 and on the error-handling order.',
      ],
    },
    mistakes: [
      'Pasting a real key or token into a ticket, screenshot, shared doc, or chatbot while asking for help. Use placeholders; a leaked secret must be rotated.',
      'Putting credentials in the URL. URLs are logged and shared; the Authorization header is the documented place.',
      'Retrying a 4xx in a tight loop. An identical request fails identically; read the message and fix the request first.',
      'Ignoring Retry-After. The server told you the wait; hammering during it can turn a slowdown into a suspension.',
      'Treating 401 and 403 as the same error. 401 means not authenticated; 403 means authenticated but not allowed — different fixes.',
    ],
    quickCheck: [
      {
        id: 'm7-l4-q1',
        prompt: 'Where should an API token travel in a request, and why not in the URL?',
        options: [
          'In the URL path, so the server sees it early.',
          'In the page title of the request.',
          'In the Authorization header (for example the Bearer scheme); URLs get logged, bookmarked, and shared, which would expose the secret.',
          'Anywhere — placement does not affect security.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. URL paths are logged and shared; a secret in them is effectively public. Review this lesson\'s placement rules.',
          'Wrong. Requests have no page titles; the credential channel is the Authorization header. Review this lesson\'s Bearer paragraph.',
          'Correct. The header is the documented, standard channel — Authorization: Bearer followed by the token.',
          'Wrong. Placement is precisely the security issue: headers are not casually logged or shared the way URLs are.',
        ],
        reviewLessonId: 'm7-l4',
      },
      {
        id: 'm7-l4-q2',
        prompt: 'Your request returns 403 Forbidden even though your token is valid. What does it mean?',
        options: [
          'The token was not sent at all.',
          'You have exceeded the rate limit.',
          'The service is down for maintenance.',
          'The server knows who you are, and your account is not allowed to do this — retrying with the same token will not help; access must be granted.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. A missing credential produces 401, not 403. Review this lesson\'s 401-versus-403 paragraph.',
          'Wrong. Rate limiting is 429, usually with Retry-After. Review this lesson\'s rate-limits paragraph.',
          'Wrong. Maintenance and overload are 503 territory.',
          'Correct. 403 = authenticated but not permitted; the fix is an access grant, not a retry.',
        ],
        reviewLessonId: 'm7-l4',
      },
      {
        id: 'm7-l4-q3',
        prompt: 'A script gets 429 Too Many Requests with the header Retry-After: 30. What is the correct action?',
        options: [
          'Retry immediately and more frequently to get through the queue.',
          'Wait at least 30 seconds, then resume at a slower pace.',
          'Rotate your token immediately.',
          'Report the service as down.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Hammering during a rate limit is how a slowdown becomes a suspension. Review this lesson\'s rate-limits paragraph.',
          'Correct. Retry-After is the server stating the wait; honor it and slow down.',
          'Wrong. Nothing here is a credential failure; the token was accepted, you are just too fast. Review this lesson\'s 401-versus-429 contrast.',
          'Wrong. A 429 is a controlled, documented response — the opposite of an outage. Review this lesson\'s rate-limits paragraph.',
        ],
        reviewLessonId: 'm7-l4',
      },
    ],
    keyTerms: [
      {
        term: 'API key / token',
        definition: 'A secret string issued by a service that identifies your account on each call; treated like a password.',
      },
      {
        term: 'Authorization header',
        definition: 'The request header that carries credentials, most commonly as Authorization: Bearer followed by the token.',
      },
      {
        term: 'Bearer scheme',
        definition: 'The common authentication scheme from OAuth 2.0 (RFC 6750) in which holding the token is what grants access.',
      },
      {
        term: 'Rate limit',
        definition: 'A service\'s cap on how many requests one client may send in a period; crossing it returns 429.',
      },
      {
        term: 'Retry-After',
        definition: 'A response header stating how long to wait before the next request, sent with 429 or 503.',
      },
      {
        term: 'WWW-Authenticate',
        definition: 'The header on a 401 response naming the authentication scheme the server expects.',
      },
      {
        term: 'Secret hygiene',
        definition: 'Keeping credentials out of URLs, tickets, screenshots, and chatbots, and rotating any secret that leaks.',
      },
    ],
    recallCards: [
      {
        id: 'M7L4-RC1',
        front: 'Where does an API token belong, and where must it never go?',
        back: 'In the Authorization header (Bearer scheme); never in URLs, tickets, screenshots, shared docs, or chatbots.',
      },
      {
        id: 'M7L4-RC2',
        front: 'What is the difference between 401 and 403?',
        back: '401 = not authenticated (missing/invalid/expired credentials; see WWW-Authenticate). 403 = authenticated but not allowed; access must be granted.',
      },
      {
        id: 'M7L4-RC3',
        front: 'What do 429 and Retry-After mean, and what is the correct action?',
        back: 'Rate limit exceeded; Retry-After states the wait — wait it out, then resume more slowly.',
      },
      {
        id: 'M7L4-RC4',
        front: 'What is the five-step safe error-handling order?',
        back: 'Status class → explaining headers (WWW-Authenticate, Retry-After) → body message → act by class → record.',
      },
      {
        id: 'M7L4-RC5',
        front: 'What do you do if a real API token leaks into a ticket?',
        back: 'Treat it as compromised: report it and have it rotated (replaced) through the provider.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "401 Unauthorized" — supports 401 as lacking valid authentication credentials and the WWW-Authenticate response header naming the expected scheme',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401',
      },
      {
        title:
          'MDN, "HTTP authentication" — supports the challenge-response framework and 403 Forbidden for valid credentials with inadequate access',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Authentication',
      },
      {
        title:
          'MDN, "Authorization header" — supports the Authorization: <scheme> <credentials> syntax including the Bearer scheme',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Authorization',
      },
      {
        title:
          'MDN, "429 Too Many Requests" — supports 429 as rate limiting with an optional Retry-After header',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429',
      },
      {
        title:
          'MDN, "Retry-After header" — supports Retry-After as delay-seconds or a date for 429 and 503 responses',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After',
      },
      {
        title:
          'RFC 6750, "The OAuth 2.0 Authorization Framework: Bearer Token Usage" (IETF, October 2012) — defines Bearer token usage in the Authorization header',
        url: 'https://www.rfc-editor.org/rfc/rfc6750',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Status codes, the Bearer scheme, and Retry-After are stable standards (RFC 9110 family, RFC 6750, RFC 6585). Individual services\' rate-limit numbers, token formats, and error-body shapes change constantly; read each service\'s current documentation.',
    ],
    verifyItems: [
      'Confirm the MDN status/header pages still resolve at these URLs.',
      'Confirm RFC 6750 remains the current Bearer-token specification.',
      'Confirm every credential shown in this lesson is the labeled placeholder SIMULATED-TOKEN and that no real or realistic-looking key value appears anywhere.',
    ],
  },
  {
    id: 'm7-l5',
    number: 5,
    title: 'Case Study: An AI Service Returns 401, 429, or 500',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises turning a wall of API error codes into a calm, evidence-based diagnosis that a service team can act on.',
    goal: 'By the end of this lesson you can apply the read-status → read-headers → read-body → classify → act routine to a mixed failure log and write a factual incident note.',
    why: 'Real evaluation runs fail in mixed ways: an expired token at the start, a rate limit in the middle, a service wobble at the end. Beginners see "errors"; an evaluator sees three different causes with three different fixes — and a report that says which was which.',
    explanation: [
      'Note: All services, logs, credentials, and reference codes in this lesson are a clearly labeled simulation created for practice. No real service exists at these addresses, and no credential shown is real.',
      'The case: your team runs a nightly batch job that submits scoring requests to the simulated PracticeGrader API. This morning\'s log (simulated) shows three failure waves. Your job is to diagnose each wave separately instead of treating the run as one big failure.',
      'The routine, applied per wave. Step one — read the status codes. Step two — read the explaining headers (WWW-Authenticate, Retry-After). Step three — read the body messages. Step four — classify each wave as credential, request-shape, rate-limit, or service-side. Step five — act per class and record with timestamps.',
      'Wave one (simulated log): 09:00 — POST /v1/scores → 401, WWW-Authenticate: Bearer, body "token expired". Classification: credential problem. The token the job used had expired overnight. Action: renew the token through the provider and rerun; no request content needs changing.',
      'Wave two: 09:20 — after the token renewal, the job fires 50 requests in five seconds → 429 with Retry-After: 60. Classification: rate limit. Action: wait the stated 60 seconds, then resume with pauses between requests. The requests themselves are fine; the pace is not.',
      'Wave three: 09:45 — single calls intermittently return 500 with body "internal error, reference E-417" (simulated), while identical earlier calls succeeded. Classification: service-side problem, and the intermittent pattern plus a reference code is exactly what the service team needs. Action: pause the batch, retry later, and if it persists, report the reference codes and timestamps.',
      'The incident note (the deliverable): for each wave, one line — time window, endpoint, status code, explaining header, body message, classification, action taken, and verification. Three small diagnoses beat one big complaint.',
    ],
    analogy:
      'A night-shift porter\'s log shows three different reasons the mail cart got stopped. At 09:00 the door reader said "card expired" (401) — renew the card, the parcels were fine. At 09:20 the loading dock held up the "ten deliveries per hour" sign with a reopening time (429 with Retry-After) — come back slower. At 09:45 the sorting machine itself jammed and stamped a fault reference on the note (500 with a reference code) — that one belongs to the building engineers, and the reference is what they need. One shift, three mechanisms, three different owners. Nobody fixed the machine by renewing the card.',
    workedExample: {
      title: 'Simulated case — writing the incident note',
      steps: [
        'Ticket (simulated): "The nightly scoring batch to the PracticeGrader API (simulated) mostly failed. Attached: the log. Please fix the API."',
        'Read wave by wave, not as a blur: 401s from 09:00–09:15, 429s from 09:20–09:26, intermittent 500s from 09:45 onward.',
        'Wave one evidence: WWW-Authenticate: Bearer plus body "token expired" → credential cause. Fix: token renewed at 09:18; the first retried call returned 200 — verification recorded.',
        'Wave two evidence: Retry-After: 60 on every 429 → rate-limit cause. Fix: batch slowed to one request per five seconds after a 60-second wait; 09:35 onward returned 200s — verification recorded.',
        'Wave three evidence: 500s with reference E-417 on calls identical to ones that succeeded earlier → service-side cause. Action: batch paused; retried at 10:30, still intermittent; reported to the (simulated) service team with references and timestamps.',
        'Incident note (simulated): "Nightly batch failed in three distinct waves: (1) 09:00–09:15, 401 token expired, fixed by renewal, verified 09:18; (2) 09:20–09:26, 429 rate limit, fixed by honoring Retry-After: 60 and pacing, verified 09:35; (3) from 09:45, intermittent 500 reference E-417, service-side, reported with references and timestamps. No request-content defects found."',
        'Notice: the note assigns each wave a mechanism, an owner, and a verification — and it does not blame "the API" as one thing.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Simulated log-classification drill, about 5 minutes — all log lines are invented',
      steps: [
        'Classify each simulated log line as credential, request-shape, rate-limit, or service-side: (a) 401, WWW-Authenticate: Bearer, "token expired"; (b) 400, "unknown parameter: stats"; (c) 429, Retry-After: 30; (d) 500, "internal error, reference Q-88"; (e) 403, "account lacks scope: write"; (f) 404 on POST /v1/score (singular).',
        'Check yourself: (a) credential; (b) request-shape — the docs say status, not stats; (c) rate-limit; (d) service-side; (e) access grant needed — authenticated but not allowed; (f) request-shape — the documented path is /v1/scores (plural).',
        'Now write the one-line incident note for line (d): time, endpoint, status, reference, classification, action, verification.',
        'Recite the per-wave routine from memory: status → explaining headers → body → classify → act → record.',
        'If any classification differed, re-read this lesson and Lesson 4 before the exam.',
      ],
    },
    mistakes: [
      'Reading a mixed log as one failure. Different status codes in different time windows are different incidents with different owners.',
      'Retrying 401s or 400s unchanged. Credential and request-shape problems are fixed by changing the input, not by repetition.',
      'Treating 500 as "my fault." A 5xx is the service\'s verdict about itself; your job is evidence (references, timestamps), not self-blame.',
      'Reporting "the API is down" without references or timestamps. The service team needs exactly those.',
      'Pasting the job\'s real token into the incident note. Use a placeholder; the note needs the mechanism, not the secret.',
    ],
    quickCheck: [
      {
        id: 'm7-l5-q1',
        prompt: 'A batch log shows 401s with body "token expired" from 09:00–09:15, then 200s after a token renewal. What is the correct classification of the 09:00 wave?',
        options: [
          'A service outage.',
          'A rate limit.',
          'A credential problem: the expired token was the mechanism, proven by the 200s immediately after renewal.',
          'A malformed JSON body.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. An outage is 5xx territory; these were 401s, and renewal restored success. Review Lesson 5 (this lesson) on per-wave classification.',
          'Wrong. Rate limits are 429 with Retry-After, which never appears here. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
          'Correct. Status (401), body message ("token expired"), and the renewal-then-success verification all name one mechanism.',
          'Wrong. A body-format problem returns 400, not 401. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on acting by class.',
        ],
        reviewLessonId: 'm7-l5',
        reviewLessonIdsByOption: [['m7-l5'], ['m7-l4'], [], ['m7-l4']],
      },
      {
        id: 'm7-l5-q2',
        prompt: 'Identical calls succeeded at 09:00 but intermittently return 500 with "reference E-417" at 09:45. What does the evidence support?',
        options: [
          'The requests are malformed, because they fail.',
          'A service-side problem: identical calls succeeded earlier, so the requests did not change — and the reference codes plus timestamps are what the service team needs.',
          'The token expired again.',
          'The rate limit is still active.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Identical calls succeeded earlier; the request did not change, so the request is not the variable. Review Lesson 5 (this lesson), wave three.',
          'Correct. 5xx is the service\'s own verdict; intermittency plus a reference code is report-ready evidence.',
          'Wrong. An expired token returns 401, not 500. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
          'Wrong. A rate limit returns 429, not 500. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        ],
        reviewLessonId: 'm7-l5',
        reviewLessonIdsByOption: [['m7-l5'], [], ['m7-l4'], ['m7-l4']],
      },
      {
        id: 'm7-l5-q3',
        prompt: 'Which incident-note line is written correctly?',
        options: [
          '"09:20–09:26: POST /v1/scores returned 429 with Retry-After: 60 (rate limit). Action: waited 60 seconds, resumed paced at one request per five seconds. Verified: 200s from 09:35 onward. No credential or content defects."',
          '"The API was broken all morning."',
          '"Someone should look at the server."',
          '"Fixed by turning it off and on again."',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. Time window, endpoint, status, explaining header, classification, action, verification — the full shape from this lesson.',
          'Wrong. No times, codes, mechanism, action, or verification. Review Lesson 5 (this lesson) on the incident-note shape.',
          'Wrong. An assignment of blame-free vagueness, not evidence. Review Lesson 5 (this lesson).',
          'Wrong. No mechanism is named, and "restarted it" is not verification. Review Lesson 5 (this lesson).',
        ],
        reviewLessonId: 'm7-l5',
        reviewLessonIdsByOption: [[], ['m7-l5'], ['m7-l5'], ['m7-l5']],
      },
    ],
    keyTerms: [
      {
        term: 'Batch job',
        definition: 'A scripted run of many API calls in sequence, where failures arrive in waves worth classifying separately.',
      },
      {
        term: 'Failure wave',
        definition: 'A cluster of same-cause failures in one time window; each wave gets its own classification.',
      },
      {
        term: 'Classification',
        definition: 'Labeling a wave as credential, request-shape, rate-limit, or service-side before acting.',
      },
      {
        term: 'Reference code',
        definition: 'A service-provided error identifier (simulated here as E-417) that lets the service team locate the internal failure.',
      },
      {
        term: 'Incident note',
        definition: 'The per-wave record: time window, endpoint, status, explaining header, body message, classification, action, verification.',
      },
      {
        term: 'Pacing',
        definition: 'Deliberately spacing requests to stay under a rate limit after a 429.',
      },
    ],
    recallCards: [
      {
        id: 'M7L5-RC1',
        front: 'What is the per-wave diagnostic routine for a mixed API failure log?',
        back: 'Read status codes → read explaining headers → read body messages → classify (credential / request-shape / rate-limit / service-side) → act per class → record with timestamps.',
      },
      {
        id: 'M7L5-RC2',
        front: 'How do you prove a 401 wave was a credential problem rather than a service outage?',
        back: 'Renew the credential and show the same calls return 200 afterward — renewal-then-success is the verification.',
      },
      {
        id: 'M7L5-RC3',
        front: 'What makes intermittent 500s on previously successful calls strong evidence of a service-side problem?',
        back: 'The requests did not change, so the variable is the service; reference codes and timestamps complete the report.',
      },
      {
        id: 'M7L5-RC4',
        front: 'What belongs in each line of an incident note?',
        back: 'Time window, endpoint, status code, explaining header, body message, classification, action taken, verification.',
      },
    ],
    sources: [
      {
        title:
          'MDN, "401 Unauthorized" — supports the credential-failure wave and the WWW-Authenticate header in the case log',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/401',
      },
      {
        title:
          'MDN, "429 Too Many Requests" — supports the rate-limit wave and Retry-After behavior',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429',
      },
      {
        title:
          'MDN, "500 Internal Server Error" — supports 500 as a generic server-side verdict and the practice of logging request references',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/500',
      },
      {
        title:
          'MDN, "Retry-After header" — supports honoring the stated wait before resuming requests',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Retry-After',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The status codes and headers in this case are stable standards. Real services\' error bodies, reference-code formats, and rate-limit numbers vary; read the current documentation of the service you are evaluating.',
    ],
    verifyItems: [
      'Confirm all log lines, reference codes, and credentials in this lesson remain clearly labeled as simulated.',
      'Confirm the MDN status pages (401, 429, 500) still resolve at these URLs.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm7-capstone',
  title: 'Capstone: Read and Debug the PracticeGrader API',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. Your team uses a simulated AI scoring service, and a colleague\'s scripted run failed overnight (full scenario below).',
    'Your assignment: complete the five tasks below — reading the documentation, forming requests, reading JSON, and handling errors — to produce a diagnosis. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — the service, documentation, credentials, and log lines below are invented for this exercise; no real calls exist',
    title: 'The "PracticeGrader API" (simulated) and the overnight run',
    facts: [
      { label: 'Documentation excerpt (simulated) — base URL', value: 'https://api.practicegrader.example.org' },
      {
        label: 'Documentation excerpt (simulated) — endpoints',
        value: 'GET /v1/items?status=... lists items; GET /v1/items/{id} fetches one item; POST /v1/scores submits a score with a JSON body {"item_id": ..., "score": ...} and requires Content-Type: application/json',
      },
      {
        label: 'Documentation excerpt (simulated) — authentication',
        value: 'All endpoints require Authorization: Bearer <token>; tokens expire after 24 hours',
      },
      {
        label: 'Documentation excerpt (simulated) — errors',
        value: '400 bad parameter; 401 missing/expired token; 403 insufficient access; 429 rate limit (see Retry-After); 500 internal error with a reference code',
      },
      { label: 'Overnight log line 1 (simulated)', value: '02:10 POST /v1/scores → 401, WWW-Authenticate: Bearer, body "token expired"' },
      { label: 'Overnight log line 2 (simulated)', value: '02:12 POST /v1/scores → 400, body "unknown parameter: stats"' },
      { label: 'Overnight log line 3 (simulated)', value: '02:14 GET /v1/items?status=pending → 429, Retry-After: 120' },
      { label: 'Overnight log line 4 (simulated)', value: '02:30 GET /v1/items/42 → 200, body {"item_id": "42", "scores": {"clarity": 4}, "reviewer": null}' },
    ],
  },
  questions: [
    {
      id: 'm7-capstone-t1',
      prompt: 'Task 1 (20%) — Form the call. You need the full list of items still awaiting review. Using the documented endpoints, which request is correctly formed?',
      options: [
        'POST https://api.practicegrader.example.org/v1/items with a JSON body of {"status": "pending"}.',
        'GET https://api.practicegrader.example.org with status=pending in the Authorization header.',
        'GET https://api.practicegrader.example.org/v1/items?status=pending with the Authorization header attached.',
        'GET https://api.practicegrader.example.org/v1/items/pending?status=all.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong on two counts: listing is retrieval (GET), and the docs put the filter in the query, not a body. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Wrong. The endpoint path is missing, and Authorization carries the token, never payload filters. Review Lesson 2 — Methods, Parameters, Headers, and Responses on parameter placement.',
        'Correct. Base URL + documented path + filter as a query parameter + the required credential header.',
        'Wrong. The docs define no /v1/items/pending path; inventing paths is guessing, and the documented filter is a query parameter. Review Lesson 1 — APIs, Endpoints, and Structured Requests on reading endpoints from documentation.',
      ],
      reviewLessonId: 'm7-l2',
      reviewLessonIdsByOption: [['m7-l2'], ['m7-l2'], [], ['m7-l1']],
    },
    {
      id: 'm7-capstone-t2',
      prompt: 'Task 2 (20%) — Diagnose log line 1: 02:10 POST /v1/scores → 401, WWW-Authenticate: Bearer, "token expired". What is the correct action?',
      options: [
        'Renew the token through the provider (the docs say tokens expire after 24 hours), attach the fresh one in the Authorization header, and rerun — the request content needs no change.',
        'Rewrite the JSON body of the request.',
        'Wait 120 seconds and retry the identical request.',
        'Move the token into the URL so the server sees it sooner.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Status 401 plus "token expired" plus the documented 24-hour expiry names one mechanism and one fix.',
        'Wrong. A body problem returns 400; this verdict is about authentication. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. Waiting is the 429 response; a 401 without renewal fails identically forever. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on acting by class.',
        'Wrong. Secrets never go in URLs — they are logged and shared. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on placement rules.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [[], ['m7-l4'], ['m7-l4'], ['m7-l4']],
    },
    {
      id: 'm7-capstone-t3',
      prompt: 'Task 3 (20%) — Diagnose log line 2: 02:12 POST /v1/scores → 400, body "unknown parameter: stats". What is the correct reading?',
      options: [
        'The service rejected the score because the account lacks access.',
        'The request used a parameter name the endpoint does not document; fix the body to match the documented fields (item_id, score) and retry.',
        'The rate limit was exceeded.',
        'The token expired again.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Access refusal is 403; this 400 names an unknown parameter. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on 400/401/403 distinctions.',
        'Correct. The body\'s own message names the defect; comparing against the documented fields (Lesson 3\'s example-response habit) gives the exact fix.',
        'Wrong. Rate limiting is 429 with Retry-After. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. An expired token is a 401, as log line 1 showed. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [['m7-l4'], [], ['m7-l4'], ['m7-l4']],
    },
    {
      id: 'm7-capstone-t4',
      prompt: 'Task 4 (20%) — Read log line 4\'s JSON: {"item_id": "42", "scores": {"clarity": 4}, "reviewer": null}. Which statement is accurate?',
      options: [
        'scores is an array of numbers.',
        'reviewer is an empty string.',
        'The document is invalid because a value is null.',
        'scores is a nested object with a numeric clarity value, and reviewer is deliberately empty (null) — no reviewer assigned yet.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Curly braces make scores an object; arrays use square brackets. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Wrong. null is not a string; "" would be an empty string. Review Lesson 3 — Read JSON Responses and API Documentation on the null distinction.',
        'Wrong. null is a valid JSON value. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Correct. Nested object for scores, and null meaning deliberately empty — exactly the documented reading.',
      ],
      reviewLessonId: 'm7-l3',
      reviewLessonIdsByOption: [['m7-l3'], ['m7-l3'], ['m7-l3'], []],
    },
    {
      id: 'm7-capstone-t5',
      prompt: 'Task 5 (20%) — Close the overnight ticket. Which note correctly summarizes the run?',
      options: [
        '"The API failed all night; please investigate."',
        '"The token was the only problem; everything else was fine."',
        '"Three distinct causes: 02:10 401 token expired (renew; expires every 24 h per docs); 02:12 400 unknown parameter stats (fix body to item_id/score); 02:14 429 rate limit (honor Retry-After: 120 and pace requests). 02:30 calls succeeded; no service-side faults found in this log."',
        '"Reinstall the script and delete the logs."',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. No times, codes, causes, or actions — nothing to act on. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500 on the incident-note shape.',
        'Wrong. The log shows three separate waves with three mechanisms; collapsing them hides the 400 and 429. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500 on per-wave classification.',
        'Correct. Each wave has its status, mechanism, fix, and the success evidence — the incident-note shape from the case study.',
        'Wrong. Destroys evidence and fixes nothing; the log is the diagnosis. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
      ],
      reviewLessonId: 'm7-l5',
      reviewLessonIdsByOption: [['m7-l5'], ['m7-l5'], [], ['m7-l5']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm7-exam',
  title: 'Web APIs Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm7-exam-e1',
      prompt: 'What is a web API?',
      options: [
        'An interface for programs, reached over HTTP, that returns structured data (usually JSON) instead of pages.',
        'A website with a login page.',
        'A browser extension.',
        'A database stored on your laptop.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Documented rules, HTTP transport, machine-readable data.',
        'Wrong. A login page is for humans; an API serves programs. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. An extension is browser software; an API is a documented service contract reached over the network. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. An API is an interface to a (usually remote) service, not a local file. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
      ],
      reviewLessonId: 'm7-l1',
      reviewLessonIdsByOption: [[], ['m7-l1'], ['m7-l1'], ['m7-l1']],
    },
    {
      id: 'm7-exam-e2',
      prompt: 'An API\'s base URL is https://api.example.org and the docs list GET /v1/metrics. The full endpoint address is:',
      options: [
        'https://api.example.org/v1/metrics.',
        'GET://api.example.org/v1/metrics.',
        'https://v1/metrics.',
        'https://api.example.org.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Base URL + endpoint path; GET is the separate method.',
        'Wrong. The method is not part of the address; the scheme is https. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. Without the base URL there is no server to contact. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
        'Wrong. That omits the endpoint path, so it does not name the job. Review Lesson 1 — APIs, Endpoints, and Structured Requests.',
      ],
      reviewLessonId: 'm7-l1',
      reviewLessonIdsByOption: [[], ['m7-l1'], ['m7-l1'], ['m7-l1']],
    },
    {
      id: 'm7-exam-e3',
      prompt: 'Which method should be used to retrieve data without changing anything on the server?',
      options: [
        'POST.',
        'DELETE.',
        'PUT.',
        'GET.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. POST submits data and usually causes a change. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Wrong. DELETE removes resources. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Wrong. PUT replaces a resource. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Correct. GET retrieves and should only retrieve — no body, no change.',
      ],
      reviewLessonId: 'm7-l2',
      reviewLessonIdsByOption: [['m7-l2'], ['m7-l2'], ['m7-l2'], []],
    },
    {
      id: 'm7-exam-e4',
      prompt: 'You must submit a large structured payload as JSON. Where does the payload go, and which header must accompany it?',
      options: [
        'In the query string, with an Accept header.',
        'In the request body, with Content-Type: application/json.',
        'In the URL path, with an Authorization header.',
        'In the status code, with a WWW-Authenticate header.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Query parameters are small filters; large payloads belong in the body. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Correct. Body for the payload; Content-Type declares its format so the server can read it.',
        'Wrong. The path identifies which resource; Authorization carries credentials. Review Lesson 2 — Methods, Parameters, Headers, and Responses.',
        'Wrong. A request has no status code; WWW-Authenticate is a response header. Review Lesson 2 — Methods, Parameters, Headers, and Responses on request versus response parts.',
      ],
      reviewLessonId: 'm7-l2',
      reviewLessonIdsByOption: [['m7-l2'], [], ['m7-l2'], ['m7-l2']],
    },
    {
      id: 'm7-exam-e5',
      prompt: 'Which of these is valid JSON?',
      options: [
        "{'item': 'A-1'}",
        '{"item": "A-1",}',
        '{"item": "A-1", "score": 4}',
        '{"item": "A-1" // first item}',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. JSON requires double quotes for keys and strings. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Wrong. The trailing comma after "A-1" breaks the document. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Correct. Double-quoted keys and string, a number, no trailing comma, no comments.',
        'Wrong. JSON has no comments. Review Lesson 3 — Read JSON Responses and API Documentation.',
      ],
      reviewLessonId: 'm7-l3',
      reviewLessonIdsByOption: [['m7-l3'], ['m7-l3'], [], ['m7-l3']],
    },
    {
      id: 'm7-exam-e6',
      prompt: 'A response body reads {"eta_seconds": null}. What does the null communicate?',
      options: [
        'The estimate is zero seconds.',
        'The field is deliberately empty or not applicable — which is different from 0, "", or [].',
        'The JSON is corrupted.',
        'The estimate is the string "null".',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Zero would be written 0; null is a distinct value. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Correct. null means deliberately empty, distinct from zero, an empty string, or an empty list.',
        'Wrong. null is a valid JSON value. Review Lesson 3 — Read JSON Responses and API Documentation.',
        'Wrong. A string would be quoted; bare null is the empty marker. Review Lesson 3 — Read JSON Responses and API Documentation.',
      ],
      reviewLessonId: 'm7-l3',
      reviewLessonIdsByOption: [['m7-l3'], [], ['m7-l3'], ['m7-l3']],
    },
    {
      id: 'm7-exam-e7',
      prompt: 'A call returns 401 with WWW-Authenticate: Bearer, and a minute later another call returns 403. What changed?',
      options: [
        'Nothing — 401 and 403 are the same error.',
        'The rate limit kicked in.',
        'The service went down between the calls.',
        'First the request was not authenticated at all; then it was authenticated but the account is not allowed this action.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. They name different mechanisms with different fixes. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. Rate limiting is 429. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Wrong. An outage is 5xx. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Correct. 401 = not authenticated; 403 = authenticated but not permitted. Two different doors in the same corridor.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [['m7-l4'], ['m7-l4'], ['m7-l4'], []],
    },
    {
      id: 'm7-exam-e8',
      prompt: 'While debugging, a colleague asks you to paste your real API token into the shared ticket "so they can test." What is the professional response?',
      options: [
        'Paste it, but delete the ticket afterward.',
        'Paste only the first half of the token.',
        'Never paste a real token anywhere shared; use a placeholder, and if a real token already leaked, report it and have it rotated.',
        'Email the token instead of using the ticket.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. A shared ticket is exposure even briefly; deletion does not undo copies. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling on secret hygiene.',
        'Wrong. Partial secrets still leak and teach a bad habit. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
        'Correct. Placeholders in shared artifacts; any leaked real secret is reported and rotated.',
        'Wrong. Email is another shared, logged channel — same exposure, different pipe. Review Lesson 4 — Authentication Concepts, Rate Limits, and Safe Error Handling.',
      ],
      reviewLessonId: 'm7-l4',
      reviewLessonIdsByOption: [['m7-l4'], ['m7-l4'], [], ['m7-l4']],
    },
    {
      id: 'm7-exam-e9',
      prompt: 'A log shows one wave of 429s with Retry-After: 60 and, an hour later, a wave of 500s. Why classify them separately?',
      options: [
          'You should not — all errors in one run have one cause.',
          'Because 500s are more serious, so the 429s can be ignored.',
          'Because the 429 wave is a request-pace problem owned by the caller, while the 500 wave is a service-side problem owned by the provider — different mechanisms, different fixes, different owners.',
          'Because status codes are random and classification is impossible.',
        ],
      correctIndex: 2,
      explanations: [
        'Wrong. Mixed logs normally contain several mechanisms; per-wave classification is the case study\'s core move. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
        'Wrong. Both waves need their own action; ignoring a rate limit teaches the job nothing. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
        'Correct. Mechanism, fix, and owner differ per class — which is why the routine reads status, headers, and body per wave.',
        'Wrong. Status codes are standardized verdicts with defined classes. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
      ],
      reviewLessonId: 'm7-l5',
      reviewLessonIdsByOption: [['m7-l5'], ['m7-l5'], [], ['m7-l5']],
    },
    {
      id: 'm7-exam-e10',
      prompt: 'What is the correct error-handling order from this module?',
      options: [
        'Retry immediately → read the body → ask for help.',
        'Read the status class → read the explaining headers (WWW-Authenticate, Retry-After) → read the body message → act by class → record what you saw and did.',
        'Rotate the token → clear the cache → restart the laptop.',
        'Read the body only → guess → close the ticket.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Immediate blind retries make 4xx and 429 situations worse. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500 on the per-wave routine.',
        'Correct. Status, explaining headers, body, class-based action, record — in that order.',
        'Wrong. Untargeted actions with no evidence, and none of them read the error. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
        'Wrong. The body without the status class can mislead, and guessing is not diagnosis. Review Lesson 5 — Case Study: An AI Service Returns 401, 429, or 500.',
      ],
      reviewLessonId: 'm7-l5',
      reviewLessonIdsByOption: [['m7-l5'], [], ['m7-l5'], ['m7-l5']],
    },
  ],
}
