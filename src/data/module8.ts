import type { Assessment, Lesson } from '@/types/learning'

// Module 8 — Data Formats AI Work Uses.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// All datasets, logs, file names, and scenarios are labeled simulations.
// No real personal data, credentials, or secrets appear anywhere in this module.

export const lessons: Lesson[] = [
  {
    id: 'm8-l1',
    number: 1,
    title: 'Structured Data, Tables, and CSV',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator recognize the tabular formats that most evaluation datasets arrive in and predict where reading them can go wrong.',
    goal: 'By the end of this lesson you can explain what structured data is, read a small CSV file by eye, and state the core rules of the common CSV format.',
    why: 'Evaluation work runs on tables: rows of prompts, responses, and scores. When a dataset will not open or import, the cause is very often a simple formatting rule. Knowing what a table and a CSV file are supposed to look like lets you spot the problem in seconds instead of guessing.',
    explanation: [
      'Structured data is data organized into a predictable layout so software can find each piece without guessing. The most common layout is the table: each row is one record (one item, one person, one evaluation result), each column is one field (one kind of fact, such as name, score, or date), and every record has the same fields in the same order. The opposite is unstructured data, such as a free-written paragraph, where facts are not laid out in fixed positions.',
      'A spreadsheet stores a table inside a program-specific file. CSV, short for comma-separated values, stores a table as plain text: one record per line, with a comma between fields. Because it is plain text, almost every spreadsheet, database, and data tool on any operating system can read and write it. That is why evaluation datasets so often arrive as CSV files.',
      'In 2005 the Internet Engineering Task Force published RFC 4180, which documents the common format for CSV files and registers the official media type text/csv. Its core rules are: each record sits on its own line; an optional header line at the top contains the field names; every line should have the same number of fields; and any field that contains a comma, a double quote, or a line break must be wrapped in double quotes. Spaces are part of the field and are not ignored.',
      'Important honesty note: RFC 4180 is an informational document, not an enforced standard. It describes what most implementations do, but programs still differ in details — some tools use semicolons instead of commas in countries where the comma is the decimal mark, and tools disagree about whether a header line is present. When a CSV looks wrong in one program, suspect a convention difference before suspecting corruption.',
      'A brief structured-data history. Tables are older than computers: merchants kept rows and columns in paper ledgers for centuries. Early computers inherited the idea through punched cards, where each card held one record in fixed positions. Comma-separated conventions for exchanging lists of values go back to the early 1970s mainframe era, and the first widely popular spreadsheet program, VisiCalc in 1979, made the interactive table an everyday tool. For decades each program saved tables in its own way, which is why the 2005 RFC 4180 description of the common CSV format mattered: it wrote down the shared convention and gave the format its registered media type.',
    ],
    analogy:
      'Think of a paper sign-in sheet at an event. Each line is one visitor (a record), and the printed columns are name, time, and signature (fields). The column titles at the top are the header line. CSV is the same sheet copied into plain text with a comma marking each column edge. Now imagine one visitor whose last name contains a comma — you would circle that whole name so nobody mistakes it for two columns. That circle is the double-quote wrapping rule. And if two events print their sheets differently — one with dates first, one without — the sheets are both "sign-in sheets" yet not interchangeable. That is why CSV files from different programs sometimes disagree.',
    workedExample: {
      title: 'Step by step — reading a simulated CSV by eye',
      steps: [
        'Situation: A teammate sends a small evaluation file (simulated, invented for practice) and asks you to confirm it is readable. Opened in a plain text editor, it shows:',
        'Line 1: prompt,response,score',
        'Line 2: "Say hello","Hello! How can I help?",5',
        'Line 3: "Describe rain","Rain is water falling, in drops",4',
        'Read the header: line 1 names three fields — prompt, response, score. Every record should therefore have three fields.',
        'Check line 2: three quoted fields, no stray commas outside the quotes. Valid against the RFC 4180 rules.',
        'Check line 3: the response contains a comma ("falling, in drops"), and it is correctly wrapped in double quotes, so a reader sees three fields, not four. If the quotes were missing, most tools would split that record into four fields and break the table.',
        'Conclusion you can report: the file is a well-formed three-column CSV with a header; it should import cleanly into any tool that follows the common format.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 4 minutes — create and read a tiny CSV',
      steps: [
        'Open Notepad (press the Windows key, type Notepad, press Enter).',
        'Type exactly three lines: first line "prompt,response,score", second line "Test one,Works fine,5", third line "Test two,Works, with a comma,4" — but for the third line, wrap the middle field in double quotes like this: "Test two","Works, with a comma",4.',
        'Save the file to your Documents folder with the name practice.csv (in Notepad, set Save as type to All Files so the extension is exactly .csv).',
        'Find the file in File Explorer and open it. If a spreadsheet program opens it, notice how the quoted comma stays inside one cell. If Notepad opens it, you see the raw text — both views are the same file.',
        'Delete practice.csv when you are done if you like; it contains only invented practice text.',
        'There is nothing to submit. Creating and reading a CSV by hand is the skill.',
      ],
    },
    mistakes: [
      'Assuming CSV is one strict standard. RFC 4180 documents a common format; real programs still differ in delimiters, headers, and quoting habits.',
      'Forgetting to quote fields that contain commas. An unquoted comma splits one field into two and shifts every later column of that record.',
      'Treating spaces around commas as invisible. In the common format, spaces belong to the field; "apple, banana" has a second field that starts with a space.',
      'Assuming the first line is always a header. The header is optional; a file can start with data. Check before treating row one as names.',
      'Editing a CSV in a word processor. Word processors add invisible formatting that breaks plain-text data files; use a plain text editor or a spreadsheet.',
    ],
    quickCheck: [
      {
        id: 'm8-l1-q1',
        prompt: 'What makes data "structured"?',
        options: [
          'It is stored on a computer instead of on paper.',
          'It is written in formal English.',
          'It is organized into a predictable layout of records and fields so software can find each piece without guessing.',
          'It is protected with a password.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Paper ledgers were structured data centuries before computers; the storage medium is not what makes data structured.',
          'Wrong. Language style has nothing to do with it; a polite paragraph is still unstructured because its facts have no fixed positions.',
          'Correct. Predictable records and fields — the table layout — are the definition used throughout this module.',
          'Wrong. Protection is a separate topic; a password-protected diary full of free text is still unstructured data.',
        ],
        reviewLessonId: 'm8-l1',
      },
      {
        id: 'm8-l1-q2',
        prompt: 'Under the common CSV format described by RFC 4180, when must a field be wrapped in double quotes?',
        options: [
          'Always — every field must be quoted.',
          'When the field itself contains a comma, a double quote, or a line break.',
          'Only when the field contains numbers.',
          'Never — quoting is optional decoration.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Quoting is allowed on any field but only required when the field contains one of the special characters; many files quote nothing at all.',
          'Correct. This is the quoting rule that keeps a comma inside a field from splitting the record.',
          'Wrong. Numbers need no special treatment in CSV; every field is just text.',
          'Wrong. Without the quotes around a comma-containing field, readers will split that record into too many fields and break the table.',
        ],
        reviewLessonId: 'm8-l1',
      },
      {
        id: 'm8-l1-q3',
        prompt: 'A CSV file opens correctly in one program but shows shifted columns in another. What is the best first suspicion?',
        options: [
          'The file is infected and must be deleted.',
          'The computer is too old to read CSV files.',
          'CSV is a fully enforced standard, so the second program is broken beyond repair.',
          'A convention difference: RFC 4180 is informational, and programs differ in delimiters, quoting, and header assumptions.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. A display difference between two healthy programs points to format conventions, not infection; deleting the file destroys evidence.',
          'Wrong. CSV is plain text from the 1970s era of conventions; age of hardware is irrelevant.',
          'Wrong. RFC 4180 documents a common format rather than enforcing one, which is exactly why such differences happen.',
          'Correct. Check which delimiter each program expects and whether a header is assumed before blaming the file.',
        ],
        reviewLessonId: 'm8-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Structured data',
        definition: 'Data organized into a predictable layout (such as records and fields) so software can locate each piece reliably.',
      },
      {
        term: 'Record',
        definition: 'One row of a table: all the facts about one item.',
      },
      {
        term: 'Field',
        definition: 'One column of a table: one kind of fact, such as score or date.',
      },
      {
        term: 'CSV (comma-separated values)',
        definition: 'A plain-text table format with one record per line and a comma between fields.',
      },
      {
        term: 'Header line',
        definition: 'The optional first line of a CSV file containing the field names.',
      },
      {
        term: 'RFC 4180',
        definition: 'The 2005 informational document describing the common CSV format and registering the text/csv media type.',
      },
      {
        term: 'Media type',
        definition: 'A registered label for a kind of content, such as text/csv, maintained in the IANA registry.',
      },
    ],
    recallCards: [
      {
        id: 'M8L1-RC1',
        front: 'What is structured data?',
        back: 'Data organized into a predictable layout of records and fields so software can find each piece without guessing.',
      },
      {
        id: 'M8L1-RC2',
        front: 'Describe the basic CSV layout.',
        back: 'Plain text: one record per line, commas between fields, an optional header line of field names.',
      },
      {
        id: 'M8L1-RC3',
        front: 'When must a CSV field be wrapped in double quotes?',
        back: 'When the field itself contains a comma, a double quote, or a line break.',
      },
      {
        id: 'M8L1-RC4',
        front: 'Is CSV a single enforced standard?',
        back: 'No. RFC 4180 (2005) documents the common format informationally; programs still differ in delimiters, quoting, and header handling.',
      },
      {
        id: 'M8L1-RC5',
        front: 'What is the registered media type for CSV, and where is it registered?',
        back: 'text/csv, registered through RFC 4180 in the IANA media types registry.',
      },
    ],
    sources: [
      {
        title:
          'RFC 4180, "Common Format and MIME Type for Comma-Separated Values (CSV) Files" (IETF, October 2005) — supports the record-per-line layout, optional header, equal field counts, quoting rules, spaces as field content, and the informational (non-standard) status',
        url: 'https://www.rfc-editor.org/rfc/rfc4180',
      },
      {
        title:
          'IANA Media Types registry — supports text/csv and application/json as registered media types with their defining references',
        url: 'https://www.iana.org/assignments/media-types/media-types.xhtml',
      },
      {
        title:
          'MDN Web Docs, "Media types (MIME types)" — supports media types as content labels used by browsers and servers, with text/csv as a text-type example',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the common CSV rules and the text/csv registration are stable since 2005. What changes is how individual spreadsheet and data tools display or export CSV (default delimiters, quoting habits); verify behavior in the tool you actually use.',
    ],
    verifyItems: [
      'Confirm RFC 4180 remains the current CSV description at rfc-editor.org (Informational, October 2005). (Historical document, low risk.)',
      'Confirm the IANA media types registry still lists text/csv referencing RFC 4180. (Registry page is large and regenerated often; search the page for text/csv.)',
      'Confirm Notepad saving steps (Save as type: All Files) still match current Windows. (UI path can change.)',
    ],
  },
  {
    id: 'm8-l2',
    number: 2,
    title: 'JSON: Keys, Values, Objects, and Arrays',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator read the JSON payloads that AI tools and APIs exchange and spot when one is malformed.',
    goal: 'By the end of this lesson you can name the six JSON value types, read a small JSON object, and identify the most common syntax errors that make JSON invalid.',
    why: 'JSON is the default language of AI work: API requests and responses, configuration files, annotation exports, and model metadata are usually JSON. An evaluator who can read it can check what a tool actually sent or received instead of trusting a summary screen.',
    explanation: [
      'JSON (JavaScript Object Notation) is a lightweight, text-based, language-independent data interchange format. It was derived from JavaScript object syntax, but it is not JavaScript: nearly every programming environment can read and write it. The current specification is RFC 8259 (December 2017), and its registered media type is application/json. A JSON file is a plain text file, usually with the extension .json.',
      'JSON has exactly six kinds of value. String: text in double quotes, such as "good". Number: written in decimal, such as 4 or 2.5. Boolean: the words true or false, without quotes. Null: the word null, meaning an empty or absent value. Object: an unordered collection of key-value pairs inside curly braces, where every key is a double-quoted string followed by a colon, such as {"score": 4}. Array: an ordered list of values inside square brackets, such as ["a", "b"]. Objects and arrays nest, so one document can hold a whole dataset.',
      'JSON is stricter than it looks. Strings and keys must use double quotes, never single quotes. Objects and arrays must not end with a trailing comma before the closing bracket. Comments are not allowed. A single misplaced comma or quote makes the whole document invalid, and a strict parser will reject all of it — there is no partial credit.',
      'Two vocabulary words you will meet constantly: parsing means reading JSON text and turning it into values a program can work with; serialization (or "stringify") is the reverse, turning program values into JSON text for storage or transmission. When a tool reports a parse error, it means the text broke the JSON rules, and the error usually names a line or position to inspect.',
    ],
    analogy:
      'JSON is like a labeled parts bin system in a workshop. An object is a cabinet of labeled drawers: each label (the key, in double quotes) opens to exactly one item (the value). An array is a numbered shelf: position one, position two, position three, in order. The six value types are the only kinds of items the system stocks. The strict syntax is the rule that every drawer must shut properly: one label left unquoted or one comma left dangling and the inventory clerk (the parser) refuses the whole cabinet rather than guessing what you meant.',
    workedExample: {
      title: 'Step by step — checking a simulated JSON record',
      steps: [
        'Situation: An evaluation tool rejects a small JSON file (simulated, invented for practice). The file contains one object per evaluation item; the rejected one reads:',
        '{"prompt": "Name a primary color", "response": "Red", "score": 5, "tags": ["color", "easy"],}',
        'Check the value types: "prompt" and "response" are strings, 5 is a number, "tags" is an array of strings. All six types used here are legal.',
        'Check the keys: every key is double-quoted and followed by a colon. Good.',
        'Check the quotes: all strings use double quotes, not single quotes. Good.',
        'Find the error: after the closing square bracket of the array there is a comma and then the closing curly brace — a trailing comma. JSON forbids it.',
        'Fix and verify: delete that last comma so the line ends with ]} — the object now parses. Report: "Import failure caused by a trailing comma before the closing brace; JSON does not allow trailing commas."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 3 minutes — spot the invalid JSON',
      steps: [
        'This is a labeled in-app simulation: the snippets below are invented practice text, not real data.',
        'Snippet A: {"item": 7, "label": "pass"} — Snippet B: {\'item\': 7} — Snippet C: {"item": 7,} — Snippet D: {"tags": ["a", "b"]}',
        'Decide which snippets are valid JSON and name the exact rule each invalid one breaks.',
        'Answer: A and D are valid. B breaks the double-quotes rule (single quotes are not allowed). C breaks the trailing-comma rule.',
        'Say out loud the four strictness rules: double quotes only, no trailing commas, no comments, keys must be quoted strings.',
        'There is nothing to submit. Being able to justify "valid" or "invalid" with a named rule is the skill.',
      ],
    },
    mistakes: [
      'Using single quotes. JSON strings and keys require double quotes; single quotes are the most common hand-editing error.',
      'Leaving a trailing comma after the last item. JavaScript tolerates this in code; JSON does not.',
      'Writing unquoted keys. Every key must be a double-quoted string, even if it looks like a plain word.',
      'Expecting comments or undefined values. JSON has neither; it supports only the six value types.',
      'Assuming a file that looks like JSON is valid. Only a strict parse confirms validity; one bad character anywhere rejects the whole document.',
    ],
    quickCheck: [
      {
        id: 'm8-l2-q1',
        prompt: 'Which of these is valid JSON?',
        options: [
          '{\'score\': 5}',
          '{"score": 5}',
          '{score: 5}',
          '{"score": 5,}',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Single quotes are not allowed; JSON strings and keys require double quotes.',
          'Correct. Double-quoted key, colon, numeric value, no trailing comma.',
          'Wrong. Keys must be double-quoted strings, even simple words.',
          'Wrong. That comma before the closing brace is a trailing comma, which JSON forbids.',
        ],
        reviewLessonId: 'm8-l2',
      },
      {
        id: 'm8-l2-q2',
        prompt: 'Which list names exactly the six JSON value types?',
        options: [
          'String, number, boolean, null, object, array.',
          'String, number, date, function, object, array.',
          'Text, integer, decimal, true, false, list.',
          'String, number, boolean, undefined, object, comment.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. These six are the entire JSON vocabulary; everything else must be expressed with them.',
          'Wrong. JSON has no date or function types; dates travel as strings and functions cannot appear at all.',
          'Wrong. These are near-misses: the real types are string, number (no separate integer type), boolean, null, object, and array.',
          'Wrong. Undefined and comments are JavaScript ideas that JSON deliberately excludes.',
        ],
        reviewLessonId: 'm8-l2',
      },
      {
        id: 'm8-l2-q3',
        prompt: 'A tool reports "parse error at line 12, position 4" while loading a .json file. What does that tell you?',
        options: [
          'The file is empty.',
          'The twelfth record is wrong because the data is false.',
          'The text breaks JSON syntax rules, and the message points to where the parser gave up.',
          'The computer does not have a JSON program installed.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. An empty file fails differently; a parse error with a line and position means text was found and rejected.',
          'Wrong. Parsers check syntax, not truth; a false statement in valid JSON parses fine.',
          'Correct. Parsing checks the text against the JSON grammar; the line and position tell you where to start looking.',
          'Wrong. JSON is plain text; any text editor reads it, and parsing is done by whatever tool loaded the file.',
        ],
        reviewLessonId: 'm8-l2',
      },
    ],
    keyTerms: [
      {
        term: 'JSON (JavaScript Object Notation)',
        definition: 'A lightweight, text-based, language-independent data interchange format specified by RFC 8259.',
      },
      {
        term: 'Key-value pair',
        definition: 'A named entry in an object: a double-quoted string key, a colon, and a value.',
      },
      {
        term: 'Object (JSON)',
        definition: 'A collection of key-value pairs inside curly braces.',
      },
      {
        term: 'Array (JSON)',
        definition: 'An ordered list of values inside square brackets.',
      },
      {
        term: 'Null',
        definition: 'The JSON value meaning an empty or absent value, written as the word null.',
      },
      {
        term: 'Parsing',
        definition: 'Reading JSON text and converting it into values a program can use; a parse error means the text broke JSON rules.',
      },
      {
        term: 'Trailing comma',
        definition: 'A comma after the last item before a closing bracket; forbidden in JSON.',
      },
    ],
    recallCards: [
      {
        id: 'M8L2-RC1',
        front: 'What are the six JSON value types?',
        back: 'String, number, boolean, null, object, array.',
      },
      {
        id: 'M8L2-RC2',
        front: 'Name the four strictness rules that most often break hand-edited JSON.',
        back: 'Double quotes only; no trailing commas; no comments; keys must be double-quoted strings.',
      },
      {
        id: 'M8L2-RC3',
        front: 'What is the difference between a JSON object and a JSON array?',
        back: 'An object holds key-value pairs in curly braces; an array holds an ordered list of values in square brackets.',
      },
      {
        id: 'M8L2-RC4',
        front: 'What do parsing and serialization mean?',
        back: 'Parsing turns JSON text into program values; serialization (stringify) turns program values into JSON text.',
      },
      {
        id: 'M8L2-RC5',
        front: 'Which document specifies JSON, and what is its media type?',
        back: 'RFC 8259 (December 2017); application/json.',
      },
    ],
    sources: [
      {
        title:
          'RFC 8259, "The JavaScript Object Notation (JSON) Data Interchange Format" (IETF, December 2017) — supports JSON as lightweight, text-based, language-independent, derived from ECMAScript, and the six value types',
        url: 'https://www.rfc-editor.org/rfc/rfc8259',
      },
      {
        title:
          'MDN Web Docs, "Working with JSON" — supports the double-quote rule, no trailing commas, no comments, .json extension, application/json media type, and parse/stringify vocabulary',
        url: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON',
      },
      {
        title:
          'IANA Media Types registry — lists application/json with RFC 8259 as its reference',
        url: 'https://www.iana.org/assignments/media-types/media-types.xhtml',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the JSON grammar has been stable since RFC 8259 (2017). Tool-specific error message wording (line and position formats) varies; read the message, not memorized phrasing.',
    ],
    verifyItems: [
      'Confirm RFC 8259 is still the current JSON specification at rfc-editor.org (it obsoletes RFC 7159; watch for any newer obsoleting document). (Low risk.)',
      'Confirm the MDN Working with JSON page still lists the syntax restrictions used here. (MDN pages are reorganized occasionally.)',
    ],
  },
  {
    id: 'm8-l3',
    number: 3,
    title: 'JSONL, Text, Media, and Metadata',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This helps an evaluator tell dataset formats apart and find the descriptive information (metadata) that explains what a file is and where it came from.',
    goal: 'By the end of this lesson you can state the three rules of JSON Lines, explain why datasets use it, and describe what metadata is and where to find it.',
    why: 'Real evaluation datasets are rarely one small table. They arrive as JSONL files with thousands of records, folders of images with separate label files, or plain text with a metadata sheet. Knowing the difference — and knowing to look for metadata first — prevents hours of confusion about what you were actually handed.',
    explanation: [
      'JSON Lines (also called JSONL or newline-delimited JSON) is a text format for storing structured data one record at a time. Its three rules are strict and simple: the file must be UTF-8 encoded; each line must be a valid JSON value (usually an object); and a line feed separates records. A line feed after the final record is recommended, not required. A blank line is not valid, because a blank line is not a JSON value. JSON Lines files usually use the extension .jsonl.',
      'Why evaluation work loves JSONL: each record stands alone on its own line, so tools can stream a huge file record by record without loading everything into memory, and when a file breaks, the failing line number points straight at the bad record. Compare with one big JSON document, where a single bad character can make the entire file unparseable. JSON Lines is also the standard shape for logs: every event is one line.',
      'Not everything is text. Plain text formats (CSV, JSON, JSONL, .txt) can be opened and read in any text editor. Media files — images, audio, video — are binary formats: opening them in a text editor shows meaningless symbols. In an evaluation dataset, media items are usually referenced by records: a JSONL line might name an image file and carry the labels and judgments about it.',
      'Metadata is data about data: the facts that describe a file or record rather than being the content itself. Examples: file name, file size, media type, creation date, source, language, and who produced it. Your laptop shows basic file metadata in File Explorer (right-click a file, choose Properties). Datasets should come with metadata too — often a README or a metadata file — telling you what the fields mean, how many records to expect, and how the data was collected. Read that first; it is the map for everything in Lesson 4.',
      'Media types tie this together: registered labels such as text/csv, application/json, and image/png tell software what kind of content it is holding. When a tool or a server labels content with the wrong media type, other tools may try to read it as the wrong format — another classic import failure.',
    ],
    analogy:
      'Think of a library. A JSON file is one bound book with a strict table of contents: if one page is misprinted, the binder may reject the whole volume. A JSONL file is a card catalog drawer: each card (line) is complete on its own, so you can pull one card, find one misprint, and fix just that card. Media files are the framed paintings in the reading room — you cannot "read" them as text, so each painting gets a card describing it. Metadata is the writing on the card: title, artist, year, shelf number. And the media type is the sticker on the drawer saying what kind of material is inside, so nobody opens a drawer of photographs expecting sheet music.',
    workedExample: {
      title: 'Step by step — identifying a simulated dataset bundle',
      steps: [
        'Situation: You receive a folder (simulated, invented for practice) containing: items.jsonl (1.2 MB), images subfolder with 40 PNG files, and README.txt.',
        'Read the metadata first: README.txt says the dataset contains 1,000 evaluation items, each with a prompt, an image file name, and an expected label.',
        'Identify the record format: items.jsonl is JSON Lines — one JSON object per line. You know its three rules: UTF-8, valid JSON per line, line-feed-separated records.',
        'Identify the media: the PNG files are binary image data; they are referenced by name inside the JSONL records, not embedded as text.',
        'Sanity check: open items.jsonl in a text editor. The first line is one complete JSON object: {"id": "item-0001", "image": "img_0001.png", "label": "diagram"} (simulated example). That matches the README\'s description.',
        'Conclusion you can report: the bundle is a JSONL record file plus referenced PNG media, documented by a README; structure matches its own metadata. Any later import check (Lesson 4) now has a written expectation to test against.',
      ],
    },
    tryIt: {
      label: 'On your Windows laptop',
      title: 'Guided laptop action, about 3 minutes — read real file metadata',
      steps: [
        'Open File Explorer and go to your Documents folder (any folder with a few files works).',
        'Switch the view to Details (View menu → Details) so you can see the columns: Name, Date modified, Type, Size. These columns are file metadata.',
        'Right-click any file and choose Properties. Note the additional metadata: full path, size on disk, created and modified dates.',
        'Find the Type column values: a .txt file shows as a text document, an image shows its image type. Recall that behind the scenes these correspond to registered media types such as text/plain or image/png.',
        'There is nothing to change and nothing to submit. Recognizing metadata when you see it is the skill.',
      ],
    },
    mistakes: [
      'Treating a .jsonl file as one JSON document. It is many JSON values, one per line; a whole-file JSON parse is the wrong tool.',
      'Leaving blank lines in a JSONL file. A blank line is not a valid JSON value, so strict readers reject the file at that line.',
      'Trying to read media files in a text editor. Binary files (images, audio) are not text; the garbled display is normal, not corruption.',
      'Skipping the README or metadata sheet. Without the documented expectations (fields, counts, meanings), you cannot tell a broken file from a surprising one.',
      'Trusting a file extension blindly. Extensions and even media-type labels can be wrong; open a sample and confirm the actual structure.',
    ],
    quickCheck: [
      {
        id: 'm8-l3-q1',
        prompt: 'Which statement lists the three requirements of the JSON Lines format?',
        options: [
          'UTF-8 encoding; each line is a valid JSON value; a line feed separates records.',
          'Any encoding; one big JSON object; a comma between lines.',
          'UTF-16 encoding; each line is free text; a blank line between records.',
          'Binary encoding; each line is a number; the file ends with a checksum.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. These are the three requirements stated by the JSON Lines specification site.',
          'Wrong. That describes neither JSONL nor JSON: JSONL requires UTF-8 and one JSON value per line, and there are no commas between lines.',
          'Wrong. JSONL requires UTF-8 specifically, and every line must be valid JSON, not free text; blank lines are invalid.',
          'Wrong. JSONL is a text format, not binary; there is no checksum requirement.',
        ],
        reviewLessonId: 'm8-l3',
      },
      {
        id: 'm8-l3-q2',
        prompt: 'Why do evaluation teams often choose JSONL over one large JSON document for big datasets?',
        options: [
          'JSONL files are always smaller on disk.',
          'Each record stands alone on its own line, so tools can process records one at a time and a bad record can be found by line number.',
          'JSONL allows comments and trailing commas.',
          'JSONL files cannot contain errors.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Size is roughly the same; the advantage is processability and fault isolation, not compression.',
          'Correct. Record-at-a-time streaming and line-number pinpointing are the documented strengths of the format.',
          'Wrong. Each line is still strict JSON: no comments, no trailing commas.',
          'Wrong. JSONL files fail too — but one bad line is located and fixable without rejecting the whole file.',
        ],
        reviewLessonId: 'm8-l3',
      },
      {
        id: 'm8-l3-q3',
        prompt: 'A dataset folder contains audio files plus a CSV that lists each file\'s name, language, and quality score. What is the CSV\'s role?',
        options: [
          'It is corrupted audio that should be re-downloaded.',
          'It is metadata: records that describe the media files rather than containing the media itself.',
          'It is a backup copy of the audio.',
          'It is an error; datasets never mix formats.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A readable table of file names and scores is exactly what it appears to be; corruption shows as unreadable content, not clean tables.',
          'Correct. Binary media is referenced by records; the CSV carries the data about the data — the classic dataset pattern.',
          'Wrong. A text table cannot stand in for binary audio; backup copies would be the same media format.',
          'Wrong. Mixed bundles (records plus referenced media plus a README) are a common and sensible dataset shape.',
        ],
        reviewLessonId: 'm8-l3',
      },
    ],
    keyTerms: [
      {
        term: 'JSON Lines (JSONL)',
        definition: 'A text format with one valid JSON value per line, UTF-8 encoded, line-feed-separated records; usually .jsonl.',
      },
      {
        term: 'Newline-delimited',
        definition: 'Separated by line breaks, so each line is a complete unit.',
      },
      {
        term: 'Plain text format',
        definition: 'A file format readable in any text editor, such as CSV, JSON, JSONL, or TXT.',
      },
      {
        term: 'Binary format',
        definition: 'A non-text format such as an image or audio file; meaningless when opened as text.',
      },
      {
        term: 'Metadata',
        definition: 'Data about data: describing facts such as name, size, media type, source, and field meanings.',
      },
      {
        term: 'README',
        definition: 'A documentation file accompanying a dataset or tool that states what the contents are and how to read them.',
      },
    ],
    recallCards: [
      {
        id: 'M8L3-RC1',
        front: 'What are the three rules of JSON Lines?',
        back: 'UTF-8 encoding; each line is a valid JSON value; a line feed separates records (blank lines are invalid, and a final line feed is recommended rather than required).',
      },
      {
        id: 'M8L3-RC2',
        front: 'Why is JSONL preferred for large record-by-record datasets?',
        back: 'Records stand alone per line: streamable one at a time, and a bad record is pinpointed by line number.',
      },
      {
        id: 'M8L3-RC3',
        front: 'How do text formats and binary (media) formats differ?',
        back: 'Text formats (CSV/JSON/JSONL/TXT) are readable in a text editor; binary media (images, audio) are not and are referenced by records instead.',
      },
      {
        id: 'M8L3-RC4',
        front: 'What is metadata? Give three examples.',
        back: 'Data about data — for example file name, size, media type, source, creation date, or field meanings.',
      },
      {
        id: 'M8L3-RC5',
        front: 'What should you read first when you receive a new dataset, and why?',
        back: 'The README/metadata: it documents the fields, record counts, and collection method — the expectations every later check tests against.',
      },
    ],
    sources: [
      {
        title:
          'JSON Lines specification site (jsonlines.org) — supports the three requirements (UTF-8, valid JSON value per line, line-feed separator), the blank-line rule, the .jsonl extension, and the record-at-a-time purpose',
        url: 'https://jsonlines.org/',
      },
      {
        title:
          'MDN Web Docs, "Media types (MIME types)" — supports media types as content labels (text/csv, application/json, image/png) and the text-vs-binary distinction',
        url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types',
      },
      {
        title:
          'IANA Media Types registry — supports the registered media types named in this lesson',
        url: 'https://www.iana.org/assignments/media-types/media-types.xhtml',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the JSON Lines rules and the media type registry structure are stable. Note that application/jsonl is not yet a formally registered media type — the format\'s own site says so; verify the registry before claiming otherwise.',
      'Freshness note: File Explorer view and Properties wording can change between Windows versions; verify on your device.',
    ],
    verifyItems: [
      'Confirm jsonlines.org still states the three requirements and the unstandardized media type note. (Community-maintained page.)',
      'Confirm the File Explorer Details view and Properties steps on current Windows. (UI path can change.)',
    ],
  },
  {
    id: 'm8-l4',
    number: 4,
    title: 'Validate Data, Encoding, Missing Fields, and Privacy',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This gives an evaluator the checklist that decides whether a dataset can be trusted before anyone spends hours evaluating against it.',
    goal: 'By the end of this lesson you can run a four-part data validation check (structure, encoding, required fields, privacy) and explain each failure mode in plain language.',
    why: 'A surprising share of evaluation work fails before it starts: the dataset itself is broken, mis-encoded, incomplete, or contains personal data that should not be there. Evaluators are often the last person to see the raw data before it is used, so the validation habit sits squarely in the evaluator role.',
    explanation: [
      'Validation means checking data against expectations before you rely on it. Part one is structure: is the file well-formed in its own format? A CSV should have a consistent field count per line; JSON must parse; JSONL must have one valid JSON value on every line. A parser or validator gives you a yes-or-no answer and usually a line number.',
      'Part two is encoding. Computers store text as bytes, and a character encoding is the agreed map between bytes and characters. UTF-8 is the modern standard (documented in RFC 3629): it covers essentially every writing system, and JSON text exchanged between systems must use UTF-8 (and must not start with a byte order mark, a hidden marker some editors add). When a file saved in one encoding is read as another, characters turn into garbage symbols — this failure is called mojibake, and the fix is to re-read or re-save the file with the correct encoding, not to edit the symbols by hand.',
      'Part three is required fields and values. Compare the data against the metadata: does every record have the fields the README promises? Are the types right (a score is a number, not the word "five")? Know the difference between three very different states: a missing key (the field is absent), a null value (the field is present and explicitly empty), and an empty string (the field is present with empty text). Tools treat these differently, so record which one you found instead of guessing.',
      'Part four is privacy. Datasets can contain personal data — names, email addresses, phone numbers, IDs — or even secrets someone pasted into a prompt. Before you use, share, or upload a dataset, check whether it contains personal data and whether your task and your organization\'s rules allow that use. The safe habits are: collect and keep the minimum, never place real personal data or credentials in practice files, report personal data you were not expecting to find, and when sharing an example to get help, share a tiny made-up sample that shows the same structure instead of the real file. This course uses only simulated data for exactly that reason.',
      'The four-part validation checklist, in order: structure (does it parse?), encoding (is it UTF-8, and do characters look right?), fields (do records match the documented expectations?), privacy (is there personal data or secrets that should not be here?). Run all four before you trust a file.',
    ],
    analogy:
      'Receiving a dataset is like receiving a shipment of donated library books. Structure: are they actually books, or a box of loose pages? Encoding: are they in a language you can shelve, or did someone pack the French titles under English labels so every spine reads wrong? Required fields: does every book have the catalog card the donation form promised? Privacy: did someone leave a wallet with an ID card inside a book? You would not shelve the shipment until all four questions have answers — and you would photograph a made-up example of the problem, not the real wallet, when asking the donor what happened.',
    workedExample: {
      title: 'Step by step — validating a simulated dataset',
      steps: [
        'Situation (simulated, invented for practice): You receive eval-batch-7.jsonl. Its README says: UTF-8 JSON Lines, 500 records, each with keys id, prompt, response, label.',
        'Structure check: a validator reports "line 218: invalid JSON value." You open line 218 and find an object missing its closing brace. Finding: one malformed line, located exactly.',
        'Encoding check: several records show garbled sequences like â€™ where an apostrophe should be. That pattern is classic mojibake: UTF-8 text was mislabeled or misread as a different encoding somewhere upstream. Finding: encoding mismatch, not hand-editable.',
        'Fields check: you count keys on a sample of records. Three records have no label key at all (missing, not null). The README requires label on every record. Finding: missing required fields on three records.',
        'Privacy check: scanning the prompt column, you find one record containing what looks like a real person\'s full name and phone number. Finding: unexpected personal data — stop and report rather than distribute.',
        'Report: "Validation of eval-batch-7 (simulated): one malformed line (218), encoding mojibake in multiple records, three records missing the required label field, one record containing apparent personal data. Recommendation: return to the data owner with this list; do not evaluate against the file as delivered."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — run the four-part check',
      steps: [
        'This is a labeled in-app simulation. The record below is invented practice data, not a real person or file.',
        'Simulated README expectation: UTF-8 JSONL, each record has keys id, prompt, label.',
        'Simulated record A: {"id": "x1", "prompt": "Say hi", "label": "greeting"}',
        'Simulated record B: {"id": "x2", "prompt": "cafÃ© menu", "label": null}',
        'Simulated record C: {"id": "x3", "prompt": "Call Sam at 555-0132"}',
        'Run the checklist on paper. Record A: passes structure, fields. Record B: mojibake in the prompt (encoding finding) and label present but null (allowed only if the README permits null — it does not say, so record it as a question). Record C: missing the label key entirely (missing field) and contains a phone-number-shaped value (privacy flag — in this simulation it is the fictional 555 range, which exists so practice files never contain a real number).',
        'There is nothing to submit. Applying the four checks in order and naming each finding is the skill.',
      ],
    },
    mistakes: [
      'Fixing mojibake by hand-editing the garbled characters. The bytes are being decoded wrongly; fix the encoding, not the symbols.',
      'Treating null, empty string, and missing key as the same thing. Tools distinguish them; your report should too.',
      'Validating against assumptions instead of the documented metadata. If the README says 500 records, count them.',
      'Sharing the real file (or a screenshot of it) when asking for help. Share a tiny made-up sample with the same structure instead.',
      'Assuming a file is safe because it came from a colleague. Check for unexpected personal data and secrets every time; nobody plans to paste them in.',
      'Accepting a byte order mark in JSON or JSONL. Both specifications forbid it; some editors add one silently on save.',
    ],
    quickCheck: [
      {
        id: 'm8-l4-q1',
        prompt: 'A dataset shows café as "cafÃ©" in every record. What happened, and what is the fix?',
        options: [
          'The file is infected; delete it.',
          'Someone typed the letters wrong; retype them by hand.',
          'The text was written or read with the wrong character encoding; re-read or re-save it as UTF-8 instead of editing symbols by hand.',
          'JSON does not support accented characters, so remove them.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. A repeated, systematic character pattern is an encoding signature, not an infection; deleting destroys the evidence.',
          'Wrong. Hand-editing each garbled symbol fixes nothing structurally and the next record batch will show the same problem.',
          'Correct. That pattern is classic mojibake; UTF-8 is the standard encoding and the correct fix target.',
          'Wrong. JSON text is Unicode and UTF-8 covers essentially all writing systems, accented characters included.',
        ],
        reviewLessonId: 'm8-l4',
      },
      {
        id: 'm8-l4-q2',
        prompt: 'A record reads {"id": "a9", "label": null} while its neighbors have no label key at all. Why does the distinction matter?',
        options: [
          'It does not matter; both mean the record is broken.',
          'Null means the field is present but explicitly empty; a missing key means the field is absent — tools treat these differently, so report which one you found.',
          'Null means the number zero; missing means an empty string.',
          'Null is valid JSON but a missing key is a syntax error.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Both may be perfectly valid JSON; whether they are a problem depends on the documented expectations.',
          'Correct. Present-but-empty and absent are different states with different downstream behavior.',
          'Wrong. Null is its own value meaning empty or absent; it is not zero, and an empty string is yet another state.',
          'Wrong. Missing keys are not a syntax error at all; JSON objects may contain any set of keys.',
        ],
        reviewLessonId: 'm8-l4',
      },
      {
        id: 'm8-l4-q3',
        prompt: 'While validating a dataset, you find a record containing what looks like a real person\'s name and email address. What should you do?',
        options: [
          'Delete just that record silently and continue working.',
          'Copy the record into the team chat so everyone can confirm it.',
          'Stop, do not distribute the file, report the unexpected personal data to the data owner, and share only a made-up structural sample when asking for help.',
          'Ignore it; evaluation datasets never contain personal data.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Silent deletion hides the problem from the data owner and leaves every other copy of the file exposed.',
          'Wrong. Copying the record spreads the personal data further — the opposite of minimizing exposure.',
          'Correct. Contain, report, and use simulated samples for discussion: the minimum-exposure habit.',
          'Wrong. Real personal data slips into datasets exactly because people assume it never happens; checking is part of validation.',
        ],
        reviewLessonId: 'm8-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Validation',
        definition: 'Checking data against documented expectations (structure, encoding, fields, privacy) before relying on it.',
      },
      {
        term: 'Character encoding',
        definition: 'The agreed map between stored bytes and readable characters; UTF-8 is the modern standard (RFC 3629).',
      },
      {
        term: 'UTF-8',
        definition: 'The standard Unicode encoding; required for exchanged JSON text and for JSON Lines files.',
      },
      {
        term: 'Mojibake',
        definition: 'Garbled characters produced when text is written or read with the wrong encoding.',
      },
      {
        term: 'Byte order mark (BOM)',
        definition: 'A hidden marker some editors add at the start of a text file; forbidden at the start of JSON and JSON Lines text.',
      },
      {
        term: 'Missing vs null vs empty',
        definition: 'Three distinct states: field absent, field present and explicitly null, field present with empty text.',
      },
      {
        term: 'Personal data',
        definition: 'Information that identifies a person (names, emails, phone numbers, IDs); minimize it, never place it in practice files, and report unexpected findings.',
      },
    ],
    recallCards: [
      {
        id: 'M8L4-RC1',
        front: 'What are the four parts of the data validation checklist, in order?',
        back: 'Structure (does it parse?), encoding (UTF-8, no mojibake?), fields (match the documented expectations?), privacy (any personal data or secrets?).',
      },
      {
        id: 'M8L4-RC2',
        front: 'What is mojibake and how do you fix it?',
        back: 'Garbled characters from reading text with the wrong encoding; fix by re-reading or re-saving with the correct encoding (UTF-8), not by hand-editing symbols.',
      },
      {
        id: 'M8L4-RC3',
        front: 'Which encoding does JSON require for exchanged text, and what marker is forbidden?',
        back: 'UTF-8; a leading byte order mark (BOM) is forbidden (also forbidden in JSON Lines).',
      },
      {
        id: 'M8L4-RC4',
        front: 'Distinguish missing key, null, and empty string.',
        back: 'Missing: field absent. Null: field present, explicitly empty. Empty string: field present with empty text. Tools treat all three differently.',
      },
      {
        id: 'M8L4-RC5',
        front: 'What do you do when you find unexpected personal data in a dataset?',
        back: 'Stop, do not distribute, report it to the data owner, and use a made-up structural sample when asking for help.',
      },
    ],
    sources: [
      {
        title:
          'RFC 8259 (IETF, December 2017), Section 8.1 — supports that JSON text exchanged between systems MUST be encoded using UTF-8 and that implementations MUST NOT add a byte order mark',
        url: 'https://www.rfc-editor.org/rfc/rfc8259',
      },
      {
        title:
          'RFC 3629, "UTF-8, a transformation format of ISO 10646" (IETF, November 2003; Internet Standard STD 63) — supports UTF-8 as the standard character encoding',
        url: 'https://www.rfc-editor.org/rfc/rfc3629',
      },
      {
        title:
          'JSON Lines specification site — supports the UTF-8 requirement and the prohibition of a byte order mark in JSON Lines files',
        url: 'https://jsonlines.org/',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: UTF-8, the JSON encoding rule, and the JSONL rules are stable standards. What changes is how specific editors and tools label, detect, or convert encodings; verify in the tool you use.',
      'Freshness note: privacy obligations depend on your organization\'s policies and applicable law, which vary and change; this lesson teaches the minimum-exposure habit, not legal rules — follow your workplace policy and ask when unsure.',
    ],
    verifyItems: [
      'Confirm RFC 8259 Section 8.1 still requires UTF-8 for exchanged JSON and forbids a leading BOM. (Stable standard, low risk.)',
      'Confirm jsonlines.org still requires UTF-8 and forbids a BOM. (Community page, low risk.)',
      'Confirm the simulated Try it records contain only fictional values (the 555-0132 number is from the reserved fictional range).',
    ],
  },
  {
    id: 'm8-l5',
    number: 5,
    title: 'Case Study: An Evaluation Import Fails',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the exact diagnostic routine an evaluator uses when a dataset import fails: evidence first, one cause at a time, then a reportable finding.',
    goal: 'By the end of this lesson you can follow a five-step import-failure diagnostic routine — read the error, confirm the format, inspect the failing record, run the four-part validation, report — and write a short evidence-based import report.',
    why: 'Import failures are among the most common interruptions in evaluation work, and beginners often respond by randomly re-exporting files or editing data by hand. A calm routine that reads the actual error and checks one thing at a time fixes the real cause and produces a report the data owner can act on.',
    explanation: [
      'Note: All names, files, logs, and dataset contents in this lesson are a clearly labeled simulation created for practice. They are not real products, datasets, or people.',
      'An import failure is a moment when a tool refuses (or mangles) a dataset file. The failure almost always belongs to one of four families you already know: format mismatch (the tool expected one format and got another), syntax (the file breaks its own format\'s rules at a specific place), encoding (the bytes are valid but read as the wrong characters), or expectations (missing required fields, wrong counts, unexpected personal data).',
      'The diagnostic routine (memorize this order):',
      'Step one — read the exact error message, including any line number or position it reports. "Parse error on line 4" is a location, not a vague complaint.',
      'Step two — confirm the format expectations: what does the tool expect (extension, media type, structure), and what does the file actually contain? Open a small sample in a plain text editor and look.',
      'Step three — inspect the failing record itself. Go to the reported line. Compare it, character by character if needed, against its neighbors and against the format\'s rules.',
      'Step four — run the four-part validation from Lesson 4 on the whole file: structure, encoding, fields, privacy. One import often hides more than one defect.',
      'Step five — report the finding with evidence and a fix direction, addressed to whoever owns the data. Include the exact error text, the failing location, what rule was broken, and what you did not change. Never edit the only copy of delivered data; work on a copy or hand the findings back.',
      'Two habits that separate evaluators from guessers: fix nothing until the evidence names the cause, and when asking for help, share a tiny made-up sample that reproduces the same error instead of pasting real data into a chat or ticket.',
    ],
    analogy:
      'A failed import is like a vending machine rejecting a coin. The amateur shakes the machine, tries random buttons, and blames the drink. The technician reads the display (the error), checks what coins the machine accepts (format expectations), looks closely at the rejected coin (the failing record), then checks the rest of the coin roll for more bad coins (full validation), and finally writes a note to the machine\'s owner: "Coin 4 is a washer, not a coin; the roll came from supplier B." Nobody fixed anything by shaking.',
    workedExample: {
      title: 'Simulated case — the blocked import',
      steps: [
        'Ticket (simulated): "Tool: EvalLoader (invented). File: batch12.jsonl. Error on screen: Import failed: invalid JSON value on line 4. Colleague says: just convert it to CSV and re-import."',
        'Step one, read the error: the message names the format check (JSON validity) and a location (line 4). Nothing here suggests the CSV conversion would help; the file is being read as JSONL, which is what its extension claims.',
        'Step two, confirm expectations: the tool\'s docs (simulated) say it accepts JSONL: UTF-8, one JSON object per line. The file extension, content sample, and tool expectation agree — format mismatch is ruled out.',
        'Step three, inspect line 4 (simulated): {"id": "b4", "prompt": "Translate hello", "label": "translation",} — a trailing comma before the closing brace. JSON forbids it (Lesson 2). Lines 1–3 and 5 parse cleanly.',
        'Step four, full validation: structure — only line 4 malformed; encoding — file is UTF-8, no mojibake; fields — all 120 records carry the documented keys; privacy — no personal data found.',
        'Step five, report: "Import failure of batch12.jsonl (simulated): single cause, a trailing comma in the JSON object on line 4, violating JSON syntax. Evidence: tool error text naming line 4; inspection of line 4. Fix direction: remove that comma in a copy of the file (or ask the data owner to regenerate); no other defects found in the four-part validation. The CSV suggestion would not have addressed the cause."',
        'Notice the discipline: the colleague\'s guess (convert to CSV) was tested against the evidence and ruled out before any editing happened.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 5 minutes — run the routine yourself',
      steps: [
        'This is a labeled in-app simulation; every value below is invented.',
        'Simulated ticket: "Tool: ScoreSheet (invented) expects a CSV with header prompt,response,score. Import fails with: row 3 has 4 fields, expected 3."',
        'Simulated file content, row by row. Row 1: prompt,response,score. Row 2: "Q1","Fine",5. Row 3: "Q2","Great, thanks",4. Row 4: "Q3","OK",3.',
        'Step one: write down the exact error and its location.',
        'Step two: confirm what the tool expects versus what the file is (format and header).',
        'Step three: inspect row 3 against the common CSV rules. Find why it reads as four fields.',
        'Step four: check the remaining rows for the same defect.',
        'Step five: write a two-sentence report: the cause (unquoted comma inside a field on row 3), the evidence (the tool error plus the row text), and the fix direction (wrap the field in double quotes in a copy, or ask the owner to re-export).',
        'Compare your report with the rule from Lesson 1: fields containing commas must be wrapped in double quotes.',
      ],
    },
    mistakes: [
      'Re-exporting or converting formats before reading the error. Conversion changes the file without touching the cause; the error text usually names the real location.',
      'Editing the only copy of delivered data. Work on a copy or return findings to the data owner, so the original evidence survives.',
      'Stopping after the first defect. A file can hide several problems; run the full four-part validation before reporting.',
      'Pasting real dataset contents into a chat or ticket when asking for help. Share a tiny made-up sample that reproduces the same error.',
      'Reporting "the file is broken" without a location, rule, or evidence. A usable report names the exact failure and how you know.',
    ],
    quickCheck: [
      {
        id: 'm8-l5-q1',
        prompt: 'An import fails with "invalid JSON value on line 4." A colleague suggests converting the file to CSV. What is the best first step?',
        options: [
          'Convert to CSV immediately, as suggested.',
          'Delete line 4 and retry the import.',
          'Read the error as a location, confirm the tool expects JSONL, then inspect line 4 against the JSON rules.',
          'Ask for a completely new dataset, since this one is unusable.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Conversion changes the file without addressing the cause; the error names a JSON syntax problem at a specific line. Review Lesson 5 — Case Study: An Evaluation Import Fails on reading the error first.',
          'Wrong. Deleting data before identifying the defect destroys evidence and may remove a valid record. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
          'Correct. Steps one to three of the routine: the error is a location, expectations match the file, and line 4 is inspected against the rules.',
          'Wrong. A single malformed line is a repairable finding, not a reason to discard a dataset. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        ],
        reviewLessonId: 'm8-l5',
        reviewLessonIdsByOption: [['m8-l5'], ['m8-l5'], [], ['m8-l5']],
      },
      {
        id: 'm8-l5-q2',
        prompt: 'During step four of the routine, which checks belong to the full validation pass?',
        options: [
          'Structure, encoding, required fields, and privacy.',
          'File size, folder name, and laptop battery level.',
          'Only whether the file opens in a spreadsheet.',
          'Whether the file name sounds professional.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. These are the four validation parts applied to the whole file before reporting.',
          'Wrong. None of these test the data itself; validation checks content against expectations. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
          'Wrong. Opening is a start, not a validation; a file can open and still be mis-encoded or missing required fields. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
          'Wrong. File names are metadata, not evidence about content correctness. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        ],
        reviewLessonId: 'm8-l5',
        reviewLessonIdsByOption: [[], ['m8-l4'], ['m8-l4'], ['m8-l4']],
      },
      {
        id: 'm8-l5-q3',
        prompt: 'Which of these is a properly written import-failure report sentence?',
        options: [
          '"The file is broken, please resend."',
          '"I converted it to CSV and it mostly worked."',
          '"Your tool is bad at imports."',
          '"Import of batch12.jsonl failed due to a trailing comma in the JSON object on line 4; evidence: tool error naming line 4 plus direct inspection; fix: remove the comma in a copy or regenerate; no other defects found in the four-part validation."',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. No location, no rule, no evidence — the data owner cannot act on this. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
          'Wrong. "Mostly worked" after an unneeded conversion is not a diagnosis and may have silently altered the data. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
          'Wrong. The tool correctly rejected invalid input; blame without evidence is not a report. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
          'Correct. Cause + location + evidence + fix direction + scope of remaining risk: the complete report shape.',
        ],
        reviewLessonId: 'm8-l5',
        reviewLessonIdsByOption: [['m8-l5'], ['m8-l5'], ['m8-l5'], []],
      },
    ],
    keyTerms: [
      {
        term: 'Import failure',
        definition: 'A tool refusing or mangling a dataset file; usually a format, syntax, encoding, or expectations problem.',
      },
      {
        term: 'Diagnostic routine',
        definition: 'A fixed order of checks — read error, confirm format, inspect the failing record, validate fully, report — that replaces guessing.',
      },
      {
        term: 'Format mismatch',
        definition: 'The tool expected one format or structure and the file contains another.',
      },
      {
        term: 'Failing record',
        definition: 'The specific line or item named by an error message, which you inspect directly.',
      },
      {
        term: 'Evidence-based report',
        definition: 'A short statement of cause, location, supporting evidence, fix direction, and scope of remaining risk.',
      },
      {
        term: 'Reproduction sample',
        definition: 'A tiny made-up example that triggers the same error, shared instead of real data when asking for help.',
      },
    ],
    recallCards: [
      {
        id: 'M8L5-RC1',
        front: 'What are the five steps of the import-failure diagnostic routine?',
        back: 'Read the exact error; confirm format expectations; inspect the failing record; run the four-part validation; report with evidence and fix direction.',
      },
      {
        id: 'M8L5-RC2',
        front: 'Why is "convert it to CSV" usually the wrong first response to a JSON parse error?',
        back: 'The error names a syntax problem at a location; conversion changes the file without addressing the cause.',
      },
      {
        id: 'M8L5-RC3',
        front: 'Why should you never edit the only copy of delivered data?',
        back: 'The original is your evidence and the data owner\'s source of truth; work on a copy or return findings.',
      },
      {
        id: 'M8L5-RC4',
        front: 'What belongs in an import-failure report?',
        back: 'Cause, location, evidence (error text and inspection), fix direction, and scope of remaining risk — never raw real data pasted into tickets.',
      },
    ],
    sources: [
      {
        title:
          'RFC 8259 (IETF) — supports the JSON syntax rules used to diagnose the failing line (strict grammar, no trailing commas)',
        url: 'https://www.rfc-editor.org/rfc/rfc8259',
      },
      {
        title:
          'JSON Lines specification site — supports the JSONL expectations the simulated tool checks (UTF-8, valid JSON value per line)',
        url: 'https://jsonlines.org/',
      },
      {
        title:
          'RFC 4180 (IETF) — supports the CSV quoting rule used in the Try it simulation',
        url: 'https://www.rfc-editor.org/rfc/rfc4180',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: the simulated tools (EvalLoader, ScoreSheet) and all file contents are invented and must stay labeled simulated. Real import tools change their error wording; the routine reads whatever the message actually says.',
    ],
    verifyItems: [
      'Confirm every name, tool, file, and value in this lesson remains clearly labeled simulated.',
      'Confirm the RFC 4180 and RFC 8259 rules cited in the worked example and Try it are unchanged. (Stable standards, low risk.)',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm8-capstone',
  title: 'Capstone: Fix the Simulated Evaluation Import',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty. A teammate hands you a dataset import that failed (full scenario below).',
    'Your assignment: complete the five tasks below to produce an import-failure report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — every tool, file, record, and value below is invented for this exercise and contains no real data',
    title: 'Tool "EvalBench" and file "evalrun-9.jsonl" (both simulated)',
    facts: [
      { label: 'Tool "EvalBench" (simulated) — expects', value: 'UTF-8 JSON Lines; each record must have keys id, prompt, response, label' },
      { label: 'File "evalrun-9.jsonl" (simulated) — README states', value: '300 records, UTF-8 encoding' },
      { label: 'Error on screen (simulated)', value: 'Import failed: invalid JSON value on line 77' },
      { label: 'Line 77 content (simulated)', value: "{'id': 'e77', 'prompt': 'Rate this', 'response': 'Fine', 'label': 'ok'}" },
      { label: 'Record 150 (simulated)', value: '{"id": "e150", "prompt": "Grade me", "response": "Done"} — the label key is absent' },
      { label: 'Several records (simulated)', value: 'show cafÃ© where the word café was intended' },
      { label: 'Record 201 (simulated)', value: 'contains what appears to be a real person\'s email address inside the prompt' },
      { label: 'Line count (simulated)', value: '300 lines, matching the README' },
    ],
  },
  questions: [
    {
      id: 'm8-capstone-t1',
      prompt: 'Task 1 (20%) — Format check. Is the failure a format mismatch between tool and file?',
      options: [
        'Yes — .jsonl is a media format, and EvalBench expects a data format.',
        'Yes — JSONL and JSON are different formats, so the tool is reading the wrong one.',
        'No — the extension, the tool\'s expectation, and the sampled content all agree on JSON Lines, and the error names a JSON syntax problem at a specific line, not a format rejection.',
        'Cannot tell without converting the file to CSV first.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. JSONL is a text data format, not media; the extension and expectation match. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Wrong. The tool expects JSONL and the file is JSONL; the error says a value on line 77 is invalid JSON, which is a syntax finding inside the expected format. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Correct. Format mismatch is ruled out by evidence; suspicion moves to the named line.',
        'Wrong. Converting formats before reading the error changes the file without addressing the cause. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
      ],
      reviewLessonId: 'm8-l3',
      reviewLessonIdsByOption: [['m8-l3'], ['m8-l3'], [], ['m8-l5']],
    },
    {
      id: 'm8-capstone-t2',
      prompt: 'Task 2 (20%) — Inspect line 77. Why is it invalid JSON?',
      options: [
        'It uses single quotes; JSON strings and keys require double quotes.',
        'It has a trailing comma after the last pair.',
        'It contains the word "ok", which JSON reserves.',
        'It is missing a byte order mark.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Every string and key on line 77 is single-quoted, which the JSON grammar rejects.',
        'Wrong. Line 77 has no trailing comma; its defect is the quoting. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. JSON reserves no words inside quoted strings; "ok" is fine as a value. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. A byte order mark is forbidden in JSON, never required. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
      ],
      reviewLessonId: 'm8-l2',
      reviewLessonIdsByOption: [[], ['m8-l2'], ['m8-l2'], ['m8-l4']],
    },
    {
      id: 'm8-capstone-t3',
      prompt: 'Task 3 (20%) — Encoding finding. Several records show cafÃ© instead of café. What is the correct assessment and fix direction?',
      options: [
        'The data owner typed the words wrong; correct each one by hand in the file.',
        'The file is infected with a virus; delete it and request a new one.',
        'Accented characters are not allowed in JSONL; replace them with plain letters.',
        'Classic mojibake: text was written or read with the wrong character encoding somewhere upstream; fix direction is to re-export or re-read as UTF-8, not to hand-edit symbols.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A systematic pattern across records is an encoding signature; hand-editing fixes nothing structurally. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. Garbled character patterns are an encoding problem, and deleting the file destroys evidence. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. JSON text is Unicode and JSONL requires UTF-8, which fully supports accented characters. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Correct. The pattern, the cause, and the no-hand-editing fix all match the encoding lesson.',
      ],
      reviewLessonId: 'm8-l4',
      reviewLessonIdsByOption: [['m8-l4'], ['m8-l4'], ['m8-l4'], []],
    },
    {
      id: 'm8-capstone-t4',
      prompt: 'Task 4 (20%) — Fields and privacy. Record 150 lacks the label key, and record 201 appears to contain a real email address. What is the correct handling?',
      options: [
        'Treat record 150\'s label as null and quietly delete record 201, then proceed.',
        'Paste both records into the team chat so colleagues can confirm them quickly.',
        'Record 150 is a syntax error, so the whole import is hopeless; request a new dataset.',
        'Report record 150 as a missing required key (not null, since the key is absent), and stop distribution of the file, reporting the unexpected personal data in record 201 to the data owner with a made-up structural sample.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. An absent key is missing, not null — and silently deleting a personal-data record hides the exposure from the data owner. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. Pasting real records spreads personal data further; share only a made-up sample with the same structure. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. A missing key is valid JSON, not a syntax error; it is an expectations finding. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays and Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Correct. Precise field-state language, containment of the personal data, and a simulated sample for discussion.',
      ],
      reviewLessonId: 'm8-l4',
      reviewLessonIdsByOption: [['m8-l4'], ['m8-l4'], ['m8-l2', 'm8-l4'], []],
    },
    {
      id: 'm8-capstone-t5',
      prompt: 'Task 5 (20%) — Write the report. Which sentence belongs in the final import-failure report?',
      options: [
        '"The file was broken in several ways, so I fixed everything and re-imported it."',
        '"EvalBench could not handle the file; recommend switching tools."',
        '"Import of evalrun-9.jsonl (300 records, matches README) failed on line 77: single-quoted strings violate JSON syntax. Additional findings: mojibake in several records (encoding fix direction: re-export as UTF-8), record 150 missing the required label key, record 201 containing apparent personal data (distribution stopped, reported to data owner). All fixes applied to a copy; original preserved."',
        '"The dataset is fine; the error message was a false alarm."',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Vague cause, silent edits to delivered data, and no evidence — the opposite of a usable report. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Wrong. The tool correctly rejected invalid input; nothing here supports blaming it. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Correct. Cause with location and rule, secondary findings from the full validation, privacy containment, and evidence preservation — the complete report shape.',
        'Wrong. The error was accurate: line 77 is genuinely invalid JSON. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
      ],
      reviewLessonId: 'm8-l5',
      reviewLessonIdsByOption: [['m8-l5'], ['m8-l5'], [], ['m8-l5']],
    },
  ],
}
export const exam: Assessment = {
  id: 'm8-exam',
  title: 'Data Formats Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm8-exam-e1',
      prompt: 'Which statement best describes structured data?',
      options: [
        'Data that has been encrypted for safety.',
        'Data organized into a predictable layout of records and fields so software can find each piece.',
        'Data written by professional researchers.',
        'Data stored in the cloud rather than on a laptop.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Encryption protects content; it says nothing about layout. Review Lesson 1 — Structured Data, Tables, and CSV.',
        'Correct. Predictable records and fields are the definition used throughout this module.',
        'Wrong. Authorship is irrelevant; a free-written expert paragraph is still unstructured. Review Lesson 1 — Structured Data, Tables, and CSV.',
        'Wrong. Storage location has nothing to do with structure. Review Lesson 1 — Structured Data, Tables, and CSV.',
      ],
      reviewLessonId: 'm8-l1',
      reviewLessonIdsByOption: [['m8-l1'], [], ['m8-l1'], ['m8-l1']],
    },
    {
      id: 'm8-exam-e2',
      prompt: 'A CSV record reads: "River, blue",5,x. Why are the quotes around the first field required?',
      options: [
        'They are decorative; CSV ignores quotes.',
        'They mark the field as the most important one.',
        'Quotes are required on every field in every CSV file.',
        'The field contains a comma, and without the quotes the record would split into four fields instead of three.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Quotes are functional: they keep special characters inside a field. Review Lesson 1 — Structured Data, Tables, and CSV.',
        'Wrong. Quoting carries no importance ranking; it is a delimiter-protection rule. Review Lesson 1 — Structured Data, Tables, and CSV.',
        'Wrong. Quoting is required only when a field contains a comma, a double quote, or a line break. Review Lesson 1 — Structured Data, Tables, and CSV.',
        'Correct. This is the core quoting rule of the common CSV format.',
      ],
      reviewLessonId: 'm8-l1',
      reviewLessonIdsByOption: [['m8-l1'], ['m8-l1'], ['m8-l1'], []],
    },
    {
      id: 'm8-exam-e3',
      prompt: 'Which of these is valid JSON?',
      options: [
        '{"tags": ["a", "b"], "count": 2}',
        '{"tags": ["a", "b"], "count": 2,}',
        '{tags: ["a", "b"], "count": 2}',
        '{\'tags\': ["a", "b"], "count": 2}',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Double-quoted keys and strings, no trailing comma, proper array.',
        'Wrong. The comma before the closing brace is a forbidden trailing comma. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. The key tags is unquoted; every JSON key must be a double-quoted string. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. Single quotes are not allowed anywhere in JSON. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
      ],
      reviewLessonId: 'm8-l2',
      reviewLessonIdsByOption: [[], ['m8-l2'], ['m8-l2'], ['m8-l2']],
    },
    {
      id: 'm8-exam-e4',
      prompt: 'A tool reports "parse error" on a .json file. What has actually happened?',
      options: [
        'The computer lacks permission to read files.',
        'The data inside the file has been judged incorrect by the tool.',
        'The file is too large to read.',
        'The text broke the JSON grammar, so the parser rejected the document.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Permissions errors are reported differently; parsing happens after the file is read. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. Parsers check syntax, not truth; false data in valid JSON parses without complaint. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Wrong. Size limits produce different errors; a parse error is about grammar, not volume. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays.',
        'Correct. A parse error means invalid syntax, usually reported with a line and position to inspect.',
      ],
      reviewLessonId: 'm8-l2',
      reviewLessonIdsByOption: [['m8-l2'], ['m8-l2'], ['m8-l2'], []],
    },
    {
      id: 'm8-exam-e5',
      prompt: 'Which file satisfies the JSON Lines requirements?',
      options: [
        'A UTF-16 file where each line is free-form text.',
        'A UTF-8 file where each line is a valid JSON value and a line feed separates records.',
        'A UTF-8 file containing one large JSON array split across many lines.',
        'A UTF-8 file of JSON objects separated by blank lines for readability.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. JSONL requires UTF-8 and valid JSON per line, not free text. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Correct. UTF-8, valid JSON value per line, line-feed separator: the three requirements.',
        'Wrong. That is a single pretty-printed JSON document, not JSON Lines; JSONL needs one complete value per line. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Wrong. A blank line is not a valid JSON value, so blank separator lines make the file invalid. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
      ],
      reviewLessonId: 'm8-l3',
      reviewLessonIdsByOption: [['m8-l3'], [], ['m8-l3'], ['m8-l3']],
    },
    {
      id: 'm8-exam-e6',
      prompt: 'A dataset has a folder of images plus a JSONL file whose records contain image file names, labels, and collection dates. What best describes the JSONL file\'s role?',
      options: [
        'It is a backup of the images in text form.',
        'It is an error, since datasets must contain only one file type.',
        'It holds records and metadata about the media; the binary images are referenced, not embedded as text.',
        'It is the images compressed into JSON.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Text records cannot stand in for binary image data. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Wrong. Record files plus referenced media are a common, sensible dataset bundle. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
        'Correct. Metadata describes the media; binary content is referenced by name.',
        'Wrong. JSON is a text format; it cannot contain compressed image data as readable text. Review Lesson 3 — JSONL, Text, Media, and Metadata.',
      ],
      reviewLessonId: 'm8-l3',
      reviewLessonIdsByOption: [['m8-l3'], ['m8-l3'], [], ['m8-l3']],
    },
    {
      id: 'm8-exam-e7',
      prompt: 'What is mojibake?',
      options: [
        'Garbled characters caused by reading or writing text with the wrong character encoding.',
        'A type of computer virus that targets CSV files.',
        'A compression method for large datasets.',
        'A JSON syntax error at the end of an array.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. The fix is re-reading or re-saving with the correct encoding (UTF-8), not hand-editing symbols.',
        'Wrong. Mojibake is a display pattern from encoding mismatch, not malware. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. Mojibake changes nothing about size; it is a character-decoding failure. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. Mojibake is about character bytes, not JSON grammar. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
      ],
      reviewLessonId: 'm8-l4',
      reviewLessonIdsByOption: [[], ['m8-l4'], ['m8-l4'], ['m8-l4']],
    },
    {
      id: 'm8-exam-e8',
      prompt: 'Two records: one has "label": null, the other has no label key at all. Which statement is correct?',
      options: [
        'They are identical; both are syntax errors.',
        'The first has the field present and explicitly empty; the second has the field missing — and the difference matters to tools and to your report.',
        'Null means zero; missing means empty text.',
        'The second record is not valid JSON.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Both are valid JSON; the states differ, and neither is a syntax error. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Correct. Present-but-null and absent are distinct states with different downstream behavior.',
        'Wrong. Null is its own value, not zero, and missing is not empty text. Review Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
        'Wrong. JSON objects may contain any set of keys; absence of a key is not a grammar violation. Review Lesson 2 — JSON: Keys, Values, Objects, and Arrays and Lesson 4 — Validate Data, Encoding, Missing Fields, and Privacy.',
      ],
      reviewLessonId: 'm8-l4',
      reviewLessonIdsByOption: [['m8-l4'], [], ['m8-l4'], ['m8-l2', 'm8-l4']],
    },
    {
      id: 'm8-exam-e9',
      prompt: 'An import fails with "row 3 has 4 fields, expected 3." What is the best first step?',
      options: [
        'Delete row 3 and retry.',
        'Re-export the file as JSONL.',
        'Read the error as a location, confirm the expected format, then inspect row 3 against the CSV rules.',
        'Restart the computer and try again.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. Deleting data before identifying the defect destroys evidence and may remove a valid record. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Wrong. Converting formats does not address a field-count error in the current format. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Correct. Steps one to three of the diagnostic routine; row 3 likely contains an unquoted comma.',
        'Wrong. A restart changes nothing about the file\'s contents. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
      ],
      reviewLessonId: 'm8-l5',
      reviewLessonIdsByOption: [['m8-l5'], ['m8-l5'], [], ['m8-l5']],
    },
    {
      id: 'm8-exam-e10',
      prompt: 'A proper import-failure report must contain:',
      options: [
        'Only the verdict, so it stays short.',
        'The cause with its location, the evidence, a fix direction, and the scope of remaining risk — with any example data shared as a made-up sample.',
        'The entire dataset pasted into the ticket for context.',
        'A screenshot of the error and nothing else.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A bare verdict gives the data owner nothing to act on. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Correct. Cause, location, evidence, fix direction, and scope — with real data kept out of tickets.',
        'Wrong. Pasting real data spreads it and buries the finding; share a tiny simulated reproduction instead. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
        'Wrong. A screenshot shows the symptom but not your inspection of the failing record or the validation results. Review Lesson 5 — Case Study: An Evaluation Import Fails.',
      ],
      reviewLessonId: 'm8-l5',
      reviewLessonIdsByOption: [['m8-l5'], [], ['m8-l5'], ['m8-l5']],
    },
  ],
}
