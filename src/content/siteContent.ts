export const careerEntries: CareerEntry[] = [
  {
    _id: 'career-recipeone',
    _type: 'career',
    title: 'Founder & AI Software Engineer',
    company: 'RecipeOne',
    department: '',
    team: '',
    location: 'Alma, MI',
    dateLabel: 'Jul 2025 — Jan 2026',
    startYear: 2025,
    endYear: 2026,
    kind: '0→1 SaaS build',
    impact: ['15+ entities', '30+ relational tables', '7,000+ ingredient records'],
    image: {
      src: '/profile-home.jpg',
      alt: 'RecipeOne',
    },
    description:
      'Built a multi-tenant B2B SaaS platform for institutional foodservice operations, enabling recipe planning, procurement, and inventory workflows across multi-site facilities. Designed a scalable PostgreSQL and REST API backend spanning 15+ entities and 30+ relational tables, and implemented automated unit conversion and yield pipelines across 7,000+ ingredient records to generate purchasing quantities and cost estimates.',
  },
  {
    _id: 'career-eat-pro-japan',
    _type: 'career',
    title: 'Software Engineering Intern',
    company: 'EAT PRO JAPAN',
    department: '',
    team: '',
    location: 'Tokyo, Japan',
    dateLabel: 'May 2024 — Aug 2024',
    startYear: 2024,
    endYear: 2024,
    kind: 'Software internship',
    impact: ['Backend APIs', 'Frontend features', 'Restaurant operations'],
    image: {
      src: '/profile-home.jpg',
      alt: 'EAT PRO JAPAN',
    },
    description:
      'Built and improved web features for a food service platform supporting restaurant operations and customer engagement. Developed backend APIs and frontend components that strengthened core product functionality and improved responsiveness and usability, while collaborating across product and engineering to translate requirements into production-ready features.',
  },
  {
    _id: 'career-listflowai',
    _type: 'career',
    title: 'Co-Founder & Software Engineer',
    company: 'ListFlowAI',
    department: '',
    team: '',
    location: 'Remote — Washington, D.C.',
    dateLabel: 'Oct 2023 — Apr 2025',
    startYear: 2023,
    endYear: 2025,
    kind: 'AI automation product',
    impact: ['200+ users', '5,000+ leads', '80% less manual work'],
    image: {
      src: '/profile-home.jpg',
      alt: 'ListFlowAI',
    },
    description:
      'Co-founded an AI-powered B2B SaaS automation platform used by 200+ users, processing 5,000+ inbound leads through LLM-driven enrichment, classification, and routing workflows. Architected backend services and data pipelines with Python, FastAPI, and PostgreSQL to extract structured data from emails, forms, and CRM exports, reducing manual lead processing by 80%.',
  },
  {
    _id: 'career-alma-college-ta',
    _type: 'career',
    title: 'Teaching Assistant, Tutor & Mentor',
    company: 'Alma College',
    department: 'MTH-121 / CSC-121 / CSC-122 / CSC-230 / CSC-240 / CSC-310 / CSC-420',
    team: '',
    location: 'Alma, MI',
    dateLabel: '2022 — 2025',
    startYear: 2022,
    endYear: 2025,
    kind: 'Teaching & mentorship',
    impact: ['70+ students', '7 CS/math courses', 'Hands-on debugging'],
    image: {
      src: '/profile-home.jpg',
      alt: 'Alma College',
    },
    description:
      'Mentored 70+ students across algorithms, data structures, debugging, and core computer science coursework, strengthening analytical thinking and software design skills through personalized, hands-on guidance.',
  },
];

export const educationEntries: EducationEntry[] = [];

export const researchEntries = [
  {
    _id: 'research-campus-drone-delivery-system',
    title: 'Campus Drone Delivery System',
    institution: 'Colorado State University',
    subtitle: 'Research-Based Web Simulation Project',
    dateLabel: '2024',
    location: '',
    kind: 'Simulation research',
    impact: ['18% faster delivery', '12% lower energy use', 'Interactive analytics'],
    whyItMatters:
      'The project tested how autonomous delivery decisions change under weather, demand, and routing constraints instead of assuming ideal operating conditions.',
    description:
      'Built a web-based simulation modeling autonomous drone deliveries under dynamic weather and demand, capturing realistic last-mile logistics behavior. Designed adaptive route optimization and scheduling algorithms that reduced average delivery time by 18% and energy consumption by 12% compared with baseline heuristics, and developed interactive analytics dashboards to visualize fleet performance in real time.',
  },
  {
    _id: 'research-map-pathfinding-visualizer',
    title: 'Undergraduate Research Assistant',
    institution: 'Alma College',
    subtitle: 'with Dr. Andrew Thall',
    dateLabel: '2024 — 2025',
    location: '',
    linkHref: '/pathfinding-poster-session.pdf',
    linkLabel: 'View poster',
    kind: 'Path planning research',
    impact: ['Dynamic uncertainty', 'Benchmark study', 'Poster presentation'],
    whyItMatters:
      'The work made path-planning tradeoffs visible: safer routes, faster replanning, and robustness when the map changes underneath the algorithm.',
    description:
      'Led undergraduate research on learning-augmented path planning under dynamic uncertainty, presenting the work in poster form through a benchmark-driven study of safety, efficiency, and robustness trade-offs. The project combined interactive visualization, algorithm analysis, and controlled experiments to evaluate how replanning frequency and heuristic design affect navigation performance in changing environments.',
  },
  {
    _id: 'research-senior-thesis',
    title: 'Senior Thesis',
    institution: 'Alma College',
    subtitle: 'Learning-Augmented Model Predictive Control for Human-Aware Robot Navigation',
    dateLabel: '2025',
    location: '',
    linkHref: '/senior-thesis.pdf',
    linkLabel: 'View thesis',
    kind: 'Senior thesis',
    impact: ['Model predictive control', 'Human-aware navigation', 'Uncertainty'],
    whyItMatters:
      'Human-aware navigation has to reason about people, uncertainty, and constraints at the same time. This thesis focused on methods that stay reliable beyond clean demos.',
    description:
      'Built a thesis project focused on learning-augmented model predictive control for human-aware robot navigation, examining how predictive control, uncertainty, and social navigation constraints interact in dynamic environments. The work ties together autonomy, decision-making under uncertainty, and intelligent systems with an emphasis on methods that remain reliable beyond idealized settings.',
  },
];

export const projectEntries: ProjectEntry[] = [
  {
    _id: 'project-autonomous-drone-delivery-simulation-platform',
    _type: 'project',
    name: 'Autonomous Drone Delivery Simulation Platform',
    slug: {
      _type: 'slug',
      current: 'autonomous-drone-delivery-simulation-platform',
    },
    startYear: 2025,
    kind: 'Simulation & optimization',
    description:
      'Full-stack simulation platform for autonomous drone delivery under dynamic weather and demand, built for evaluation, benchmarking, and route optimization research.',
    metrics: ['1,000+ scenarios', '18% faster delivery', '12% lower energy use'],
    whyItMatters:
      'Autonomous delivery systems have to perform under changing operational conditions, not static assumptions. This project made routing, scheduling, and environmental variability measurable.',
    tools: ['Python', 'React.js', 'Full-stack Systems', 'Simulation', 'Optimization'],
    mainImage: {
      src: '/drone-delivery-cover-v2.png',
      alt: 'Autonomous Drone Delivery Simulation Platform project cover',
      aspectRatio: 1.6,
      contain: false,
    },
    body: [
      {
        type: 'paragraph',
        text:
          'Autonomous Drone Delivery Simulation Platform is a full-stack system designed to model autonomous drone delivery under dynamic weather and demand, enabling scenario-based evaluation of delivery performance, route quality, and fleet behavior.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Key results',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Executed more than 1,000 simulated delivery scenarios for system evaluation and benchmarking.',
          'Improved delivery time by 18% through graph-based and heuristic route optimization.',
          'Reduced energy consumption by 12% across simulated fleet operations.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'What I built',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Designed and built a full-stack simulation platform for modeling autonomous drone delivery under dynamic weather and demand.',
          'Engineered route optimization and scheduling methods using graph-based and heuristic approaches.',
          'Used the platform for evaluation, experimentation, and performance benchmarking across delivery scenarios.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why this matters',
      },
      {
        type: 'paragraph',
        text:
          'Autonomous delivery systems have to perform under changing operational conditions, not static assumptions. This project focused on evaluating how routing, scheduling, and environmental variability shape efficiency and system-level performance.',
      },
    ],
  },
  {
    _id: 'project-text-to-sql-analytics-system',
    _type: 'project',
    name: 'Text-to-SQL Analytics System',
    slug: {
      _type: 'slug',
      current: 'text-to-sql-analytics-system',
    },
    startYear: 2026,
    kind: 'LLM analytics',
    description:
      'QueryMind turns plain-English questions into SQL, validates each query and streams the result as a table or chart.',
    metrics: ['Schema-aware SQL', 'Query validation', 'Automatic retries'],
    whyItMatters:
      'A plausible chart can hide a bad join. QueryMind shows the SQL alongside the result so readers can check the tables and filters behind the answer.',
    codeLink: 'https://github.com/Yassinekraiem08/nl-to-sql-analytics-system',
    tools: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'TypeScript', 'Recharts'],
    mainImage: {
      src: '/text-to-sql-cover-v2.png',
      alt: 'Text-to-SQL Analytics System project cover',
      aspectRatio: 1.6,
      contain: false,
    },
    body: [
      {
        type: 'paragraph',
        text:
          'Ask which products sold the most units and inspect the SQL, rows and chart together. QueryMind uses table relationships to help the model choose joins.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'How it works',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Read the database schema and identify relationships between tables.',
          'Validate generated SQL before execution and feed errors back into a retry.',
          'Stream the query, results and chart to the browser.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'What I built',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Built a React and TypeScript interface for asking questions and inspecting results.',
          'Used SQLAlchemy to load database metadata for schema-aware prompts.',
          'Implemented a FastAPI pipeline for SQL validation, execution and error recovery.',
          'Added tests for failed queries and retry behavior.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why this matters',
      },
      {
        type: 'paragraph',
        text:
          'The SQL makes it possible to check how the system counted, filtered and grouped records before relying on its answer.',
      },
    ],
  },
  {
    _id: 'project-rag-decision-support-system',
    _type: 'project',
    name: 'RAG Decision Support System',
    slug: {
      _type: 'slug',
      current: 'rag-decision-support-system',
    },
    startYear: 2026,
    kind: 'Retrieval systems',
    description:
      'A document search system that combines keyword and vector retrieval, reranks passages and cites sources in its answers.',
    metrics: ['50 evaluation questions', 'Hybrid search', 'Source citations'],
    whyItMatters:
      'When should a system decline to answer? I measured how often a retrieval threshold rejected questions that the documents could actually answer.',
    codeLink: 'https://github.com/Yassinekraiem08/rag-decision-support-system',
    tools: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'pgvector',
      'OpenAI API',
      'Docker',
      'GitHub Actions',
    ],
    mainImage: {
      src: '/rag-cover-v2.png',
      alt: 'RAG Decision Support System project cover',
      aspectRatio: 1.6,
      contain: false,
    },
    body: [
      {
        type: 'paragraph',
        text:
          'I built a retrieval-augmented generation pipeline and tested how a similarity threshold affects which questions reach the language model.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Retrieval threshold evaluation',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Evaluated 50 questions against a fixed document collection.',
          'The threshold blocked 7 of 10 questions labeled unanswerable and 9 of 40 labeled answerable.',
          'This evaluation measured filtering before answer generation. It did not assess whether a generated answer was factually correct.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'What I built',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Built an end-to-end RAG pipeline with document ingestion, chunking, embeddings, hybrid retrieval, and response generation.',
          'Combined keyword and pgvector search with parallel language model scoring of candidate passages.',
          'Added inline citations, retrieval score filtering and confidence estimates.',
          'Built evaluation scripts for retrieval quality, source support, latency and refusals.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why this matters',
      },
      {
        type: 'paragraph',
        text:
          'Rejecting more questions can also hide useful answers. Tracking false refusals separately makes that tradeoff visible.',
      },
    ],
  },
  {
    _id: 'project-ai-workflow-orchestrator',
    _type: 'project',
    name: 'AI Workflow Orchestrator',
    slug: {
      _type: 'slug',
      current: 'ai-workflow-orchestrator',
    },
    startYear: 2026,
    kind: 'AI automation',
    description:
      'A FastAPI service that triages tickets, emails and logs, coordinates tool calls across Celery workers and escalates uncertain decisions for review.',
    metrics: ['19/20 local runs completed', 'Retries', 'Human review'],
    whyItMatters:
      'When a tool fails, the service can retry the step, revise its plan or escalate the case. A trace shows which path it took.',
    codeLink: 'https://github.com/Yassinekraiem08/ai-workflow-orchestrator',
    demoLink: 'https://ai-workflow-orchestrator.vercel.app/',
    tools: ['Python', 'FastAPI', 'Redis', 'Celery', 'PostgreSQL', 'Docker', 'AWS ECS'],
    mainImage: {
      src: '/ai-workflow-cover-v2.png',
      alt: 'AI Workflow Orchestrator project cover',
      aspectRatio: 1.6,
      contain: false,
    },
    body: [
      {
        type: 'paragraph',
        text:
          'I built a service that classifies incoming requests, plans a sequence of tool calls and tracks execution across workers.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Local workflow evaluation',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Tested seven logs, seven emails and six support tickets on a local Docker Compose stack.',
          'Nineteen of the twenty workflows reached completed status within the timeout.',
          'Completion measures whether the workflow finished. Verifying the selected action requires a separate correctness check.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'What I built',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Designed a multi-agent execution loop that moves through classify, plan, execute, and replan stages with real-time decision updates.',
          'Implemented fault-tolerant pipelines using Celery workers, retries, and dead-letter queues.',
          'Built multi-model routing to balance cost and performance across LLM calls.',
          'Added human-in-the-loop escalation for low-confidence decisions.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why this matters',
      },
      {
        type: 'paragraph',
        text:
          'A run can finish and still choose the wrong action. Traces make it possible to inspect the decision and the tool calls behind it.',
      },
    ],
  },
  {
    _id: 'project-map-pathfinding-visualizer',
    _type: 'project',
    name: 'Map Pathfinding Visualizer',
    slug: {
      _type: 'slug',
      current: 'map-pathfinding-visualizer',
    },
    startYear: 2024,
    kind: 'Algorithm visualization',
    description:
      'Explore graph search on OpenStreetMap streets. I extended Jan Pánek’s visualizer with satellite imagery and an interactive 3D globe.',
    metrics: ['Satellite imagery', '3D globe', 'Search playback'],
    whyItMatters:
      'Try connecting Manhattan to Brooklyn. The destination may be close in a straight line, but the search has to find a bridge.',
    codeLink: 'https://github.com/Yassinekraiem08/Map-pathfinding-visualizer',
    demoLink: 'https://map-pathfinding-visualizer.vercel.app/',
    tools: ['React', 'JavaScript', 'MapLibre', 'deck.gl', 'react-globe.gl'],
    mainImage: {
      src: '/pathfinding-cover-v2.png',
      alt: 'Map Pathfinding Visualizer project cover',
      aspectRatio: 1.6,
      contain: false,
    },
    body: [
      {
        type: 'paragraph',
        text:
          'Pick a start and destination on a city map, watch the search explore nearby streets and replay the route from a different perspective.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Try the visualizer',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Choose two points in the 2D map and run A*.',
          'Keep the endpoints fixed and compare the streets explored by greedy and bidirectional search.',
          'Replay the search over satellite imagery or inspect the route on the globe.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'What I built',
      },
      {
        type: 'list',
        style: 'bullet',
        items: [
          'Extended Jan Pánek’s open-source Pathfinding project, which provides the graph and search algorithms.',
          'Added satellite imagery to the MapLibre basemap options.',
          'Rendered start and end markers and animated route segments on a 3D globe with react-globe.gl.',
          'Connected the 2D and 3D views to the same playback state.',
        ],
      },
      {
        type: 'heading',
        level: 3,
        text: 'Why this matters',
      },
      {
        type: 'paragraph',
        text:
          'The explored streets show how the search found a crossing. My separate path-planning research at Alma College examined how replanning behaves under uncertainty.',
      },
    ],
  },
];
