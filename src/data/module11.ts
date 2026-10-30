import type { Assessment, Lesson } from '@/types/learning'

// Module 11 — Cloud and AI Services Basics.
// Drafted against the shared full-course plan (.work/full-course-plan.md).
// Conceptual module: no accounts, no real credentials, no paid services, and
// no live requests. No prices or product recommendations appear. All services,
// configurations, and scenarios are invented and labeled simulated.

export const lessons: Lesson[] = [
  {
    id: 'm11-l1',
    number: 1,
    title: 'Cloud Computing and AI Services',
    stage: 'Introduction to Fundamentals',
    minutes: 12,
    relevance:
      'This helps an evaluator understand what it means when a task says "the model runs as a cloud service" and why that is different from running it on your own laptop.',
    goal: 'By the end of this lesson you can state the standard definition of cloud computing, name its essential characteristics and service models, and explain what an AI service is in these terms.',
    why: 'Almost every AI tool an evaluator meets is delivered as a cloud service. The standard vocabulary — from the US National Institute of Standards and Technology (NIST) — is what documentation, contracts, and incident reports use, so learning it once makes every provider\'s material easier to read.',
    explanation: [
      'NIST\'s publication SP 800-145 defines cloud computing as a model for enabling convenient, on-demand network access to a shared pool of configurable computing resources — networks, servers, storage, applications, and services — that can be rapidly set up and released with minimal management effort. In plain words: computing power and software you use over the internet, from shared infrastructure someone else operates, available when you ask for it.',
      'NIST lists five essential characteristics. On-demand self-service: you get resources when you need them without a phone call to the provider. Broad network access: services are reached over the network from ordinary devices. Resource pooling: many customers share the same underlying infrastructure. Rapid elasticity: capacity can grow or shrink quickly with demand. Measured service: usage is metered, which is why Lesson 4 of this module treats cost awareness as a skill.',
      'NIST also names three service models. Infrastructure as a Service (IaaS): you rent raw computing — virtual machines, storage, networks — and manage almost everything above the hardware yourself. Platform as a Service (PaaS): you deploy your own code onto a managed platform; the provider handles the operating system and runtime. Software as a Service (SaaS): you simply use a finished application over the internet. A useful mental check is "how much do I manage?": most with IaaS, least with SaaS.',
      'The four NIST deployment models describe who shares the infrastructure: public (open to general customers), private (one organization), community (a group with shared requirements), and hybrid (a combination). An AI service — for example, a hosted model that answers prompts through an API — is usually consumed like SaaS from the user\'s side: you send text in, you get a result out, and the provider runs all the hardware. Lesson 3 looks at the mechanics of that arrangement.',
      'A brief cloud-computing history. The idea is older than the name. Remote access to shared computing dates to the mainframe time-sharing systems of the 1960s and 1970s, and in 1966 the engineer Douglas Parkhill\'s book The Challenge of the Computer Utility predicted computing would become a public utility like electricity. For decades, limited network capacity made that impractical. In the late 1990s, companies called application service providers tried delivering applications over the internet and mostly failed — but their model returned about a decade later under the new name cloud computing, a term that came into popular use around 2008. Early pioneers included Salesforce for business applications and Amazon Web Services for renting computing infrastructure; NIST published its standard definition in September 2011 to give the fast-growing industry shared language.',
    ],
    analogy:
      'Cloud computing is electricity, not generators. A factory in 1900 ran its own noisy generator in the basement: expensive to buy, limited in capacity, and idle half the night. The power grid changed the deal: plug in (broad network access), draw what you need when you need it (on-demand, elastic), share one giant power station with the whole city (resource pooling), and pay by the meter (measured service). Owning a laptop is owning a generator; using a cloud AI service is plugging into the grid. Neither is universally better — a cabin in the woods still needs its own generator — which is why Lesson 2 teaches the comparison.',
    workedExample: {
      title: 'Step by step — classifying services with the NIST vocabulary',
      steps: [
        'Situation: A project brief (simulated, invented for practice) mentions three things: (a) a webmail product the team simply logs into; (b) a managed platform where engineers deploy the team\'s scoring script without managing servers; (c) rented virtual machines where the team installs everything itself.',
        'Apply the "how much do I manage?" check to (a): the team manages nothing but its own accounts and data — a finished application over the internet → SaaS.',
        'Apply it to (b): the team manages its code; the provider manages the operating system and runtime → PaaS.',
        'Apply it to (c): the team manages everything above the hardware → IaaS.',
        'Sanity-check the characteristics for all three: reachable over the network, shared infrastructure, quickly scalable, metered — these are what make all three "cloud" regardless of model.',
        'Conclusion: the vocabulary lets you describe three very different arrangements precisely in one word each — exactly what incident reports and documentation expect.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — classify everyday services',
      steps: [
        'For each simulated service below (all invented for practice), decide: IaaS, PaaS, or SaaS — and say how much the customer manages.',
        'Service A: "PhotoVault" — a finished photo-storage app you log into from your phone.',
        'Service B: "BuildRunner" — you upload your application code; the provider runs it on managed infrastructure you never see.',
        'Service C: "BareMachines" — you rent virtual servers and install the operating system and all software yourself.',
        'Service D: "AnswerAPI" — you send text questions to a hosted AI model over the internet and receive answers; you manage no infrastructure.',
        'Reference answers: A is SaaS; B is PaaS; C is IaaS; D is consumed like SaaS from your side — you use a finished capability and manage no infrastructure.',
        'Nothing to submit. Fluency with the three models is the skill.',
      ],
    },
    mistakes: [
      'Thinking "the cloud" is a single place or company. It is a model of delivering computing over networks; many providers and deployment models exist.',
      'Using IaaS, PaaS, and SaaS interchangeably. The models differ in how much you manage; confusing them misstates everyone\'s responsibilities.',
      'Assuming cloud means "free." Measured service means usage is metered; Lesson 4 covers cost awareness without quoting any prices.',
      'Believing cloud removes all your responsibilities. Even with SaaS you manage your accounts, data choices, and settings; later lessons return to this.',
      'Treating AI services as magic separate from cloud computing. A hosted model API is a cloud service and follows the same characteristics.',
    ],
    quickCheck: [
      {
        id: 'm11-l1-q1',
        prompt: 'According to the standard NIST definition, cloud computing is:',
        options: [
          'A single global supercomputer owned by one company.',
          'Any program stored on your own laptop.',
          'A file-backup service and nothing else.',
          'A model for convenient, on-demand network access to a shared pool of configurable computing resources that can be rapidly set up and released with minimal management effort.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Cloud is a delivery model, not one machine or one owner; resource pooling means many customers share infrastructure. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Local programs involve no shared pool or network delivery. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Backup is one possible cloud application; the definition covers networks, servers, storage, applications, and services broadly. Review this lesson\'s Plain explanation, paragraph 1.',
          'Correct. This is NIST SP 800-145\'s definition, published in 2011 and still the standard reference.',
        ],
        reviewLessonId: 'm11-l1',
      },
      {
        id: 'm11-l1-q2',
        prompt: 'Your team deploys its own code onto a managed platform; the provider handles the operating system and runtime. Which service model is this?',
        options: [
          'IaaS — you rent raw virtual machines.',
          'PaaS — you supply the code, the provider supplies the managed platform.',
          'SaaS — you simply use a finished application.',
          'On-premises — there is no cloud involved.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Renting raw machines where you manage the operating system is IaaS; here the provider manages it. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. Code on a managed platform is the defining shape of PaaS.',
          'Wrong. With SaaS you would not be deploying your own code at all. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. A managed platform run by a provider over the network is cloud by definition. Review this lesson\'s Plain explanation, paragraphs 1 and 3.',
        ],
        reviewLessonId: 'm11-l1',
      },
      {
        id: 'm11-l1-q3',
        prompt: 'Which statement about the history of cloud computing is accurate?',
        options: [
          'The idea appeared suddenly in 2008 with no earlier roots.',
          'Remote shared computing dates to 1960s–70s mainframe time-sharing; a 1966 book predicted a "computer utility"; late-1990s application service providers tried the model early; the term became popular around 2008.',
          'Cloud computing was invented before the personal computer existed.',
          'NIST defined cloud computing in 1966.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The name became popular around 2008, but the practice is decades older. Review this lesson\'s history paragraph.',
          'Correct. Time-sharing roots, Parkhill\'s 1966 computer-utility prediction, the ASP wave, and the ~2008 naming are all in the record.',
          'Wrong. Personal computers arrived in the 1970s–80s, after time-sharing; the statement also confuses the naming era with the idea\'s origins. Review this lesson\'s history paragraph.',
          'Wrong. NIST SP 800-145 was published in September 2011; 1966 is Parkhill\'s book. Review this lesson\'s history paragraph.',
        ],
        reviewLessonId: 'm11-l1',
      },
    ],
    keyTerms: [
      {
        term: 'Cloud computing (NIST definition)',
        definition: 'On-demand network access to a shared pool of configurable computing resources, rapidly provisioned and released with minimal management effort.',
      },
      {
        term: 'On-demand self-service',
        definition: 'Getting computing resources when you need them without manual interaction with the provider.',
      },
      {
        term: 'Resource pooling',
        definition: 'Many customers sharing the same underlying provider infrastructure.',
      },
      {
        term: 'Rapid elasticity',
        definition: 'Capacity growing or shrinking quickly with demand.',
      },
      {
        term: 'Measured service',
        definition: 'Usage is metered and monitored, which is what makes pay-per-use possible.',
      },
      {
        term: 'IaaS / PaaS / SaaS',
        definition: 'Service models differing by how much you manage: raw infrastructure (most), a managed platform for your code, or a finished application (least).',
      },
      {
        term: 'Deployment models',
        definition: 'Who shares the infrastructure: public, private, community, or hybrid.',
      },
    ],
    recallCards: [
      {
        id: 'M11L1-RC1',
        front: 'State the NIST definition of cloud computing in plain words.',
        back: 'Computing resources you use over the internet, from shared infrastructure someone else operates, available on demand and rapidly scalable, with usage measured.',
      },
      {
        id: 'M11L1-RC2',
        front: 'Name the five essential characteristics in NIST SP 800-145.',
        back: 'On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.',
      },
      {
        id: 'M11L1-RC3',
        front: 'What distinguishes IaaS, PaaS, and SaaS?',
        back: 'How much you manage: IaaS = everything above the hardware; PaaS = only your code on a managed platform; SaaS = just use the finished application.',
      },
      {
        id: 'M11L1-RC4',
        front: 'Name the four NIST deployment models.',
        back: 'Public, private, community, hybrid.',
      },
        {
        id: 'M11L1-RC5',
        front: 'Give the four beats of cloud-computing history from this lesson.',
        back: '1960s–70s mainframe time-sharing; Parkhill\'s 1966 "computer utility" book; late-1990s application service providers; term "cloud computing" popular around 2008; NIST definition published 2011.',
      },
    ],
    sources: [
      {
        title:
          'NIST Special Publication 800-145, "The NIST Definition of Cloud Computing" (September 2011, Mell and Grance) — supports the definition, five essential characteristics, three service models, and four deployment models',
        url: 'https://csrc.nist.gov/pubs/sp/800/145/final',
      },
      {
        title:
          'Encyclopaedia Britannica, "Cloud computing" — supports the history: 1960s–70s mainframe time-sharing, Parkhill\'s 1966 The Challenge of the Computer Utility, late-1990s application service providers, the term\'s popularization around 2008, and early pioneers',
        url: 'https://www.britannica.com/technology/cloud-computing',
      },
      {
        title:
          'Microsoft Azure, "What Is Cloud Computing?" — supports the practical benefits framing: on-demand self-service provisioning, elastic global scale, and shifting away from owning onsite datacenters',
        url: 'https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The NIST definition (2011) and the history are stable. Provider offerings and marketing terms change constantly; the durable skill is classifying any offering with the NIST vocabulary rather than memorizing product names.',
    ],
    verifyItems: [
      'Confirm the NIST SP 800-145 page still states the definition, five characteristics, three service models, and four deployment models. (Archival standard, very low risk.)',
      'Confirm the Britannica article still carries the time-sharing, Parkhill, ASP, and ~2008 history claims. (Encyclopedia entries are revised occasionally.)',
    ],
  },
  {
    id: 'm11-l2',
    number: 2,
    title: 'Local versus Cloud Compute and Storage',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator give an honest, evidence-based answer to "should this evaluation run on our laptop or as a cloud service?"',
    goal: 'By the end of this lesson you can compare local and cloud execution across hardware limits, connectivity, data handling, cost shape, and responsibilities — and name the questions to ask before choosing.',
    why: 'Entry-level evaluators are handed setups, not asked to architect them — but they are constantly asked to explain why a setup behaves as it does. "The laptop ran out of memory" and "the service quota was reached" are different worlds with different fixes, and choosing wrong wastes days.',
    explanation: [
      'Local execution means the work — including running an AI model — happens on your own computer\'s hardware. Its strengths: after any downloads, no internet is needed for the work itself; your data stays on your device; there is no usage meter running. Its limits are the limits of the machine: the processor, memory, and storage you physically have, and the electricity and maintenance you provide.',
      'Cloud execution means the work happens in a provider\'s data centers and you interact over the network. Its strengths follow from the Lesson 1 characteristics: capacity far beyond one laptop (rapid elasticity), available on demand, reachable from ordinary devices, with the provider operating the hardware. Its limits: it needs working internet; usage is metered (measured service); and your data travels to and is processed on systems someone else operates — which makes data handling a decision, not an accident. Lesson 4 covers regions and data handling; this lesson covers the comparison.',
      'The two differ in cost shape, not just size. Local means a larger one-time hardware purchase that then sits there whether used or not. Cloud is typically consumption-based: you pay in proportion to what you use, which suits spiky or occasional workloads — and which means a forgotten running resource can generate an unexpected bill. This course deliberately quotes no prices; the skill is understanding the shape of the trade-off, and Lesson 4 covers monitoring and quotas.',
      'Responsibilities differ too, and providers describe this as shared responsibility. Broadly: the provider runs the physical data centers, hardware, and core platform; you remain responsible for what you put in and how you configure it — your accounts, your data choices, your settings, and (for IaaS-style services) much of the software stack. "It is in the cloud" never means "nobody has to manage it"; it means the management is divided.',
      'The evaluator\'s five questions before choosing or explaining a setup: (1) Data — does the task involve personal or sensitive data, and what are the rules for where it may go? (2) Hardware — can the local machine actually hold and run the model? (3) Connectivity — is reliable internet available during the work? (4) Usage pattern — steady or spiky, occasional or constant? (5) Responsibility — who is accountable for configuration, monitoring, and cost? Honest answers beat brand loyalty every time.',
    ],
    analogy:
      'Local compute is owning a car; cloud compute is using a taxi-and-rental network. The car is always in your driveway, works with no phone signal, and its cost is mostly fixed — but its size is the size you bought, and you change the oil. The rental network offers any vehicle size on demand, bills by the trip, and a mechanic you never meet keeps the fleet running — but you need a working phone to call one, and your luggage rides in someone else\'s vehicle. Nobody asks "which is better?" They ask: how much luggage, how often, how far, and who is responsible if something breaks?',
    workedExample: {
      title: 'Step by step — a simulated choice for an evaluation task',
      steps: [
        'Situation (simulated, invented for practice): A team must score 2,000 short model answers twice a month against a rubric. The dataset contains no personal data. The office laptop is modest. Office internet is reliable.',
        'Data question: no personal data, and the organization\'s policy (simulated) permits processing this dataset with a contracted cloud service. Cloud is not ruled out on data grounds.',
        'Hardware question: the scoring tool is a hosted model service, so the laptop only sends prompts and receives results — local hardware is adequate as a client either way.',
        'Connectivity question: reliable internet, and the task is batch work, not fieldwork — acceptable.',
        'Usage-pattern question: twice-monthly bursts are spiky — a consumption-based service fits better than buying a powerful machine that idles 28 days a month.',
        'Responsibility question: the team can monitor usage and accept configuration duties; no one wants to maintain a server.',
        'Conclusion: a cloud AI service is the defensible choice here — and, importantly, the same five questions could honestly point to local execution for a sensitive dataset or an offline field site. The framework is the skill, not the answer.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — argue both sides',
      steps: [
        'Read this simulated task (invented for practice): "Evaluate 500 chatbot answers monthly. Dataset includes real customer names. The evaluator sometimes works from a site with unreliable internet. The team owns one mid-range laptop."',
        'Write one sentence arguing for local execution, naming which of the five questions drives it.',
        'Write one sentence arguing for cloud execution, naming which of the five questions drives it.',
        'Write the deciding factor: which single answer (data, hardware, connectivity, usage pattern, responsibility) most constrains this case, and what would you verify before choosing?',
        'Reference reasoning: data and connectivity push toward local or a tightly governed arrangement; hardware limits and spiky usage push toward cloud; the sensitive dataset means the data-handling rules must be verified before any cloud choice.',
        'Nothing to submit. Arguing both sides from the five questions is the skill.',
      ],
    },
    mistakes: [
      'Choosing by hype or habit instead of the five questions. The correct answer changes with data sensitivity, hardware, connectivity, usage pattern, and responsibility.',
      'Assuming cloud is always cheaper. Consumption-based pricing fits spiky work; a forgotten running resource costs money continuously. Lesson 4 covers monitoring.',
      'Assuming local is automatically more private in practice. Local keeps data on your device, but the device must still be secured, updated, and backed up.',
      'Forgetting the network dependency. A cloud-dependent evaluation stops when connectivity stops; plan offline alternatives for fieldwork.',
      'Saying "the provider handles everything." Shared responsibility leaves configuration, data choices, accounts, and monitoring with you.',
    ],
    quickCheck: [
      {
        id: 'm11-l2-q1',
        prompt: 'Which statement correctly contrasts the cost shape of local and cloud execution?',
        options: [
          'Local is consumption-based; cloud is a one-time purchase.',
          'Local is a larger one-time hardware purchase that sits idle when unused; cloud is typically consumption-based — proportional to use — which suits spiky workloads but means a forgotten running resource keeps generating charges.',
          'Both are always free after setup.',
          'Cloud costs are fixed monthly no matter how much you use.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. The shapes are reversed. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. This is the consumption-based trade-off described in provider training material — and the reason Lesson 4 treats monitoring and quotas as skills.',
          'Wrong. Neither is free; both cost, in different shapes. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. Measured service means metered usage; fixed-regardless-of-use is not how consumption-based services behave. Review this lesson\'s Plain explanation, paragraph 3, and Lesson 1\'s characteristics.',
        ],
        reviewLessonId: 'm11-l2',
      },
      {
        id: 'm11-l2-q2',
        prompt: 'Under shared responsibility for a cloud AI service, which item typically remains yours?',
        options: [
          'Maintaining the provider\'s physical data center cooling.',
          'Repairing failed hard drives in the provider\'s racks.',
          'Your configuration choices, your data decisions, your accounts, and watching your usage.',
          'Nothing — the provider is responsible for everything.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Physical facilities belong to the provider\'s side of the shared responsibility model. Review this lesson\'s Plain explanation, paragraph 4.',
          'Wrong. Hardware failure is the provider\'s domain — one of the main reasons to use a cloud service. Review this lesson\'s Plain explanation, paragraph 4.',
          'Correct. The provider runs the platform; you own what you put in and how you configure and monitor it.',
          'Wrong. "The provider handles everything" is the exact misconception the shared responsibility model exists to correct. Review this lesson\'s Plain explanation, paragraph 4.',
        ],
        reviewLessonId: 'm11-l2',
      },
      {
        id: 'm11-l2-q3',
        prompt: 'A field evaluation must run where internet is unreliable, on a dataset containing personal data. Which is the most honest starting analysis?',
        options: [
          'Cloud is always the right choice because providers are large.',
          'Local is always the right choice because laptops are cheap.',
          'Choose cloud, then hope the internet holds.',
          'Connectivity and data-sensitivity answers push against a network-dependent cloud service for this task; verify the data-handling rules and local hardware capacity before choosing.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Provider size does not answer the connectivity or data questions for this task. Review this lesson\'s five questions.',
          'Wrong. Hardware limits and usage patterns still matter; "cheap" is not an analysis. Review this lesson\'s five questions.',
          'Wrong. Planning around hope ignores the connectivity answer the framework surfaced. Review this lesson\'s five questions.',
          'Correct. The five questions did their job: two answers constrained the choice, and the next step is verification, not loyalty to either option.',
        ],
        reviewLessonId: 'm11-l2',
      },
    ],
    keyTerms: [
      {
        term: 'Local execution',
        definition: 'Running work — including models — on your own computer\'s hardware; no network needed after downloads, bounded by the machine\'s limits.',
      },
      {
        term: 'Cloud execution',
        definition: 'Running work in a provider\'s data centers, reached over the network; elastic and metered.',
      },
      {
        term: 'Consumption-based model',
        definition: 'Paying in proportion to what you use, rather than one large up-front purchase; fits spiky workloads and requires monitoring.',
      },
      {
        term: 'Shared responsibility',
        definition: 'The provider operates the physical platform and core services; you remain responsible for configuration, data choices, accounts, and usage.',
      },
      {
        term: 'Usage pattern',
        definition: 'Whether demand is steady or spiky, occasional or constant — a key input to the local-versus-cloud choice.',
      },
      {
        term: 'Data sensitivity',
        definition: 'Whether a dataset contains personal or otherwise protected information, which constrains where it may be processed.',
      },
    ],
    recallCards: [
      {
        id: 'M11L2-RC1',
        front: 'Name the evaluator\'s five questions before choosing local versus cloud.',
        back: 'Data (sensitivity and rules), hardware (local capacity), connectivity (reliable internet?), usage pattern (steady or spiky), responsibility (who configures, monitors, pays).',
      },
      {
        id: 'M11L2-RC2',
        front: 'What are the core strengths of local execution?',
        back: 'No internet needed after downloads; data stays on your device; no usage meter running.',
      },
      {
        id: 'M11L2-RC3',
        front: 'What are the core strengths and dependencies of cloud execution?',
        back: 'Strengths: on-demand elastic capacity from ordinary devices, provider operates hardware. Dependencies: working internet, metered usage, data processed on provider systems.',
      },
      {
        id: 'M11L2-RC4',
        front: 'How do local and cloud cost shapes differ?',
        back: 'Local: larger one-time hardware purchase that idles when unused. Cloud: consumption-based — proportional to use; good for spiky work, but forgotten running resources keep charging.',
      },
      {
        id: 'M11L2-RC5',
        front: 'What does shared responsibility leave with the customer?',
        back: 'Configuration choices, data decisions, accounts and access, and monitoring usage and cost.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn training module, "Describe cloud computing" — supports the shared responsibility model, cloud deployment models, and the consumption-based model (module learning objectives verified)',
        url: 'https://learn.microsoft.com/en-us/training/modules/describe-cloud-compute/',
      },
      {
        title:
          'Microsoft Azure, "What Is Cloud Computing?" — supports on-demand self-service provisioning and elastic scale as practical cloud benefits',
        url: 'https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-cloud-computing',
      },
      {
        title:
          'NIST SP 800-145 — supports measured service and rapid elasticity as defining cloud characteristics used in the cost-shape and capacity comparison',
        url: 'https://csrc.nist.gov/pubs/sp/800/145/final',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The comparison framework and shared-responsibility concept are stable. This lesson deliberately contains no prices and no product recommendations; keep it that way when editing, and verify any provider-specific claim against that provider\'s current documentation.',
    ],
    verifyItems: [
      'Confirm the Microsoft Learn module still lists shared responsibility and the consumption-based model among its objectives. (Training modules are updated periodically.)',
      'Confirm the lesson still contains zero price figures and zero product recommendations.',
    ],
  },
  {
    id: 'm11-l3',
    number: 3,
    title: 'Model Hosting, Inference APIs, and Service Configuration',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This lets an evaluator describe precisely how a cloud AI service is wired — endpoint, deployment, key, configuration — which is exactly what incident reports and test plans need.',
    goal: 'By the end of this lesson you can explain model hosting, what an inference endpoint and a deployment are, how access is controlled, and which configuration choices matter for evaluation work.',
    why: 'When a hosted AI tool misbehaves, "the AI is broken" is useless but "the deployment was switched to a different model version last night" is actionable. The vocabulary in this lesson is how providers document these services, so learning it makes every provider\'s docs readable.',
    explanation: [
      'Model hosting means a provider runs a trained model on its infrastructure so customers can use it without owning the hardware. Inference means using a trained model to produce outputs — as opposed to training it. A hosted model is reached through an inference API: your application sends a structured request (the prompt plus settings) to an endpoint — a URL the provider gives you — and receives a structured response.',
      'Providers commonly insert a layer between you and the raw model called a deployment. A deployment is a named, configured alias for model access: it pins a model name, a model version, a capacity type, and settings such as content filtering and rate limiting. Your requests name the deployment, not the raw model. The practical benefit, as provider documentation puts it, is that you can switch which model or version a deployment points to without changing your application\'s code — and the evaluation consequence is that "the same endpoint" does not guarantee "the same model" unless the deployment says so.',
      'Access is controlled by credentials. The common pattern is an API key: a long secret string your application presents with each request, tied to the resource and its billing. Keys are quick to set up but powerful — provider documentation warns that they grant full access to the resource and are hard to limit to specific users or actions, and recommends identity-based (keyless) authentication for production work, where each person or app signs in as itself. For an evaluator, the habits that matter are: never paste a key into shared documents, tickets, or version control, and treat a leaked key as a credential incident.',
      'Configuration choices that matter for evaluation work: which model and version the deployment points to (comparisons across versions are only fair when you record this); capacity and rate limiting settings (these shape throttling behavior, Lesson 4); content filtering settings (these can legitimately block or alter some inputs and outputs); and the endpoint\'s region (Lesson 4). When you evaluate a hosted service, record the endpoint, deployment name, model version, and settings alongside your results — that is what makes the run reproducible and the report credible.',
      'A worked vocabulary check you can reuse: endpoint = where requests go; deployment = which configured model answers; credential = who is allowed; configuration = how it behaves; request and response = the actual conversation. If a report uses these five words correctly, anyone on the team can reproduce or investigate the setup.',
    ],
    analogy:
      'A hosted model is a hotel kitchen. The endpoint is the kitchen\'s service window address — where orders are handed in. The deployment is the menu card hung at the window: it says which chef team (model) and which recipe edition (version) currently cook the dishes, plus house rules (content filtering) and how many orders per minute the window accepts (rate limiting). Management can swap the menu card to a new chef team overnight without repainting the building — your orders still go to the same window, but the cooking changed. Your room key (the API key) is what lets you order at all, and it charges everything to your room — so you never leave it lying in the lobby, and if it goes missing, you have the front desk rekey the lock (rotate) before worrying about anything else.',
    workedExample: {
      title: 'Step by step — reading a simulated service description',
      steps: [
        'Situation (simulated, invented for practice): A test plan says: "Endpoint: https://eval-demo.example.com/openai/v1/ — deployment: scorer-v2 — auth: API key stored in the team vault — settings: default content filter, standard rate limit."',
        'Identify the endpoint: the URL where requests are sent. If requests fail to connect, this is the first thing to check.',
        'Identify the deployment: scorer-v2. Ask what model and version it points to today; if yesterday\'s and today\'s results differ, a deployment retargeting is a candidate explanation.',
        'Identify the access method: an API key in a team vault — acceptable handling, because the key is not in chat, tickets, or a repository.',
        'Identify the behavior-shaping settings: content filtering and rate limiting, which explain blocked inputs and throttled bursts respectively.',
        'Conclusion you can write: "Setup recorded: endpoint, deployment scorer-v2 (model version to confirm), key-based access stored correctly, default filters and limits. Reproducible."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — build the five-word description',
      steps: [
        'Read this simulated fragment of a team wiki (invented for practice; no real service exists): "We run the hosted checker through the window at eval-example.internal/checker. The card on the window currently says model Kestrel-2, version 3. Ordering requires your badge key, kept in the vault. House rules: standard safety filter, 60 orders per minute."',
        'Translate each element into this lesson\'s five words: endpoint, deployment, credential, configuration, request/response. Write the translation down.',
        'Reference translation: endpoint = the URL eval-example.internal/checker; deployment = the card pointing to model Kestrel-2 version 3; credential = the badge key stored in the vault; configuration = the filter and per-minute limit; request/response = each order and dish.',
        'Now write the one risk you would flag in review. (Reference: the deployment can be repointed to a new version without the URL changing, so the test plan must record the version on every run.)',
        'Nothing to submit. Producing the five-word description is the skill.',
      ],
    },
    mistakes: [
      'Assuming a stable endpoint means a stable model. Deployments can be retargeted to new models or versions without the URL changing; record the version with every evaluation run.',
      'Pasting API keys into tickets, chats, documents, or repositories. A key grants access and billing; store it in a proper secret store and treat leaks as incidents.',
      'Blaming the model for configuration effects. Content filters and rate limits shape outputs and throughput; check settings before judging quality.',
      'Reporting results without the setup. Scores without endpoint, deployment, version, and settings cannot be reproduced or trusted.',
      'Confusing inference with training. Hosted APIs run inference — using a trained model; you are not training anything by sending prompts.',
    ],
    quickCheck: [
      {
        id: 'm11-l3-q1',
        prompt: 'What is a deployment in a hosted model service?',
        options: [
          'The physical server rack the model lives on.',
          'A named, configured alias for model access — pinning a model, version, capacity, and settings such as filtering and rate limiting — so requests can name the deployment instead of the raw model.',
          'The act of training the model on new data.',
          'A marketing page describing the model.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A deployment is a configuration layer, not hardware. Review this lesson\'s Plain explanation, paragraph 2.',
          'Correct. This matches provider documentation: deployments give a model a name and configuration, and let you switch models without code changes.',
          'Wrong. Hosted services run inference — using a trained model — not training. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. A deployment is functional configuration your requests actually use, not documentation. Review this lesson\'s Plain explanation, paragraph 2.',
        ],
        reviewLessonId: 'm11-l3',
      },
      {
        id: 'm11-l3-q2',
        prompt: 'Why does provider documentation recommend identity-based (keyless) authentication over API keys for production work?',
        options: [
          'Keys are slower to type than passwords.',
          'Keys work only on one brand of laptop.',
          'A key grants broad access to the resource, is hard to scope to specific users or actions, and must be rotated manually; identity-based access signs each person or app in as itself.',
          'Keys stop working after 24 hours by design.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Convenience of typing is not the issue; access scope and rotation are. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. Keys are device-independent secrets. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. Provider documentation lists exactly these key weaknesses and recommends keyless identity-based access for production.',
          'Wrong. Keys generally persist until rotated or revoked — which is part of the risk. Review this lesson\'s Plain explanation, paragraph 3.',
        ],
        reviewLessonId: 'm11-l3',
      },
      {
        id: 'm11-l3-q3',
        prompt: 'Two evaluation runs against the same endpoint a week apart give noticeably different results. What is the first configuration-level explanation to check?',
        options: [
          'Whether the deployment was retargeted to a different model or version between the runs.',
          'Whether the office Wi-Fi changed brands.',
          'Whether the endpoint URL still contains the word "openai".',
          'Whether the team\'s laptops have the same wallpaper.',
        ],
        correctIndex: 0,
        explanations: [
          'Correct. The same endpoint does not guarantee the same model; deployments can be repointed, so record the version on every run.',
          'Wrong. Network brand does not change model behavior; the question asks for a configuration-level explanation. Review this lesson\'s Plain explanation, paragraphs 2 and 4.',
          'Wrong. URL text is an address, not a behavior setting. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Client-side cosmetics cannot change hosted model outputs. Review this lesson\'s Plain explanation, paragraph 4.',
        ],
        reviewLessonId: 'm11-l3',
      },
    ],
    keyTerms: [
      {
        term: 'Model hosting',
        definition: 'A provider runs a trained model on its infrastructure so customers use it without owning the hardware.',
      },
      {
        term: 'Inference',
        definition: 'Using a trained model to produce outputs, as opposed to training it.',
      },
      {
        term: 'Inference API',
        definition: 'The interface your application uses to send a structured request (prompt plus settings) to a hosted model and receive a structured response.',
      },
      {
        term: 'Endpoint',
        definition: 'The URL a provider gives you where inference requests are sent.',
      },
      {
        term: 'Deployment',
        definition: 'A named, configured alias for model access — pinning model, version, capacity, and settings — so requests name the deployment, not the raw model.',
      },
      {
        term: 'API key',
        definition: 'A secret string presented with requests for access and billing; powerful, hard to scope, and must be stored and rotated carefully.',
      },
      {
        term: 'Keyless (identity-based) authentication',
        definition: 'Each person or app signs in as itself instead of sharing a secret key; the provider-recommended pattern for production.',
      },
    ],
    recallCards: [
      {
        id: 'M11L3-RC1',
        front: 'What is model hosting, and what is inference?',
        back: 'Hosting = a provider runs a trained model on its infrastructure; inference = using a trained model to produce outputs (not training).',
      },
      {
        id: 'M11L3-RC2',
        front: 'What is an endpoint?',
        back: 'The provider-issued URL where your application sends inference requests.',
      },
      {
        id: 'M11L3-RC3',
        front: 'What is a deployment and why does it matter for evaluations?',
        back: 'A named, configured alias pinning model, version, capacity, and settings; it can be retargeted without changing the endpoint, so record the version with every run.',
      },
      {
        id: 'M11L3-RC4',
        front: 'What are the weaknesses of API keys that push teams toward keyless authentication?',
        back: 'Keys grant broad resource access, are hard to scope to users or actions, and need manual rotation; identity-based access signs each caller in as itself.',
      },
      {
        id: 'M11L3-RC5',
        front: 'Which five words describe any hosted AI setup precisely?',
        back: 'Endpoint (where requests go), deployment (which configured model answers), credential (who is allowed), configuration (how it behaves), request/response (the conversation).',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, "Endpoints for Microsoft Foundry Models" — supports deployments as named aliases pinning model name, version, capacity, content filtering, and rate limiting; endpoint URL structure; switching models without code changes; API-key weaknesses (full access, hard to scope, manual rotation) and the keyless Microsoft Entra ID recommendation',
        url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/model-inference/concepts/endpoints',
      },
      {
        title:
          'NIST SP 800-145 — supports the on-demand, measured-service framing that hosted model APIs inherit as cloud services',
        url: 'https://csrc.nist.gov/pubs/sp/800/145/final',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Provider consoles, endpoint formats, and authentication options change frequently. The durable concepts — endpoint, deployment, credential, configuration — are stable; verify any specific URL format or console path against the provider\'s current documentation before relying on it.',
    ],
    verifyItems: [
      'Confirm the Microsoft Learn endpoints page still describes deployments, endpoint URLs, key weaknesses, and keyless authentication as summarized. (Azure AI docs are renamed and reorganized periodically; update the link if moved.)',
      'Confirm the lesson names no real endpoints, keys, or live services, and makes no product recommendation.',
    ],
  },
  {
    id: 'm11-l4',
    number: 4,
    title: 'Quotas, Cost Awareness, Regions, Reliability, and Data Handling',
    stage: 'Core Methodologies',
    minutes: 12,
    relevance:
      'This keeps an evaluator\'s cloud-based work from failing silently — hitting a quota mid-batch, blowing a budget, or sending data somewhere it should not go.',
    goal: 'By the end of this lesson you can explain what quotas are and why they exist, describe cost-awareness habits without quoting prices, and explain regions, data residency, and reliability in plain terms.',
    why: 'Most "the AI service stopped working" mysteries on evaluation projects are not model problems at all: they are exhausted quotas, surprising bills, services deployed in the wrong region, or an outage the provider already posted about. An evaluator who knows these four topics can rule them in or out in minutes.',
    explanation: [
      'A quota is an assigned limit on a countable resource in your cloud subscription — for example how many virtual machines you can create, how many requests per minute an endpoint accepts, or how much capacity of a given type you may use. Providers are explicit about why quotas exist: they protect customers from misconfigured deployments and mistaken consumption — a runaway script hitting an API all night is exactly the accident a quota interrupts. Many quotas are adjustable: you can request an increase, which the provider reviews; others are hard limits that require support involvement. Two habits matter: check the relevant quota before a big evaluation batch, and set usage alerts where the platform offers them so you learn about approaching limits before your run does.',
      'Cost awareness follows from Lesson 1\'s measured service: usage is metered, so watching it is part of the job. Providers offer cost management tooling to estimate, track, and analyze spending, and ways to label resources (tags) so costs can be attributed to a project. The durable habits: estimate before a large run, check actual usage after it, tag resources to their project, and delete or stop what you no longer need. This course quotes no prices — prices change and differ by region and agreement; the skill is the habit loop, not a number.',
      'Regions are the geographic locations of a provider\'s data centers, grouped into larger geographies. Two consequences matter for evaluators. First, distance affects responsiveness: a closer region usually means snappier requests. Second, data residency: many organizations have rules — from policy or law — about the geographic location where data is stored at rest, and some rules restrict data crossing borders. Providers document where each region is and how data is stored and replicated, so "which region, and is that allowed for this data?" is a question to ask at setup, not after an incident.',
      'Reliability is the ability of a workload to keep meeting expectations even during failures — and failures are expected: hardware faults, software defects, traffic spikes, and even region-wide outages all occur. A reliable workload is resilient (absorbs failures and keeps operating acceptably) and recoverable (restores normal operations within defined time and data-loss limits). Providers build in resilience — redundant power and networking, physically separate availability zones within many regions, multiple regions for failover — but reliability follows shared responsibility: the provider supplies resilient foundations, and you design and configure your workload to use them. Providers publish service level agreements (SLAs) stating their availability commitments per service, which is where you check what is actually promised.',
      'The evaluator\'s checklist when a cloud AI service misbehaves: (1) Quota — was a request or capacity limit reached? (2) Cost/budget — did a spending guardrail or alert fire and stop things? (3) Region — is the service deployed where you think, and is that region having an incident? (4) Provider status — is there a posted outage or degradation? (5) Only then suspect your prompt or the model itself.',
    ],
    analogy:
      'A cloud subscription is a workshop you rent in a vast shared industrial park. Your quota is the contracted limit on how many machines and how much power your unit may draw — it exists so a jammed switch in your shop cannot black out the park and run up a city-sized bill. The meter on the wall (measured service) means you glance at it weekly, not yearly. The park has buildings in many cities (regions): renting the one closest to your team saves travel time, and some cargo is legally required to stay within one country\'s buildings (data residency). The park\'s own generators and duplicate workshops (availability zones and failover) keep the lights on through storms, but how you arrange your own shop — backups, a second unit, a plan — decides whether your work survives. The park\'s posted commitments (the SLA) tell you exactly what the landlord promises, in writing.',
    workedExample: {
      title: 'Step by step — a simulated stalled evaluation batch',
      steps: [
        'Situation (simulated, invented for practice): An overnight batch of 5,000 evaluation requests to a hosted model stopped after about 2,000. The teammate on duty says "the AI is down."',
        'Quota check first (simulated portal view): the deployment\'s rate limit is set to a level the batch exceeded; requests above it were rejected. Finding one: throttling, not an outage.',
        'Cost check: a usage alert shows the run consumed its estimated budget faster than planned because retries doubled the request count. Finding two: the alert worked; the estimate did not include retries.',
        'Region and status check: the deployment sits in the expected region, and the provider\'s status page shows no incident there. Findings ruled out.',
        'Report: "Batch stalled by the deployment\'s rate limit at ~2,000 requests; retries doubled consumption and tripped the budget alert. No outage, no model fault. Fix direction: request a quota review or pace the batch within the limit; re-estimate including retries; keep the alert."',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 4 minutes — run the four-check triage',
      steps: [
        'Read this simulated morning report (invented for practice): "Nightly scoring run completed 800 of 3,000 items. Error log shows repeated rejections after item 800. A teammate claims the model got worse overnight."',
        'Apply the checklist in order and write what you would check first: quota (rate or capacity limit), budget alert, region and provider status — before touching prompts.',
        'Decide what evidence would confirm each: the quota page showing the limit and usage; the cost tool showing a fired alert; the provider status page for the deployed region.',
        'Write the one-line verdict if the quota page shows the limit reached at item 800 and status is green. (Reference: "Run stopped at the request quota; service healthy; fix direction is a quota increase request or pacing — not prompt changes.")',
        'Nothing to submit. Running the checks in the right order is the skill.',
      ],
    },
    mistakes: [
      'Suspecting the model first. Quotas, budgets, regions, and outages explain most sudden stoppages and are faster to check than model quality.',
      'Treating a quota as a bug. Quotas are deliberate guardrails against mistaken consumption; the fix is a reviewed increase or pacing, not a workaround that defeats the guardrail.',
      'Ignoring usage alerts. Alerts exist so a human learns about a limit before a batch run discovers it mid-flight.',
      'Choosing a region by name recognition. Region choice follows latency and data-residency rules; verify where the data is allowed to be stored and processed.',
      'Assuming the provider\'s infrastructure makes your workload automatically reliable. Resilient foundations plus your design and configuration — shared responsibility — produce reliability; the SLA states what is actually promised.',
    ],
    quickCheck: [
      {
        id: 'm11-l4-q1',
        prompt: 'Why do cloud providers assign quotas to subscriptions?',
        options: [
          'To slow down small customers on purpose.',
          'To protect customers from misconfigured deployments and mistaken consumption, and to protect shared capacity.',
          'To make larger servers look faster.',
          'Quotas are billing errors that providers refuse to fix.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. Quotas apply to everyone and are documented as protective guardrails, not penalties. Review this lesson\'s Plain explanation, paragraph 1.',
          'Correct. Provider documentation states this purpose directly; adjustable quotas can be raised through a reviewed request.',
          'Wrong. Quotas limit countable resources and request rates; they are unrelated to hardware marketing. Review this lesson\'s Plain explanation, paragraph 1.',
          'Wrong. Quotas are intentional, documented limits — many adjustable on request. Review this lesson\'s Plain explanation, paragraph 1.',
        ],
        reviewLessonId: 'm11-l4',
      },
      {
        id: 'm11-l4-q2',
        prompt: 'Your organization\'s rules say a dataset must be stored at rest within one country. Which concept does this concern?',
        options: [
          'Elasticity.',
          'Version control.',
          'Content filtering.',
          'Data residency — the geographic location where data is stored, which constrains your choice of region.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. Elasticity is about scaling capacity with demand, not where data sits. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. Version control tracks changes to files; it does not govern storage geography. Review this lesson\'s Plain explanation, paragraph 3.',
          'Wrong. Content filtering shapes what a model accepts or outputs, not where data is stored. Review this lesson\'s Plain explanation, paragraph 3.',
          'Correct. Data residency rules are a primary reason region choice is a decision to verify at setup, not assume.',
        ],
        reviewLessonId: 'm11-l4',
      },
      {
        id: 'm11-l4-q3',
        prompt: 'A hosted evaluation service stops mid-batch. What is the best first triage move?',
        options: [
          'Rewrite all prompts immediately.',
          'Assume the model was secretly downgraded.',
          'Check the quota/usage, any budget alerts, the deployment\'s region, and the provider\'s status page — before suspecting the model.',
          'Delete the deployment and recreate it.',
        ],
        correctIndex: 2,
        explanations: [
          'Wrong. Prompt rewrites cannot fix a reached quota or an outage; check the four operational causes first. Review this lesson\'s checklist paragraph.',
          'Wrong. Undocumented model changes are possible but are checked after quota, budget, region, and status — the common, fast-to-verify causes. Review this lesson\'s checklist paragraph.',
          'Correct. This is the lesson\'s checklist order: quota, cost, region, provider status — then the model.',
          'Wrong. Recreating the deployment destroys configuration evidence and fixes nothing if the cause is a quota or an outage. Review this lesson\'s checklist paragraph.',
        ],
        reviewLessonId: 'm11-l4',
      },
    ],
    keyTerms: [
      {
        term: 'Quota',
        definition: 'An assigned limit on a countable resource in a subscription (requests, capacity, machines), existing to prevent mistaken consumption; often adjustable via a reviewed request.',
      },
      {
        term: 'Usage alert',
        definition: 'A notification that consumption of a quota or budget is approaching a threshold you set.',
      },
      {
        term: 'Region',
        definition: 'A geographic location of provider data centers; choice affects responsiveness and data residency.',
      },
      {
        term: 'Data residency',
        definition: 'The geographic location where data is stored at rest, often constrained by organizational policy or law.',
      },
      {
        term: 'Reliability',
        definition: 'A workload\'s ability to keep meeting expectations during failures; combines resilience (absorb) and recoverability (restore).',
      },
      {
        term: 'Availability zone',
        definition: 'Physically separate data centers within a region, with independent power and networking, used to survive data-center-level failures.',
      },
      {
        term: 'Service level agreement (SLA)',
        definition: 'The provider\'s published availability commitment for a service — the written statement of what is actually promised.',
      },
    ],
    recallCards: [
      {
        id: 'M11L4-RC1',
        front: 'What is a quota and why do providers assign them?',
        back: 'An assigned limit on a countable resource; it protects customers from mistaken consumption and protects shared capacity. Many are adjustable via a reviewed request.',
      },
      {
        id: 'M11L4-RC2',
        front: 'Name the four cost-awareness habits (no prices needed).',
        back: 'Estimate before a large run; check actual usage after; tag resources to their project; stop or delete what you no longer need.',
      },
      {
        id: 'M11L4-RC3',
        front: 'What two consequences follow from region choice?',
        back: 'Responsiveness (closer is usually snappier) and data residency (where data may legally or contractually be stored at rest).',
      },
      {
        id: 'M11L4-RC4',
        front: 'Define reliability and its two properties.',
        back: 'Keeping a workload meeting expectations during failures; resilient = absorbs failures and keeps operating acceptably, recoverable = restores normal operations within defined time and data-loss limits.',
      },
      {
        id: 'M11L4-RC5',
        front: 'A cloud AI service stops mid-batch. What do you check, in order, before the model?',
        back: 'Quota/usage, budget alerts, the deployment\'s region, and the provider\'s status page.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, "Quotas overview - Azure Quotas" — supports quotas as assigned countable limits per subscription, their purpose of protecting against misconfigured deployments and mistaken consumption, adjustable versus non-adjustable quotas, and usage alerts',
        url: 'https://learn.microsoft.com/en-us/azure/quotas/quotas-overview',
      },
      {
        title:
          'Microsoft Learn training module, "Describe cost management in Azure" — supports estimating, tracking, and managing costs, pricing estimation tools, cost management tooling, and tags (module learning objectives verified; this lesson deliberately quotes no prices)',
        url: 'https://learn.microsoft.com/en-us/training/modules/describe-cost-management-azure/',
      },
      {
        title:
          'Microsoft Azure, "Choose the Right Azure Region for You" (geographies) — supports the existence of geographies containing many named regions worldwide, the basis for region choice and data residency discussions',
        url: 'https://azure.microsoft.com/en-us/explore/global-infrastructure/geographies/',
      },
      {
        title:
          'Microsoft Learn, "Reliability in Azure" — supports reliability as resilient plus recoverable, expected failure types, availability zones, multi-region failover, SLAs as published commitments, and reliability following shared responsibility',
        url: 'https://learn.microsoft.com/en-us/azure/reliability/overview',
      },
      {
        title:
          'Microsoft Trust Center, "Data Location" — supports data residency as the geographic location where data is stored at rest and the existence of rules governing storage location and cross-border transfer',
        url: 'https://www.microsoft.com/en-us/trust-center/privacy/data-location',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: Quota names, portal paths, region lists, and SLA details change frequently, and prices are deliberately absent from this lesson. The durable skills — check quota, watch usage, verify region and residency, read the SLA and status page — are stable; verify all specifics against the provider\'s current documentation before acting.',
    ],
    verifyItems: [
      'Confirm the Azure quotas page still states the protective purpose and adjustable/non-adjustable distinction. (Docs update periodically.)',
      'Confirm the Azure reliability overview still frames reliability as resilient plus recoverable under shared responsibility with published SLAs.',
      'Confirm the Trust Center page still defines data residency as the geographic location of data at rest.',
      'Confirm the lesson contains no price figures and no provider recommendation.',
    ],
  },
  {
    id: 'm11-l5',
    number: 5,
    title: 'Case Study: Choose and Diagnose an AI Evaluation Setup',
    stage: 'Advanced Techniques',
    minutes: 15,
    relevance:
      'This practises the full evaluator workflow on cloud AI services: choose a defensible setup from evidence, record it precisely, and diagnose failures from operational evidence before blaming the model.',
    goal: 'By the end of this lesson you can apply the five-question choice framework, record a hosted setup with the five-word vocabulary, and triage a failing evaluation run using the quota / budget / region / status checklist.',
    why: 'Real evaluation assignments mix all of it at once: pick a setup, document it, keep it running, and explain failures. This case study rehearses exactly that arc, end to end, on a fully simulated service.',
    explanation: [
      'Note: All organizations, services, endpoints, keys, limits, and events in this lesson are a clearly labeled simulation created for practice. No real provider, product, or credential is involved.',
      'The scenario (simulated): your four-person team must score 10,000 customer-support chat answers per month against a rubric. The dataset contains customer first names. The office internet is reliable; fieldwork is not required. Budget is small but real, and your organization\'s policy (simulated) requires that datasets with personal data be processed only in the region named in the policy and only under a reviewed contract.',
      'Choosing the setup uses Lesson 2\'s five questions. Data: personal data is present, so the processing region and contract terms must be verified — this constrains but does not forbid cloud. Hardware: scoring 10,000 answers through a hosted model needs only a modest laptop as a client; buying a powerful local machine for a monthly burst would sit idle most of the month. Connectivity: reliable at the office. Usage pattern: a large monthly burst — spiky — which fits consumption-based services. Responsibility: the team can own configuration and monitoring but not hardware maintenance. Conclusion: a hosted model service, deployed in the policy-approved region, is the defensible choice — recorded with reasons, not vibes.',
      'Recording the setup uses Lesson 3\'s five words: the endpoint URL; the deployment name and the model and version it points to; the credential method (a key stored in the team vault, or identity-based access); the configuration (content filter level, rate limit, region); and a sample request and response saved as the baseline. Recording is what makes next month\'s run comparable to this month\'s.',
      'Diagnosing failures uses Lesson 4\'s checklist before any model judgment. Three failures appear over two months (all simulated): First, an authentication error on every request after a teammate regenerates the key in the vault and forgets to update the tool — the fix is to use the current credential, and the lesson is that a 401-style rejection is an access problem, not a model problem. Second, the monthly batch throttles at the deployment\'s rate limit — the fix is a reviewed quota increase or pacing, and the lesson is to check quotas before large runs. Third, one morning everything is slow and some requests fail — the provider\'s status page shows a degraded region; the lesson is that provider status is evidence you check, and reliability commitments live in the service\'s SLA.',
      'The reporting habit ties it together: every report states the setup (five words), the evidence (error text, quota page, status page), and the fix direction. "The AI is down" is banned; "requests rejected at the deployment\'s rate limit from 14:02; status page green; fix: quota review" is a report.',
    ],
    analogy:
      'Running this monthly scoring job is running a laundromat route. You choose a laundromat (the five questions: clothes are not high-security, your own machine is tiny, you go monthly in one big load). You record which shop, which machine number, which membership card, and which settings (the five words) so every visit is comparable. When a visit fails, you do not declare "laundry is broken": a declined card is an access problem (credential), "all machines in your tier are occupied" is a quota, and a sign saying "this branch closed for maintenance" is provider status. Only after those are checked do you wonder about the washing powder.',
    workedExample: {
      title: 'Simulated case — the month everything "broke"',
      steps: [
        'Ticket (simulated): "Monday\'s scoring run failed completely. The tool printed an access-denied error on all 10,000 requests. Teammate A says the model was nerfed over the weekend. Teammate B wants to rewrite all the prompts."',
        'Read the exact error: an authentication-style rejection (access denied) on every request, including the known-good baseline request saved at setup. Uniform failure including the baseline argues against any content or model change.',
        'Check recent changes: the team vault shows the API key was regenerated Friday; the scoring tool still presents the old value. Evidence: key rotation Friday, failures start Monday, error type is access — consistent.',
        'Fix and verify: point the tool at the current key; the baseline request succeeds; rerun a 50-item sample; results match last month\'s distribution.',
        'Report: "Failure cause: stale credential after Friday\'s key rotation — access-denied on all requests including the baseline. Evidence: error text, vault rotation timestamp, successful retest with the current key. Fix applied; no model or prompt change involved. Prevention: note the rotation in the team log and re-verify the stored credential before each monthly run."',
        'Notice what did not appear: prompt rewrites, model blame, or a new provider. One evidence-based check beat two days of panic.',
      ],
    },
    tryIt: {
      label: 'In-app simulation',
      title: 'Labeled simulation, about 5 minutes — triage three failures',
      steps: [
        'Three simulated incidents from one quarter (all invented for practice): Incident 1 — every request rejected with an authentication error minutes after a password-reset email. Incident 2 — a large batch stops at item 2,400 of 9,000 with repeated "limit reached" responses. Incident 3 — responses take minutes or fail entirely for one afternoon; a colleague on another network sees the same.',
        'For each incident, write: which checklist item it matches (credential / quota / region-status), what evidence confirms it, and the fix direction.',
        'Reference: Incident 1 is a credential problem — confirm the current key or sign-in works; fix is updating the stored credential. Incident 2 is a quota — confirm on the quota/usage view; fix direction is a reviewed increase or pacing, with an alert for next time. Incident 3 smells like provider status — confirm on the provider\'s status page for the deployed region; fix is to wait or follow the provider\'s guidance, and note the SLA for what was promised.',
        'Finish by writing the banned phrase and its replacement: not "the AI is broken" but a sentence naming the evidence and the fix direction.',
        'Nothing to submit. Correct triage of all three is the skill.',
      ],
    },
    mistakes: [
      'Blaming the model for operational failures. Authentication rejections, quota limits, and regional incidents each have a distinct evidence signature; check them before judging quality.',
      'Choosing a setup without the data question. Personal data makes region and contract terms a constraint; skipping that question can make a working setup an unallowed one.',
      'Failing to record the setup. Without endpoint, deployment, version, credential method, and configuration, next month\'s run cannot be compared to this month\'s.',
      'Treating a regenerated key as a minor event. Rotating a credential invalidates the old value everywhere it is stored; every stored copy must be updated and verified.',
      'Reading the SLA only after an incident. The SLA states what was promised in advance; it belongs in the setup record.',
    ],
    quickCheck: [
      {
        id: 'm11-l5-q1',
        prompt: 'Every request in a scoring run is rejected with an access-denied error, including the saved baseline request. A teammate regenerated the service key on Friday. What is the best-supported conclusion?',
      options: [
          'The model was downgraded over the weekend.',
          'The tool is presenting a stale credential after the key rotation; update it and retest the baseline.',
          'The prompts suddenly became non-compliant.',
          'The dataset is too large for the service.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. A model change would not produce uniform access-denied errors, and the baseline failing identically points at access, not quality. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
          'Correct. Error type, timing, and the rotation record all agree; retesting the saved baseline confirms the fix.',
          'Wrong. Content problems reject specific inputs, not every request including a previously passing baseline. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
          'Wrong. Size problems surface as quota or throughput symptoms, not authentication rejections. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        ],
        reviewLessonId: 'm11-l5',
        reviewLessonIdsByOption: [['m11-l5'], [], ['m11-l3'], ['m11-l4']],
      },
      {
        id: 'm11-l5-q2',
        prompt: 'The dataset for a new task contains customer names. What must happen before choosing a hosted service?',
        options: [
          'Nothing — hosted services are automatically compliant with all rules.',
          'Delete the names so the task is easier.',
          'Process the data in any region, because regions are interchangeable.',
          'Verify the organization\'s data-handling rules — including which region the data may be processed in and under what contract — and let that answer constrain the choice.',
        ],
        correctIndex: 3,
        explanations: [
          'Wrong. No service is automatically compliant with every organization\'s policy; the data question is the customer\'s responsibility under shared responsibility. Review Lesson 2 — Local versus Cloud Compute and Storage.',
          'Wrong. Altering the dataset to dodge a policy check destroys the evaluation\'s fidelity and evades a rule that exists to protect people. Review Lesson 2 — Local versus Cloud Compute and Storage.',
          'Wrong. Regions are not interchangeable: data residency rules can restrict where data is stored or processed. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
          'Correct. The data question is asked first precisely because its answer constrains everything after it.',
        ],
        reviewLessonId: 'm11-l5',
        reviewLessonIdsByOption: [['m11-l2'], ['m11-l2'], ['m11-l4'], []],
      },
      {
        id: 'm11-l5-q3',
        prompt: 'Which run record makes next month\'s evaluation comparable to this month\'s?',
        options: [
          '"We used the usual AI thing, settings default-ish."',
          'Endpoint URL; deployment name plus the model and version it points to; credential method; configuration including filter, rate limit, and region; and a saved baseline request and response.',
          'A screenshot of the team chat saying the run went fine.',
          'The laptop\'s serial number.',
        ],
        correctIndex: 1,
        explanations: [
          'Wrong. "Usual" and "default-ish" cannot be reproduced, and deployments can be retargeted between runs. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
          'Correct. The five-word setup record plus a baseline is exactly what makes runs comparable and reports credible.',
          'Wrong. A chat screenshot records morale, not configuration. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
          'Wrong. The client hardware does not determine a hosted model\'s behavior; the deployment and configuration do. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        ],
        reviewLessonId: 'm11-l5',
        reviewLessonIdsByOption: [['m11-l3'], [], ['m11-l5'], ['m11-l3']],
      },
    ],
    keyTerms: [
      {
        term: 'Five-question choice framework',
        definition: 'Data, hardware, connectivity, usage pattern, responsibility — asked before choosing local or cloud execution.',
      },
      {
        term: 'Five-word setup record',
        definition: 'Endpoint, deployment (with model and version), credential method, configuration, and a saved baseline request/response.',
      },
      {
        term: 'Credential rotation',
        definition: 'Issuing a new key and retiring the old one; every stored copy must then be updated and verified.',
      },
      {
        term: 'Throttling',
        definition: 'Requests being rejected or slowed because a rate or capacity limit was reached.',
      },
      {
        term: 'Provider status page',
        definition: 'The provider\'s official posting of incidents and degradations — evidence to check during any suspected outage.',
      },
      {
        term: 'Baseline request',
        definition: 'A saved known-good request and response used to distinguish setup failures from behavior changes.',
      },
    ],
    recallCards: [
      {
        id: 'M11L5-RC1',
        front: 'All requests fail with access-denied right after a key rotation. Conclusion and fix?',
        back: 'The tool presents a stale credential; update the stored key and retest the saved baseline. Access errors are access problems, not model problems.',
      },
      {
        id: 'M11L5-RC2',
        front: 'What does a batch stopping with repeated "limit reached" responses indicate, and what is the fix direction?',
        back: 'The deployment\'s quota/rate limit; fix direction is a reviewed quota increase or pacing, plus a usage alert for next time.',
      },
      {
        id: 'M11L5-RC3',
        front: 'Why must the data question come first when personal data is involved?',
        back: 'Policy or law can restrict the processing region and contract terms, which constrains or rules out setups before any other question is answered.',
      },
      {
        id: 'M11L5-RC4',
        front: 'What makes two monthly evaluation runs comparable?',
        back: 'A recorded setup — endpoint, deployment with model and version, credential method, configuration, and a saved baseline request/response.',
      },
    ],
    sources: [
      {
        title:
          'Microsoft Learn, "Endpoints for Microsoft Foundry Models" — supports the deployment/credential/configuration vocabulary used in the setup record and the key-rotation reality of API-key authentication',
        url: 'https://learn.microsoft.com/en-us/azure/ai-foundry/model-inference/concepts/endpoints',
      },
      {
        title:
          'Microsoft Learn, "Quotas overview - Azure Quotas" — supports quota-driven throttling, reviewed increases, and usage alerts as the fix direction for stalled batches',
        url: 'https://learn.microsoft.com/en-us/azure/quotas/quotas-overview',
      },
      {
        title:
          'Microsoft Learn, "Reliability in Azure" — supports checking provider status/SLA commitments and expecting occasional service degradations as normal operational events',
        url: 'https://learn.microsoft.com/en-us/azure/reliability/overview',
      },
      {
        title:
          'Microsoft Trust Center, "Data Location" — supports data residency constraining where personal data may be stored and processed',
        url: 'https://www.microsoft.com/en-us/trust-center/privacy/data-location',
      },
    ],
    lastChecked: 'October 2026',
    freshness: [
      'Freshness note: The choice framework, setup record, and triage checklist are stable. Provider consoles, quota names, and status-page locations change; verify against current provider documentation before acting on a real service, and confirm every element of this lesson remains clearly labeled simulated.',
    ],
    verifyItems: [
      'Confirm the cited Microsoft Learn pages still support the deployment, quota, and reliability claims used in the case. (Docs reorganize periodically; update links if moved.)',
      'Confirm all endpoints, keys, names, limits, and events in this lesson are invented and labeled simulated.',
      'Confirm no error-code teaching exceeds what earlier modules established; codes are described by meaning (access, limit), not by numerology.',
    ],
  },
]
export const capstone: Assessment = {
  id: 'm11-capstone',
  title: 'Capstone: Choose, Record, and Diagnose the Evaluation Setup',
  minutes: 15,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment. You are the evaluator on duty for a monthly scoring job that runs against a hosted model service (full simulated scenario below).',
    'Your assignment: complete the five tasks below — defend the setup choice, record the setup, and diagnose the incidents — to produce an evidence-based operations report. Each task is one scored question.',
    'Scoring: 5 tasks, 20% each, automatically scored. 80% required to pass (at least 4 of 5 correct). Score = correct tasks ÷ 5.',
    'Feedback: every task explains all options. Wrong answers name the exact earlier lesson to review; that lesson and its recall cards are added to today\'s review queue.',
  ],
  scenario: {
    label: 'SIMULATED — the organization, service, endpoint, key, region, limits, and incidents below are all invented for this exercise; nothing is real and no live service exists',
    title: 'The "ScoreRight" monthly evaluation job (simulated)',
    facts: [
      { label: 'Task', value: 'Score 12,000 product-review replies per month against a rubric; the dataset contains reviewer first names' },
      { label: 'Environment', value: 'Reliable office internet; no fieldwork; one mid-range laptop available; small but real budget' },
      { label: 'Policy (simulated)', value: 'Personal data may be processed only in the approved region and only under a reviewed contract' },
      { label: 'Recorded setup', value: 'Endpoint: eval-demo.example.invalid/v1 (simulated); deployment "grader-a" pointing to model "Kestrel-2 v3"; API key stored in the team vault; standard content filter; rate limit 600 requests/minute; region "Northland" (simulated, policy-approved)' },
      { label: 'Incident A', value: 'Monday: all 12,000 requests rejected with access-denied errors, including the saved baseline request; the vault shows the API key was regenerated on Friday' },
      { label: 'Incident B', value: 'A later batch stopped at 4,800 of 12,000 with repeated "limit reached" responses' },
      { label: 'Incident C', value: 'One afternoon, responses took minutes or failed entirely; a colleague on a different network saw the same; the provider status page showed a degraded region' },
      { label: 'Budget note', value: 'During Incident B, a usage alert fired at 80% of the month\'s estimated budget because throttled retries doubled the request count' },
    ],
  },
  questions: [
    {
      id: 'm11-capstone-t1',
      prompt: 'Task 1 (20%) — Defend the choice. Which statement correctly defends running this job on a hosted service rather than buying a powerful local machine?',
      options: [
        'The monthly 12,000-item burst is spiky usage on reliable office internet, the laptop only acts as a client, and the personal data is handled by deploying in the policy-approved region under the reviewed contract.',
        'Cloud services can never be used when personal data is present.',
        'Local machines are always cheaper, so the cloud choice cannot be defended.',
        'The provider handles all responsibilities, so no verification was needed.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Usage pattern, connectivity, hardware, and data answers all support the hosted choice with the region and contract constraints honored.',
        'Wrong. Personal data constrains the choice — region and contract must be verified — it does not automatically forbid cloud processing. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Wrong. Cost shape depends on usage pattern; a machine bought for a monthly burst idles the rest of the month, and this course makes no price claims either way. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Wrong. Shared responsibility leaves configuration, data choices, accounts, and monitoring with the team; verification is exactly the job. Review Lesson 2 — Local versus Cloud Compute and Storage.',
      ],
      reviewLessonId: 'm11-l2',
      reviewLessonIdsByOption: [[], ['m11-l2'], ['m11-l2'], ['m11-l2']],
    },
    {
      id: 'm11-capstone-t2',
      prompt: 'Task 2 (20%) — Record the setup. Which record makes next month\'s run comparable to this one?',
      options: [
        'Just the endpoint URL, since the URL is where requests go.',
        'The laptop\'s hardware specifications, since the model runs there.',
        'Endpoint; deployment name plus the model and version it points to; credential method; configuration including filter, rate limit, and region; and a saved baseline request and response.',
        'Nothing — the provider records all of it for you.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The URL alone is not enough: a deployment can be retargeted to a different model or version without the endpoint changing, and nothing about settings is captured. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Wrong. The model runs on the provider\'s infrastructure; the laptop is only a client and does not determine behavior. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Correct. The five-word setup record plus a baseline is what makes runs reproducible and reports credible.',
        'Wrong. The provider operates the service, but recording what you used for a given evaluation run is your side of shared responsibility. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
      ],
      reviewLessonId: 'm11-l3',
      reviewLessonIdsByOption: [['m11-l3'], ['m11-l3'], [], ['m11-l3']],
    },
    {
      id: 'm11-capstone-t3',
      prompt: 'Task 3 (20%) — Diagnose Incident A. What is the best-supported cause and fix?',
      options: [
        'The model was downgraded over the weekend; retrain or replace it.',
        'The job\'s quota was exhausted; request an increase.',
        'The prompts became non-compliant overnight; rewrite them.',
        'The tool is presenting the old key after Friday\'s rotation; update the stored credential and retest the saved baseline.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. A model change would not produce uniform access-denied errors, and the previously passing baseline failed identically — an access signature, not a quality signature. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. Quota exhaustion presents as limit-reached rejections partway through a batch, not access-denied on request one. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. Content problems reject specific inputs; they do not reject the baseline that passed last week. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Correct. Error type (access), timing (after the rotation), and the vault record agree; the baseline retest confirms the fix.',
      ],
      reviewLessonId: 'm11-l5',
      reviewLessonIdsByOption: [['m11-l5'], ['m11-l4'], ['m11-l3'], []],
    },
    {
      id: 'm11-capstone-t4',
      prompt: 'Task 4 (20%) — Diagnose Incident B (batch stopped at 4,800 with "limit reached"; a budget alert also fired). What is the correct reading and fix direction?',
      options: [
        'The provider had an outage; the status page is the first thing that proves it.',
        'The model got worse partway through the batch; rewrite the rubric.',
        'The deployment\'s rate limit throttled the batch, and retries doubled consumption until the budget alert fired; fix direction is a reviewed quota increase or pacing the batch, plus keeping the usage alert — not prompt changes.',
        'The laptop is too slow; buy a faster one.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. The log names a limit, and Incident C is what a regional degradation looks like; here the evidence points at the quota, and the alert confirms consumption behavior. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. A quality change would not stop a batch at a clean count with "limit reached" messages; operational evidence first. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Correct. Quota evidence plus budget alert explains both the stop and the spending; the fix addresses pacing or quota, not the model.',
        'Wrong. The laptop is only a client for a hosted service; its speed cannot cause a service-side request limit. Review Lesson 2 — Local versus Cloud Compute and Storage.',
      ],
      reviewLessonId: 'm11-l4',
      reviewLessonIdsByOption: [['m11-l4'], ['m11-l5'], [], ['m11-l2']],
    },
    {
      id: 'm11-capstone-t5',
      prompt: 'Task 5 (20%) — Write the monthly operations summary. Which sentence is correctly evidence-based?',
      options: [
        '"The AI was broken twice this month and the provider should be replaced."',
        '"Everything failed because the office internet is slow."',
        '"Delete and recreate the deployment after every failure so it stays fresh."',
        '"Month summary: Incident A = stale credential after Friday rotation (evidence: access-denied on all requests including baseline; vault timestamp), fixed by updating the key; Incident B = rate-limit throttle at 4,800 requests with retries doubling consumption (evidence: limit messages, 80% budget alert), fix direction: quota review or pacing; Incident C = provider-reported regional degradation (evidence: status page), resolved without changes; no model or prompt faults found."',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. No incident involved a model fault, and "replace the provider" is a verdict with no evidence behind it. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. The evidence names a credential, a quota, and a regional degradation — none of which is office bandwidth. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. Recreating the deployment destroys the configuration evidence and fixes none of the three observed causes. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Correct. Each incident gets a cause, evidence, and fix direction, and the model is explicitly cleared by evidence — the complete report shape from Lesson 5.',
      ],
      reviewLessonId: 'm11-l5',
      reviewLessonIdsByOption: [['m11-l5'], ['m11-l5'], ['m11-l4'], []],
    },
  ],
}
export const exam: Assessment = {
  id: 'm11-exam',
  title: 'Cloud and AI Services Basics Module Exam',
  minutes: 10,
  passMark: 80,
  description: [
    'Stage 4 — Final Project & Assessment.',
    'Format: 10 questions, 4 options each, automatically scored, score tracked. 80% required to pass (at least 8 of 10 correct). Balanced: 2 questions per lesson (Lessons 1–5). No facts beyond the five lessons are examined.',
    'Feedback: per-option explanations; wrong answers name the exact earlier lesson to review and add that lesson plus its recall cards to today\'s review queue.',
  ],
  questions: [
    {
      id: 'm11-exam-e1',
      prompt: 'Which list contains only NIST\'s five essential characteristics of cloud computing?',
      options: [
        'On-demand self-service, broad network access, resource pooling, rapid elasticity, measured service.',
        'Free tier, unlimited storage, global domination, instant setup, zero maintenance.',
        'Passwords, firewalls, antivirus, backups, encryption.',
        'Public, private, community, hybrid, measured.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. These are the five characteristics in NIST SP 800-145.',
        'Wrong. These are marketing phrases, not the standard characteristics — and cloud services are metered, not free or maintenance-free. Review Lesson 1 — Cloud Computing and AI Services.',
        'Wrong. Those are security topics, not the cloud characteristics. Review Lesson 1 — Cloud Computing and AI Services.',
        'Wrong. Public/private/community/hybrid are the four deployment models; they answer "who shares the infrastructure," not "what makes it cloud." Review Lesson 1 — Cloud Computing and AI Services.',
      ],
      reviewLessonId: 'm11-l1',
      reviewLessonIdsByOption: [[], ['m11-l1'], ['m11-l1'], ['m11-l1']],
    },
    {
      id: 'm11-exam-e2',
      prompt: 'Your team uses a finished hosted AI application over the internet and manages nothing but its own accounts and data. Which service model does this resemble?',
      options: [
        'IaaS — you manage everything above the hardware.',
        'PaaS — you deploy your own code onto a managed platform.',
        'SaaS — you simply use a finished application; the provider runs the rest.',
        'On-premises — no cloud is involved.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. IaaS leaves the operating system and software stack to you. Review Lesson 1 — Cloud Computing and AI Services.',
        'Wrong. With PaaS you would deploy your own code; here you deploy nothing. Review Lesson 1 — Cloud Computing and AI Services.',
        'Correct. Using a finished application while managing only your accounts and data is the SaaS shape — how most hosted AI tools are consumed.',
        'Wrong. A provider-operated service reached over the internet is cloud by definition. Review Lesson 1 — Cloud Computing and AI Services.',
      ],
      reviewLessonId: 'm11-l1',
      reviewLessonIdsByOption: [['m11-l1'], ['m11-l1'], [], ['m11-l1']],
    },
    {
      id: 'm11-exam-e3',
      prompt: 'Which set is the evaluator\'s five questions for choosing between local and cloud execution?',
      options: [
        'Brand, color, screen size, price, warranty.',
        'Data, hardware, connectivity, usage pattern, responsibility.',
        'CPU, GPU, RAM, storage, battery.',
        'Speed, speed, speed, speed, speed.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Shopping specs do not answer where work should run or who is responsible for it. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Correct. Data rules, local capacity, internet reliability, steady-versus-spiky demand, and who configures and monitors — the five questions.',
        'Wrong. Those are hardware specs — one input to the hardware question, not the framework. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Wrong. Speed alone ignores data rules, connectivity, cost shape, and responsibility. Review Lesson 2 — Local versus Cloud Compute and Storage.',
      ],
      reviewLessonId: 'm11-l2',
      reviewLessonIdsByOption: [['m11-l2'], [], ['m11-l2'], ['m11-l2']],
    },
    {
      id: 'm11-exam-e4',
      prompt: 'Under shared responsibility for a hosted AI service, which task is typically yours rather than the provider\'s?',
      options: [
        'Replacing failed drives in the data center.',
        'Cooling the server halls.',
        'Maintaining the physical network between regions.',
        'Configuring the deployment, choosing what data to send, and monitoring your usage and cost.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Physical hardware is the provider\'s side of the model. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Wrong. Facilities are the provider\'s responsibility. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Wrong. Backbone networking is provider infrastructure. Review Lesson 2 — Local versus Cloud Compute and Storage.',
        'Correct. Configuration, data choices, and usage monitoring stay with the customer — "in the cloud" never means "nobody manages it."',
      ],
      reviewLessonId: 'm11-l2',
      reviewLessonIdsByOption: [['m11-l2'], ['m11-l2'], ['m11-l2'], []],
    },
    {
      id: 'm11-exam-e5',
      prompt: 'Why do hosted model services use deployments?',
      options: [
        'So requests can name a configured alias — pinning model, version, capacity, and settings — instead of a raw model, letting the provider or team retarget the underlying model without changing application code.',
        'So the model trains itself on your prompts overnight.',
        'So that endpoints never need URLs.',
        'So that API keys become unnecessary in all cases.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. This is the documented purpose — and why evaluators must record the version a deployment points to on every run.',
        'Wrong. Hosted inference uses a trained model; sending prompts is not training. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Wrong. Endpoints are URLs by definition; deployments sit behind them. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Wrong. Access control is independent of the deployment layer. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
      ],
      reviewLessonId: 'm11-l3',
      reviewLessonIdsByOption: [[], ['m11-l3'], ['m11-l3'], ['m11-l3']],
    },
    {
      id: 'm11-exam-e6',
      prompt: 'Which API-key habit matches provider guidance?',
      options: [
        'Paste the key into the team chat so nobody loses it.',
        'Commit the key to the shared repository so it is versioned.',
        'Store the key in a proper secret store, never paste it into shared documents or tickets, and rotate it if exposure is suspected.',
        'Print the key and tape it to the office wall for emergencies.',
      ],
      correctIndex: 2,
      explanations: [
        'Wrong. A key grants broad access and billing; a chat message is a leak. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Wrong. Anything committed enters a history that is built to remember; a committed key must be treated as exposed and rotated. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
        'Correct. Careful storage and prompt rotation on suspicion are the documented habits; production work should prefer identity-based access.',
        'Wrong. A posted secret is a shared secret. Review Lesson 3 — Model Hosting, Inference APIs, and Service Configuration.',
      ],
      reviewLessonId: 'm11-l3',
      reviewLessonIdsByOption: [['m11-l3'], ['m11-l3'], [], ['m11-l3']],
    },
    {
      id: 'm11-exam-e7',
      prompt: 'A script bug caused your tool to send requests all night, and the run stopped at a fixed count. Which feature most likely stopped it, and why does that feature exist?',
      options: [
        'The model refused the requests because it disliked them.',
        'A quota — an assigned limit that exists to protect customers from mistaken consumption and protect shared capacity; many quotas can be raised through a reviewed request.',
        'The endpoint URL expired at midnight.',
        'The SLA deleted the account.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. Models generate content; request-count cutoffs are an operational guardrail, not a preference. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Correct. This is exactly the accident quotas are documented to prevent — the guardrail worked.',
        'Wrong. URLs are addresses; they do not expire nightly. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. An SLA is a published availability commitment, not an enforcement mechanism. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
      ],
      reviewLessonId: 'm11-l4',
      reviewLessonIdsByOption: [['m11-l4'], [], ['m11-l4'], ['m11-l4']],
    },
    {
      id: 'm11-exam-e8',
      prompt: 'A policy requires a dataset to be stored at rest within one country. What does this directly constrain?',
      options: [
        'The choice of region where the service is deployed and the data is stored.',
        'The brand of laptop the evaluator uses.',
        'The length of the prompts.',
        'The number of quick-check questions in this course.',
      ],
      correctIndex: 0,
      explanations: [
        'Correct. Data residency rules make region choice a verified decision, not an assumption.',
        'Wrong. Client hardware does not determine where a provider stores data. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. Prompt length is unrelated to storage geography. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
        'Wrong. Course design has nothing to do with data residency. Review Lesson 4 — Quotas, Cost Awareness, Regions, Reliability, and Data Handling.',
      ],
      reviewLessonId: 'm11-l4',
      reviewLessonIdsByOption: [[], ['m11-l4'], ['m11-l4'], ['m11-l4']],
    },
    {
      id: 'm11-exam-e9',
      prompt: 'After a scheduled credential rotation, every request in the nightly run is rejected with an authentication error — including the saved baseline request that passed yesterday. What is the best-supported diagnosis?',
      options: [
        'The model\'s quality regressed overnight.',
        'The dataset grew too large for the service.',
        'The region is having an outage.',
        'The tool is presenting the stale credential; update the stored value and retest the baseline.',
      ],
      correctIndex: 3,
      explanations: [
        'Wrong. Quality changes do not produce uniform authentication rejections, and the baseline failing identically is an access signature. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. Size problems present as quota or throughput symptoms, not authentication errors on request one. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. A regional outage is checked on the provider status page and would not specifically produce authentication rejections timed to a key rotation. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Correct. Error type plus rotation timing plus the baseline failure all point at the credential; the baseline retest confirms the fix.',
      ],
      reviewLessonId: 'm11-l5',
      reviewLessonIdsByOption: [['m11-l5'], ['m11-l5'], ['m11-l5'], []],
    },
    {
      id: 'm11-exam-e10',
      prompt: 'Two monthly evaluation runs should be comparable. What must be recorded for each run?',
      options: [
        'Only the final score.',
        'Endpoint; deployment name plus the model and version it points to; credential method; configuration including filter, rate limit, and region; and a saved baseline request and response.',
        'Only the provider\'s name.',
        'The weather on the day of the run.',
      ],
      correctIndex: 1,
      explanations: [
        'Wrong. A score without its setup cannot be compared, reproduced, or investigated. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Correct. The five-word setup record plus a baseline makes runs comparable — and protects you when a deployment is quietly retargeted between runs.',
        'Wrong. The provider name says nothing about deployment, version, or configuration. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
        'Wrong. Irrelevant detail is not a setup record. Review Lesson 5 — Case Study: Choose and Diagnose an AI Evaluation Setup.',
      ],
      reviewLessonId: 'm11-l5',
      reviewLessonIdsByOption: [['m11-l5'], [], ['m11-l5'], ['m11-l5']],
    },
  ],
}
