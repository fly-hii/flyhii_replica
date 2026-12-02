import type { TechCategory, TechnologyDetail } from "@/content/more/types";

export const TECH_CATEGORIES: TechCategory[] = [
  "Languages",
  "Frameworks",
  "Cloud",
  "Data/AI",
  "Mobile",
];

export const technologiesCatalog: TechnologyDetail[] = [
  {
    slug: "python",
    href: "/more/technologies/python",
    name: "Python",
    category: "Languages",
    seo: {
      title: "Python Engineering & AI Backend Development",
      description:
        "Production Python APIs, async data pipelines, and applied AI orchestration delivered with typed Pydantic schemas and automated testing.",
    },
    hero: {
      headline: "Python Engineering for Data Pipelines, APIs & Applied AI",
      subheading:
        "Readable, strongly typed Python services pairing asyncio concurrency with scientific computing, ETL automation, and LLM orchestration.",
    },
    whyWeUseIt: {
      summary:
        "Python remains unmatched where backend API logic intersects directly with data engineering, document OCR, and machine learning tooling.",
      strengths: [
        {
          title: "Rich Data & AI Ecosystem",
          detail: "Native compatibility across pandas, PyTorch, Hugging Face, and structured evaluation harnesses.",
        },
        {
          title: "Runtime Validation via Type Hints",
          detail: "Combining mypy/pyright static checks with Pydantic schemas catches payload drift early.",
        },
        {
          title: "Fast API Iteration",
          detail: "Clean async workers and OpenAPI generation accelerate enterprise integration middleware.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "LLM Tool & Retrieval Backends",
        detail: "Building RAG indexing pipelines, document chunkers, and bounded agent runners.",
        serviceHref: "/services/ai-development",
      },
      {
        title: "Automated ETL & Data Workers",
        detail: "Scheduled ingestion scripts normalizing external vendor feeds into warehouse tables.",
        serviceHref: "/services/ai-automation-rpa",
      },
      {
        title: "Technical R&D Prototypes",
        detail: "Benchmark suites evaluating accuracy vs. latency across model architectures.",
        serviceHref: "/services/research-innovation",
      },
    ],
    typicalProjects: [
      {
        title: "Document Parsing & Schema Reconciliation Engines",
        scope: "Hybrid OCR + structured schema extraction workflows for finance and trade teams.",
      },
      {
        title: "Asynchronous Microservices & Queue Consumers",
        scope: "Background workers processing telemetry, webhooks, and email/SMS triggers.",
      },
    ],
    faqs: [
      {
        question: "How do you prevent dynamic-typing bugs in larger Python codebases?",
        answer:
          "We enforce strict type annotations checked via CI static analysis alongside Pydantic validation boundaries on external inputs and database queries.",
      },
      {
        question: "Which Python web frameworks do you typically use?",
        answer:
          "We deploy FastAPI for high-throughput async APIs and Django when built-in admin tooling, ORM migrations, and rapid portal delivery matter most.",
      },
    ],
  },
  {
    slug: "typescript",
    href: "/more/technologies/typescript",
    name: "TypeScript",
    category: "Languages",
    seo: {
      title: "TypeScript Full-Stack Application Development",
      description:
        "End-to-end static type safety across React/Next.js frontends, Node.js APIs, and Zod-validated schemas.",
    },
    hero: {
      headline: "TypeScript for Refactor-Safe Full-Stack Delivery",
      subheading:
        "Share exact domain contracts between database queries, backend handlers, and interactive UI components without serialization surprises.",
    },
    whyWeUseIt: {
      summary:
        "TypeScript eliminates entire classes of runtime undefined-property errors while keeping onboarding fast for multi-developer web squads.",
      strengths: [
        {
          title: "Shared Frontend-Backend Types",
          detail: "API response interfaces and form Zod schemas compile against the exact same compiler pass.",
        },
        {
          title: "Confident Long-Term Refactoring",
          detail: "Strict compiler checks immediately highlight broken call sites across complex SaaS portals.",
        },
        {
          title: "Strong Tooling Ecosystem",
          detail: "Seamless support in Next.js, Node.js, Angular, and automated ESLint/Playwright pipelines.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "SaaS & Web Product Builds",
        detail: "Full-stack multi-tenant platforms sharing typed validation from form input to API.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Enterprise Admin Portals",
        detail: "Complex operational workbenches with strict role-based UI state contracts.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "B2B Analytics & Operations Consoles",
        scope: "Interactive data tables, workflow review queues, and real-time webhook dashboards.",
      },
      {
        title: "End-to-End Typed API Gateways",
        scope: "Validated aggregation layers unifying legacy SOAP/REST services for web and mobile clients.",
      },
    ],
    faqs: [
      {
        question: "Do you enforce strict TypeScript settings?",
        answer:
          "Yes—new projects enable strict mode (`noImplicitAny`, null checks) and run `tsc --noEmit` inside automated CI verification.",
      },
    ],
  },
  {
    slug: "javascript",
    href: "/more/technologies/javascript",
    name: "JavaScript",
    category: "Languages",
    seo: {
      title: "Modern JavaScript Engineering & Legacy Modernization",
      description:
        "Maintain, optimize, and gradually modernize existing ES6+ JavaScript web apps and Node.js integrations.",
    },
    hero: {
      headline: "Pragmatic JavaScript Engineering & Codebase Modernization",
      subheading:
        "Maintain critical browser and serverless workloads reliably—with clear incremental migration paths toward modern ES modules and TypeScript.",
    },
    whyWeUseIt: {
      summary:
        "Countless production web portals and cloud functions run on existing JavaScript where smart stabilization outperforms disruptive rewrites.",
      strengths: [
        {
          title: "Universal Browser & Runtime Reach",
          detail: "Runs natively across browsers, edge workers, and Node.js tooling without extra runtime translation.",
        },
        {
          title: "Gradual Typing Compatibility",
          detail: "JSDoc checks and file-by-file TypeScript adoption improve reliability without halting feature work.",
        },
        {
          title: "Lean Dependency Auditing",
          detail: "Bundle splitting and outdated package upgrades trim client payload sizes measurably.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Legacy Frontend Stabilization",
        detail: "Upgrading aging webpack builds, resolving runtime bottlenecks, and eliminating brittle globals.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Embeddable Web Widgets & Connectors",
        detail: "Lightweight client SDKs and browser integration scripts with zero dependency bloat.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Incremental ES6 to TypeScript Migrations",
        scope: "Converting critical billing and auth modules step-by-step with regression test coverage.",
      },
      {
        title: "Serverless Edge & Webhook Scripts",
        scope: "Low-overhead request signing, telemetry enrichment, and redirect routing workers.",
      },
    ],
    faqs: [
      {
        question: "Can your team stabilize an existing JavaScript codebase without forcing a full rewrite?",
        answer:
          "Yes. We stabilize builds, patch security advisories, add smoke tests, and migrate selectively where complexity causes frequent bugs.",
      },
    ],
  },
  {
    slug: "java",
    href: "/more/technologies/java",
    name: "Java",
    category: "Languages",
    seo: {
      title: "Enterprise Java Backend & Microservice Engineering",
      description:
        "Build and modernize resilient JVM services, Spring Boot APIs, and high-concurrency transaction backends with Flyhii Solutions.",
    },
    hero: {
      headline: "Enterprise Java Engineering for Durable Core Systems",
      subheading:
        "Maintainable Spring Boot services, predictable JVM performance tuning, and clean API gateways connecting core ledgers and partner systems.",
    },
    whyWeUseIt: {
      summary:
        "Long-lived banking, logistics, and manufacturing enterprises rely on Java for predictable memory management, strong concurrency primitives, and mature libraries.",
      strengths: [
        {
          title: "Battle-Tested Enterprise Libraries",
          detail: "Spring Boot, Hibernate/JPA, and mature messaging clients handle complex transactional rules reliably.",
        },
        {
          title: "Predictable JVM Observability",
          detail: "Deep heap, thread, and GC metrics make production throughput diagnostics straightforward.",
        },
        {
          title: "Long-Term Compatibility",
          detail: "LTS Java releases allow enterprise platforms to upgrade safely on multi-year schedules.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Core Transaction & API Middleware",
        detail: "Idempotent financial, inventory, and EDI integration layers on the JVM.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Cloud Containerization of Legacy J2EE",
        detail: "Refining monolithic WAR deployments into modular cloud-ready services.",
        serviceHref: "/services/cloud-devops",
      },
    ],
    typicalProjects: [
      {
        title: "Settlement & Reconciliation Microservices",
        scope: "Scheduled Spring Batch pipelines auditing high-volume ledger events cleanly.",
      },
      {
        title: "B2B Partner API Facades",
        scope: "OAuth-secured Spring Boot gateways exposing normalized REST interfaces over legacy ERPs.",
      },
    ],
    faqs: [
      {
        question: "Which Java versions do you target for new vs. legacy work?",
        answer:
          "New services target current LTS releases (Java 17/21), while maintenance engagements support smooth upgrades from Java 8/11.",
      },
    ],
  },
  {
    slug: "c-sharp",
    href: "/more/technologies/c-sharp",
    name: "C#",
    category: "Languages",
    seo: {
      title: "C# Enterprise Software & API Development",
      description:
        "Clean C# language engineering for ASP.NET Core backends, Azure workloads, and industrial/financial software.",
    },
    hero: {
      headline: "Modern C# Engineering for Strongly Typed Backends",
      subheading:
        "Combine LINQ expressiveness, async/await performance, and nullable reference safety across enterprise web APIs and Windows-to-cloud migrations.",
    },
    whyWeUseIt: {
      summary:
        "C# delivers remarkable developer productivity alongside near-native runtime performance, especially inside organizations standardized on Microsoft infrastructure.",
      strengths: [
        {
          title: "Strict Nullable & Pattern Matching Safety",
          detail: "Modern C# language features eliminate ambiguous null states and verbose boilerplate.",
        },
        {
          title: "LINQ & Typed Data Queries",
          detail: "Clear, refactorable query pipelines over SQL Server and PostgreSQL databases.",
        },
        {
          title: "Cross-Platform Linux & Container Execution",
          detail: "Compile clean microservices deploying efficiently onto Linux containers or Azure App Service.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Enterprise Line-of-Business APIs",
        detail: "Backends serving internal finance, claims, and warehouse operations.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Desktop & Framework Upgrades",
        detail: "Moving legacy WCF/WebForms logic toward clean REST APIs and modern frontends.",
        serviceHref: "/services/product-development",
      },
    ],
    typicalProjects: [
      {
        title: "ERP Inventory & Invoicing Bridges",
        scope: "Type-safe sync daemons linking accounting systems with e-commerce and EDI queues.",
      },
      {
        title: "Internal Document Workflow Backends",
        scope: "Worker services handling PDF generation, digital signature webhooks, and role approvals.",
      },
    ],
    faqs: [
      {
        question: "Do C# backends require Windows Server hosting?",
        answer:
          "No—modern .NET runs cross-platform natively on Linux containers across AWS, Azure, and GCP.",
      },
    ],
  },
  {
    slug: "cpp",
    href: "/more/technologies/cpp",
    name: "C++",
    category: "Languages",
    seo: {
      title: "C++ Systems, Edge Telemetry & Performance Engineering",
      description:
        "Deterministic memory control, native library bindings, and compute-intensive processing pipelines written in modern C++.",
    },
    hero: {
      headline: "Modern C++ for Low-Latency & Resource-Constrained Systems",
      subheading:
        "Build deterministic edge collectors, high-throughput native compute modules, and Python/Node native extensions cleanly.",
    },
    whyWeUseIt: {
      summary:
        "When garbage collection pauses, raw binary parsing overhead, or tight embedded edge memory ceilings matter, modern C++ provides direct hardware control.",
      strengths: [
        {
          title: "Deterministic Memory & Resource Lifetimes",
          detail: "RAII and smart pointers eliminate GC jitter in tight processing loops.",
        },
        {
          title: "FFI & Python/ML Interoperability",
          detail: "Accelerate hot data-processing paths wrapped cleanly via pybind11 for AI services.",
        },
        {
          title: "Embedded & Gateway Compatibility",
          detail: "Small compiled binaries run reliably on industrial IoT gateways and field appliances.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "High-Throughput Signal & Telemetry Collectors",
        detail: "Edge daemons buffering Modbus/MQTT readings reliably across intermittent links.",
        serviceHref: "/services/research-innovation",
      },
      {
        title: "Legacy Native Code Maintenance",
        detail: "Sanitizer auditing, memory leak fixes, and modern C++17/20 build stabilization.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Industrial Sensor Protocol Parsers",
        scope: "Low-footprint Linux edge agents forwarding compressed telemetry batches cleanly.",
      },
      {
        title: "Custom Native Compute Accelerators",
        scope: "Optimizing geometric or timeseries aggregation kernels invoked from web backends.",
      },
    ],
    faqs: [
      {
        question: "How do you assure memory safety in C++ deliverables?",
        answer:
          "We enforce modern RAII idioms, zero manual `new`/`delete`, clang-tidy rules, and AddressSanitizer/UBSan test passes in CI.",
      },
    ],
  },
  {
    slug: "go",
    href: "/more/technologies/go",
    name: "Go (Golang)",
    category: "Languages",
    seo: {
      title: "Go (Golang) Microservices, APIs & Cloud Tooling",
      description:
        "Fast-compiling, low-memory Go API gateways, webhook workers, and distributed concurrency utilities engineered by Flyhii Solutions.",
    },
    hero: {
      headline: "Go (Golang) for Fast, Low-Footprint Cloud Services",
      subheading:
        "Static single-binary services delivering predictable concurrency, tiny container images, and straightforward maintenance.",
    },
    whyWeUseIt: {
      summary:
        "Go excels for network-heavy microservices, telemetry ingestion collectors, and internal DevOps CLIs where cold-start speed and memory footprint matter.",
      strengths: [
        {
          title: "Native Goroutine Concurrency",
          detail: "Handle thousands of concurrent webhook deliveries and socket connections calmly.",
        },
        {
          title: "Tiny Single-Binary Deployments",
          detail: "Distroless container images under 30 MB speed up CI builds and horizontal scaling.",
        },
        {
          title: "Conservative Syntax & Readability",
          detail: "Any backend engineer can read Go control flow cleanly months after initial ship.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "High-Volume Ingestion APIs",
        detail: "Stateless HTTP/gRPC endpoints authenticating and queuing fleet or IoT pings.",
        serviceHref: "/services/cloud-devops",
      },
      {
        title: "Rate-Limited Integration Proxies",
        detail: "Resilient API relays managing downstream vendor quotas and clean retries.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Telemetry Webhook Receivers & Fan-Out Workers",
        scope: "Go HTTP/Kafka services filtering device readings into time-series SQL tables.",
      },
      {
        title: "Internal Deployment & Migration CLIs",
        scope: "Cross-platform command utilities automating database seeding and environment health checks.",
      },
    ],
    faqs: [
      {
        question: "When should we choose Go instead of Python or Node.js?",
        answer:
          "Go shines for CPU/network concurrency proxies, ingestion collectors, and cost-sensitive containers, whereas Python leads in ML libraries and Node/TS pairs directly with Next.js frontends.",
      },
    ],
  },
  {
    slug: "php",
    href: "/more/technologies/php",
    name: "PHP",
    category: "Languages",
    seo: {
      title: "Modern PHP & Laravel Maintenance & Modernization",
      description:
        "Support, secure, and incrementally upgrade PHP 8+ and Laravel web portals and e-commerce backends cleanly.",
    },
    hero: {
      headline: "Reliable PHP 8 Engineering & Legacy Portal Upgrades",
      subheading:
        "Upgrade mission-critical PHP applications to supported PHP 8.x runtimes, patch security edges, and connect clean APIs for modern frontends.",
    },
    whyWeUseIt: {
      summary:
        "Many profitable commerce catalogs, booking desks, and B2B portals run on PHP/Laravel; thoughtful modernization preserves stability while removing technical debt.",
      strengths: [
        {
          title: "Modern PHP 8 Typing & Performance",
          detail: "Typed properties, enums, and OPcache make PHP 8.x remarkably fast and predictable.",
        },
        {
          title: "Mature Laravel Ecosystem",
          detail: "Clean queue workers, Eloquent migrations, and Blade/Inertia integration.",
        },
        {
          title: "Pragmatic Evolution Over Costly Rewrites",
          detail: "Expose JSON APIs cleanly so React/Next.js features bolt onto proven billing cores.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "PHP 7-to-8 Security & Version Upgrades",
        detail: "Automated Rector/static-analysis remediation bringing EOL apps back into support.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Custom Portal & Commerce Extensions",
        detail: "Shipping integrations, GST invoicing adapters, and vendor admin workflows.",
        serviceHref: "/services/product-development",
      },
    ],
    typicalProjects: [
      {
        title: "Headless API Extraction From Monoliths",
        scope: "Separating customer storefront UI cleanly from existing PHP order fulfillment logic.",
      },
      {
        title: "Query Optimization & Queue Offloading",
        scope: "Moving slow invoice PDF/email tasks out of synchronous request threads into queues.",
      },
    ],
    faqs: [
      {
        question: "Can you add AI features into an existing Laravel or PHP portal?",
        answer:
          "Yes—we integrate lightweight Python or API-backed AI endpoints cleanly via authenticated webhooks and job queues without replacing your core PHP database.",
      },
    ],
  },
  {
    slug: "ruby",
    href: "/more/technologies/ruby",
    name: "Ruby",
    category: "Languages",
    seo: {
      title: "Ruby & Rails Engineering, Upgrades & SaaS Maintenance",
      description:
        "Maintain, upgrade, and extend Ruby on Rails SaaS applications with clean RSpec coverage and background job tuning.",
    },
    hero: {
      headline: "Ruby & Rails Engineering for Mature SaaS Codebases",
      subheading:
        "Keep Ruby on Rails SaaS platforms fast, upgraded on supported versions, and cleanly integrated with modern AI and React interfaces.",
    },
    whyWeUseIt: {
      summary:
        "Ruby on Rails remains a favorite for rapid CRUD SaaS domains where clear convention-over-configuration speeds up multi-year feature iteration.",
      strengths: [
        {
          title: "Expressive Domain Modeling",
          detail: "ActiveRecord validations and service objects keep business rules concise and readable.",
        },
        {
          title: "Predictable Background Processing",
          detail: "Sidekiq/ActiveJob patterns stabilize billing webhooks, imports, and scheduled digests.",
        },
        {
          title: "Seamless API Mode Pairing",
          detail: "Serve JSON endpoints alongside modern TypeScript portals or AI assistants.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Rails Version & Dependency Upgrades",
        detail: "Methodical upgrades across Rails releases backed by automated integration specs.",
        serviceHref: "/services/product-development",
      },
      {
        title: "PostgreSQL & Sidekiq Performance Tuning",
        detail: "Resolving N+1 queries and queue contention in growing SaaS tenants.",
        serviceHref: "/services/cloud-devops",
      },
    ],
    typicalProjects: [
      {
        title: "Multi-Tenant SaaS Feature Expansion",
        scope: "Role permissions, billing upgrades, and export pipelines inside existing Rails apps.",
      },
      {
        title: "AI Document Workflows Connected to Rails",
        scope: "Sidekiq workers dispatching document uploads cleanly to Python AI microservices.",
      },
    ],
    faqs: [
      {
        question: "Do you take over maintenance on existing Ruby on Rails platforms?",
        answer:
          "Yes—we audit gem dependencies, verify test coverage, stabilize deployments, and ship prioritized product sprints.",
      },
    ],
  },
  {
    slug: "nextjs",
    href: "/more/technologies/nextjs",
    name: "Next.js",
    category: "Frameworks",
    seo: {
      title: "Next.js App Router, SSR & Full-Stack Web Engineering",
      description:
        "SEO-ready, accessible, fast Next.js App Router marketing sites, customer portals, and AI interfaces built with React 19 and TypeScript.",
    },
    hero: {
      headline: "Next.js App Router for Fast, SEO-Strong Web Platforms",
      subheading:
        "Server-rendered routes, edge OG metadata, TypeScript route handlers, and accessible responsive interfaces built with strict performance discipline.",
    },
    whyWeUseIt: {
      summary:
        "This website itself runs on Next.js App Router—chosen because static generation, per-route SEO metadata, image optimization, and full-stack TypeScript endpoints live coherently in one architecture.",
      strengths: [
        {
          title: "Server Components & Streaming Speed",
          detail: "Ship lean client JS bundles by keeping data fetching and markdown rendering on the server.",
        },
        {
          title: "First-Class Metadata, Sitemap & Structured Data",
          detail: "Built-in `Metadata` API, canonical links, dynamic OG routes, and clean Core Web Vitals.",
        },
        {
          title: "Built-In Validated API Routes",
          detail: "Zero-config `/api/*` handlers paired cleanly with Zod validation schemas.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Corporate & Product Web Platforms",
        detail: "Multi-page SEO-tuned applications passing accessibility and mobile-first audits.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Streaming AI Workbenches",
        detail: "Interactive document viewers and agent dashboards backed by server route proxies.",
        serviceHref: "/services/ai-development",
      },
    ],
    typicalProjects: [
      {
        title: "B2B SaaS Customer Portals",
        scope: "Authenticated dashboards combining SSR initial loads with interactive client filtering.",
      },
      {
        title: "Dynamic Multi-Page Marketing & Solution Hubs",
        scope: "Static-generated `[slug]` routes driven from structured TypeScript content modules.",
      },
    ],
    faqs: [
      {
        question: "Why choose Next.js over a pure client-side React SPA?",
        answer:
          "Server rendering delivers instant first-paint HTML, accurate search-engine indexing per page, and zero-flash social metadata without maintaining a separate SSR server.",
      },
    ],
  },
  {
    slug: "react",
    href: "/more/technologies/react",
    name: "React",
    category: "Frameworks",
    seo: {
      title: "React Component Architecture & Web Application Engineering",
      description:
        "Accessible design systems, complex interactive dashboards, and maintainable React + TypeScript interfaces engineered by Flyhii Solutions.",
    },
    hero: {
      headline: "Accessible, Composable React Interfaces at Scale",
      subheading:
        "Reusable UI component libraries, keyboard-accessible dialogs, and predictable client state across complex B2B workflows.",
    },
    whyWeUseIt: {
      summary:
        "React's declarative component model makes building dense multi-step wizards, filterable data tables, and responsive design systems cleanly repeatable.",
      strengths: [
        {
          title: "Design System Consistency",
          detail: "Shared Tailwind token primitives eliminate inconsistent button, modal, and form styles.",
        },
        {
          title: "Accessible Interactive Controls",
          detail: "Proper focus traps, ARIA state wiring, and reduced-motion Framer Motion transitions.",
        },
        {
          title: "Seamless Framework Portability",
          detail: "Powers Next.js SSR portals, Vite embedded widgets, and React Native clients cleanly.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Component Libraries & UI Rebuilds",
        detail: "Replacing inconsistent jQuery or scattered scripts with accessible React design tokens.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Reviewer & Triage Workbenches",
        detail: "Split-screen document inspection UIs for legal, recruitment, and claims teams.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Real-Time Telemetry & Operations Consoles",
        scope: "Filterable fleet/energy state views prioritizing zero layout shift and fast updates.",
      },
      {
        title: "Multi-Step Onboarding & Quote Flows",
        scope: "Schema-validated client forms handling resume uploads, autosave state, and error summaries.",
      },
    ],
    faqs: [
      {
        question: "How do you prevent slow re-renders on complex data screens?",
        answer:
          "We co-locate state close to interactive leaves, paginate large tables cleanly, and keep expensive calculations out of top-level layout providers.",
      },
    ],
  },
  {
    slug: "angular",
    href: "/more/technologies/angular",
    name: "Angular",
    category: "Frameworks",
    seo: {
      title: "Angular Enterprise Portal Development & Upgrades",
      description:
        "Build and modernize large-scale Angular enterprise consoles with RxJS, TypeScript, and clean modular architecture.",
    },
    hero: {
      headline: "Angular Engineering for Structured Enterprise Workbenches",
      subheading:
        "Opinionated TypeScript modules, reactive RxJS forms, and disciplined multi-team conventions across internal enterprise software.",
    },
    whyWeUseIt: {
      summary:
        "Many banking, insurance, and internal operations portals standardize on Angular because its batteries-included DI container, router, and forms scale smoothly across large teams.",
      strengths: [
        {
          title: "Strong Architectural Opinionation",
          detail: "Built-in dependency injection, CLI scaffolding, and standardized RxJS observables reduce architectural drift.",
        },
        {
          title: "Complex Reactive Form Pipelines",
          detail: "Well-suited for financial applications and multi-tab insurance underwriting forms.",
        },
        {
          title: "Structured Version Upgrades",
          detail: "`ng update` schematics and standalone components modernize older Angular portals cleanly.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Enterprise Admin & Policy Portals",
        detail: "Permission-gated workbenches connected to Java/.NET REST microservices.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Angular Version Migrations",
        detail: "Stepping legacy Angular apps safely onto modern standalone & Signals releases.",
        serviceHref: "/services/product-development",
      },
    ],
    typicalProjects: [
      {
        title: "Maker-Checker Approval Backoffices",
        scope: "Auditable queue screens handling multi-tier banking and insurance record approvals.",
      },
      {
        title: "Shared Internal UI Kit Modules",
        scope: "Accessible corporate themes wrapping tables, date pickers, and validation alerts.",
      },
    ],
    faqs: [
      {
        question: "Can you maintain or upgrade an older Angular codebase?",
        answer:
          "Yes—we perform staged upgrades version by version, update deprecated RxJS operators, and introduce strict template typechecking cleanly.",
      },
    ],
  },
  {
    slug: "vue",
    href: "/more/technologies/vue",
    name: "Vue.js",
    category: "Frameworks",
    seo: {
      title: "Vue.js & Nuxt Frontend Engineering",
      description:
        "Clean Composition API interfaces, Nuxt web apps, and progressive upgrades inside existing Laravel or Python backends.",
    },
    hero: {
      headline: "Vue.js for Crisp, Approachable Interactive Web Apps",
      subheading:
        "TypeScript Composition API components delivering lightweight client portals and seamless incremental upgrades inside existing server apps.",
    },
    whyWeUseIt: {
      summary:
        "Vue strikes an ideal balance of clean Single-File Component ergonomics, fine-grained reactivity, and zero friction when embedded in existing Django or Laravel portals.",
      strengths: [
        {
          title: "Ergonomic Composition API & Pinia",
          detail: "Clean `<script setup lang=\"ts\">` blocks make state and lifecycle logic readable at a glance.",
        },
        {
          title: "Progressive Embedding",
          detail: "Mount interactive Vue islands cleanly onto legacy server-rendered templates or run standalone SPAs/Nuxt.",
        },
        {
          title: "Fast Developer Ramp-Up",
          detail: "Teams pick up template syntax and scoped styling quickly with minimal boilerplate.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Customer & Partner Portals",
        detail: "Fast self-service booking, order tracking, and dashboard applications.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Interactive Dashboard Extensions",
        detail: "Drop-in Vue 3 scheduling/filtering tools inside existing PHP or Django stacks.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Hospitality & Travel Booking Frontends",
        scope: "Responsive room/itinerary selectors with real-time availability state.",
      },
      {
        title: "Vue 2 to Vue 3 Composition Migrations",
        scope: "Modernizing EOL Vue 2 builds onto Vue 3 + Vite with Pinia stores.",
      },
    ],
    faqs: [
      {
        question: "Do you build with Vue 3 TypeScript and Vite?",
        answer:
          "Yes—new Vue builds standardize on Vue 3 `<script setup>`, TypeScript, Pinia state, and Vite bundling.",
      },
    ],
  },
  {
    slug: "django",
    href: "/more/technologies/django",
    name: "Django",
    category: "Frameworks",
    seo: {
      title: "Django Web Platforms & Python Backend APIs",
      description:
        "Rapid, security-hardened Django and Django REST Framework systems backed by PostgreSQL migrations and admin workflows.",
    },
    hero: {
      headline: "Django for Secure, Database-First Python Platforms",
      subheading:
        "Accelerate B2B SaaS, operational backends, and AI management consoles using Django's mature ORM, admin controls, and CSRF/auth safeguards.",
    },
    whyWeUseIt: {
      summary:
        "When data models, relational reporting, staff back-office operations, and Python AI pipelines live together, Django saves months of custom plumbing safely.",
      strengths: [
        {
          title: "Battle-Hardened Security Defaults",
          detail: "Built-in ORM parameterization, CSRF protection, and session/auth hashing reduce common vulnerabilities.",
        },
        {
          title: "Reliable Schema Migrations & Admin",
          detail: "Manage structured master data and customer support inspection screens without building internal CRUD twice.",
        },
        {
          title: "Native Python AI Compatibility",
          detail: "Invoke Python evaluation scripts, Celery workers, and retrieval indexes directly inside shared environments.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "B2B SaaS & Operations Backends",
        detail: "Django REST Framework / Ninja APIs paired seamlessly with Next.js or React frontends.",
        serviceHref: "/services/product-development",
      },
      {
        title: "AI Control Planes & Prompt Registries",
        detail: "Admin consoles for tuning eval datasets, audit logs, and role permissions.",
        serviceHref: "/services/ai-development",
      },
    ],
    typicalProjects: [
      {
        title: "Compliance & Claims Intake Backends",
        scope: "PostgreSQL-backed workflow states, Celery OCR queues, and granular staff permissions.",
      },
      {
        title: "SaaS Multi-Tenant Platforms",
        scope: "Organization scoping, billing webhooks, and automated reporting exports.",
      },
    ],
    faqs: [
      {
        question: "Can Django pair cleanly with a modern Next.js frontend?",
        answer:
          "Yes—using Django as the typed domain API and admin backbone behind a decoupled Next.js frontend is one of our favorite architectures.",
      },
    ],
  },
  {
    slug: "dotnet",
    href: "/more/technologies/dotnet",
    name: ".NET",
    category: "Frameworks",
    seo: {
      title: ".NET Core Enterprise APIs & Azure Engineering",
      description:
        "Modern ASP.NET Core services, Entity Framework Core optimization, and .NET Framework-to-.NET 8 migrations.",
    },
    hero: {
      headline: ".NET 8 & ASP.NET Core for High-Throughput Enterprise APIs",
      subheading:
        "Deliver Microsoft-aligned enterprise backends featuring minimal APIs, Worker Services, clean dependency injection, and Linux cloud portability.",
    },
    whyWeUseIt: {
      summary:
        "Modern .NET gives enterprise IT teams remarkable runtime speed, rich Visual Studio/Rider tooling, and first-class integration with Microsoft Azure and SQL Server.",
      strengths: [
        {
          title: "First-Class Performance & Minimal APIs",
          detail: "Kestrel and System.Text.Json source generators deliver exceptional throughput per core.",
        },
        {
          title: "Native Azure & Active Directory Integration",
          detail: "Clean Entra ID/SSO authentication, Key Vault configuration, and Service Bus messaging.",
        },
        {
          title: "Seamless Legacy Modernization Path",
          detail: "Incrementally strangle legacy .NET Framework 4.x apps into modern cross-platform .NET LTS services.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Enterprise System Modernization",
        detail: "Upgrading legacy ASP.NET MVC/WCF services toward clean .NET 8 architectures.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Azure Cloud Native Services",
        detail: "Deploying containerized .NET microservices and Azure Functions cleanly.",
        serviceHref: "/services/cloud-devops",
      },
    ],
    typicalProjects: [
      {
        title: "Insurance Policy & Claims Integration Bus",
        scope: "ASP.NET Core REST adapters coordinating legacy SQL Server policy ledgers.",
      },
      {
        title: "Telemetry Ingestion Worker Pools",
        scope: "Long-running BackgroundService consumers feeding Azure Blob and Timescale stores.",
      },
    ],
    faqs: [
      {
        question: "Do you handle migrations from .NET Framework 4.x to .NET 8?",
        answer:
          "Yes—we audit third-party dependencies, introduce API compatibility layers where needed, and transition modules incrementally without operational downtime.",
      },
    ],
  },
  {
    slug: "nodejs",
    href: "/more/technologies/nodejs",
    name: "Node.js",
    category: "Frameworks",
    seo: {
      title: "Node.js TypeScript Backends & API Middleware",
      description:
        "Non-blocking Node.js microservices, webhook processors, real-time sockets, and BFF APIs written in strict TypeScript.",
    },
    hero: {
      headline: "Node.js for Unified TypeScript APIs & Real-Time Gateways",
      subheading:
        "Share TypeScript validation schemas directly between web frontends and non-blocking Node.js event loops for fast BFF layers and webhook hubs.",
    },
    whyWeUseIt: {
      summary:
        "Node.js removes language context-switching across web squads, powering BFF aggregation APIs, streaming proxies, and webhook workers with clean TypeScript safety.",
      strengths: [
        {
          title: "I/O-Bound Event Loop Efficiency",
          detail: "Aggregates downstream REST/gRPC APIs, Redis caches, and SSE AI streams cleanly.",
        },
        {
          title: "Shared Validation Libraries",
          detail: "Run identical Zod schemas on client browsers and Node.js backend endpoints.",
        },
        {
          title: "Rich Integration SDKs",
          detail: "Official, well-maintained TypeScript SDKs for Stripe, Resend, AWS, and telephony APIs.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Backend-for-Frontend (BFF) APIs",
        detail: "Tailored aggregation gateways shaping responses cleanly for Next.js and mobile apps.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Webhook & Event Processing",
        detail: "Signature-verified ingestion queues driving real-time notifications and CRM updates.",
        serviceHref: "/services/ai-automation-rpa",
      },
    ],
    typicalProjects: [
      {
        title: "Conversational Voice/Chat Proxy Gateways",
        scope: "Low-latency WebSocket and Server-Sent Events relays with rate limiting.",
      },
      {
        title: "Multi-Provider SaaS Integration Hubs",
        scope: "OAuth token rotation, pagination handling, and retry queues connecting third-party SaaS apps.",
      },
    ],
    faqs: [
      {
        question: "Do you handle CPU-heavy tasks inside Node.js?",
        answer:
          "For heavy OCR, ML inference, or massive spreadsheets, we offload work over queues to dedicated Python or Go workers so Node's HTTP event loop stays responsive.",
      },
    ],
  },
  {
    slug: "aws",
    href: "/more/technologies/aws",
    name: "AWS",
    category: "Cloud",
    seo: {
      title: "Amazon Web Services (AWS) Architecture & DevOps",
      description:
        "Well-architected AWS VPC networks, ECS/Lambda compute, RDS databases, S3 encryption, and least-privilege IAM governance.",
    },
    hero: {
      headline: "AWS Cloud Engineering Focused on Clarity & Cost Control",
      subheading:
        "Design reproducible VPC topologies, ECS/Lambda workloads, managed RDS backups, and clean CI/CD release pipelines inside your AWS account.",
    },
    whyWeUseIt: {
      summary:
        "AWS offers unmatched breadth across managed databases, private networking, Bedrock/AI hosting options, and regional availability in India (`ap-south-1`, `ap-south-2`).",
      strengths: [
        {
          title: "Local Indian Regions (Mumbai & Hyderabad)",
          detail: "Low-latency domestic hosting aligned cleanly with Indian data residency expectations.",
        },
        {
          title: "Right-Sized Compute Spectrum",
          detail: "Combine simple Fargate/App Runner containers with event-driven Lambda without unnecessary cluster overhead.",
        },
        {
          title: "Mature Security Primitives",
          detail: "Private VPC endpoints, KMS envelope encryption, Secrets Manager, and CloudTrail auditing.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Infrastructure-as-Code & CI/CD Setup",
        detail: "Declarative Terraform/CDK stacks with isolated staging and production accounts.",
        serviceHref: "/services/cloud-devops",
      },
      {
        title: "Private Cloud AI Deployments",
        detail: "Hosting retrieval stores and inference gateways cleanly inside locked-down VPCs.",
        serviceHref: "/services/ai-development",
      },
    ],
    typicalProjects: [
      {
        title: "Production Landing Zones & FinOps Cleanup",
        scope: "Splitting staging from production, enforcing tag hygiene, and cutting idle EBS/EC2 waste.",
      },
      {
        title: "Zero-Downtime RDS & Container Migrations",
        scope: "Moving fragile single-EC2 setups into multi-AZ managed RDS and auto-scaled ECS tasks.",
      },
    ],
    faqs: [
      {
        question: "Do you set everything up directly inside our own AWS Organization?",
        answer:
          "Yes—you always retain root account billing and repository ownership of all Terraform/CDK definitions.",
      },
    ],
  },
  {
    slug: "azure",
    href: "/more/technologies/azure",
    name: "Microsoft Azure",
    category: "Cloud",
    seo: {
      title: "Microsoft Azure Architecture, Entra ID & Enterprise DevOps",
      description:
        "Deploy .NET, Python, and AI systems cleanly on Azure Container Apps, AKS, Azure SQL, and private Entra ID networks.",
    },
    hero: {
      headline: "Microsoft Azure Cloud Engineering for Enterprise Alignment",
      subheading:
        "Integrate seamlessly with Entra ID authentication, Azure SQL, Container Apps, and private network endpoints inside Microsoft enterprise tenants.",
    },
    whyWeUseIt: {
      summary:
        "Enterprises already invested in Microsoft 365, Power BI, and Active Directory unlock smooth identity federation and consolidated billing on Azure.",
      strengths: [
        {
          title: "Seamless Entra ID & RBAC Integration",
          detail: "Corporate single sign-on and Managed Identities eliminate hard-coded API keys cleanly.",
        },
        {
          title: "Managed Data & BI Synergy",
          detail: "Smooth pipelines connecting Azure Data Factory, Azure SQL, and enterprise Power BI workspaces.",
        },
        {
          title: "Pragmatic App Hosting",
          detail: "Azure Container Apps and App Service scale Python, Node, and .NET workloads without raw VM toil.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Azure Migrations & Landing Zones",
        detail: "VNet isolation, Bicep/Terraform provisioning, and Azure DevOps / GitHub Actions pipelines.",
        serviceHref: "/services/cloud-devops",
      },
      {
        title: ".NET & Power BI Integration Hubs",
        detail: "Unifying ERP feeds into clean reporting marts inside Azure SQL.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Entra ID SSO Portal Implementations",
        scope: "Securing internal logistics and finance consoles via Microsoft conditional access policies.",
      },
      {
        title: "Private VNet Document Processing Pipelines",
        scope: "Blob storage triggers processing confidential invoices behind Azure Private Link.",
      },
    ],
    faqs: [
      {
        question: "Can you deploy via Bicep or Terraform inside existing Azure subscriptions?",
        answer:
          "Yes—we adapt to whichever IaC standard and approval workflow your corporate cloud governance team uses.",
      },
    ],
  },
  {
    slug: "gcp",
    href: "/more/technologies/gcp",
    name: "Google Cloud Platform (GCP)",
    category: "Cloud",
    seo: {
      title: "Google Cloud (GCP) Engineering, Cloud Run & Data Warehouses",
      description:
        "Deploy serverless containers on Cloud Run, analytics pipelines on BigQuery, and scalable Vertex/ML workflows on Google Cloud.",
    },
    hero: {
      headline: "Google Cloud (GCP) for Containers & High-Scale Analytics",
      subheading:
        "Combine zero-maintenance Cloud Run scaling, BigQuery warehousing, and clean Pub/Sub eventing with disciplined IAM controls.",
    },
    whyWeUseIt: {
      summary:
        "GCP excels for data-centric startups and analytics platforms thanks to BigQuery's SQL speed, clean global networking, and effortless serverless container scaling on Cloud Run.",
      strengths: [
        {
          title: "Cloud Run Container Simplicity",
          detail: "Run custom Next.js, Go, or Python containers with scale-to-zero economics and fast rollbacks.",
        },
        {
          title: "BigQuery Analytical Velocity",
          detail: "Analyze billions of event telemetry and commerce rows cleanly using standard SQL.",
        },
        {
          title: "Clean Pub/Sub Event Routing",
          detail: "Decouple ingestion pipelines cleanly with durable dead-letter queues.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Data Warehouse & Telemetry Platforms",
        detail: "Cloud Run + Pub/Sub + BigQuery pipelines feeding dashboards and ML notebooks.",
        serviceHref: "/services/cloud-devops",
      },
      {
        title: "Serverless Full-Stack App Hosting",
        detail: "Managed Cloud SQL, Artifact Registry, and GitHub Workload Identity Federation deploys.",
        serviceHref: "/services/product-development",
      },
    ],
    typicalProjects: [
      {
        title: "Energy & Fleet Event Ingestion Pipelines",
        scope: "Pub/Sub collectors partitioning real-time time-series readings directly into BigQuery.",
      },
      {
        title: "Cloud Run Microservice Deployments",
        scope: "Containerized APIs authenticating cleanly with Secret Manager and Cloud SQL Unix sockets.",
      },
    ],
    faqs: [
      {
        question: "When is Cloud Run preferable to GKE Kubernetes?",
        answer:
          "Most stateless web APIs and workers run far cheaper and with far less maintenance overhead on Cloud Run—reserving GKE only for custom GPU or stateful pod requirements.",
      },
    ],
  },
  {
    slug: "salesforce",
    href: "/more/technologies/salesforce",
    name: "Salesforce",
    category: "Cloud",
    seo: {
      title: "Salesforce Integration, Custom Portals & Automation",
      description:
        "Connect Salesforce CRM objects reliably with ERP systems, billing databases, and AI triage workflows via clean API integrations.",
    },
    hero: {
      headline: "Salesforce Integrations & Custom Portal Extensions",
      subheading:
        "Keep Salesforce CRM aligned with your ERP, billing ledger, and support desks—without manual CSV uploads or brittle point-to-point webhooks.",
    },
    whyWeUseIt: {
      summary:
        "Commercial revenue teams live inside Salesforce, yet order status, credit limits, and telemetry data sit outside in custom software and SQL warehouses.",
      strengths: [
        {
          title: "Clean Bidirectional API & Bulk Syncs",
          detail: "Sync accounts, opportunities, and custom objects cleanly respecting Salesforce API governor limits.",
        },
        {
          title: "AI Call & Ticket Enrichment",
          detail: "Write structured support triage notes and lead summaries cleanly onto Case/Lead records.",
        },
        {
          title: "External Portal Cost Control",
          detail: "Build custom Next.js partner/customer portals backed cleanly by synced subsets of CRM data.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "ERP-to-Salesforce Middleware",
        detail: "Reliable reconciliation pipelines syncing invoices, stock status, and renewals cleanly.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "CRM Intake & Triage Automation",
        detail: "Normalizing inbound emails, forms, and voice summaries directly into structured CRM fields.",
        serviceHref: "/services/ai-automation-rpa",
      },
    ],
    typicalProjects: [
      {
        title: "Custom Quote-to-Cash Sync Middleware",
        scope: "Validating Opportunity handoffs cleanly into finance invoicing tables.",
      },
      {
        title: "Customer Onboarding Status Portals",
        scope: "Lightweight web portals updating Salesforce milestones cleanly without heavy license sprawl.",
      },
    ],
    faqs: [
      {
        question: "How do you avoid hitting Salesforce daily API rate limits during syncs?",
        answer:
          "We batch updates cleanly via Bulk API 2.0 or Composite requests, filter unchanged records via content hashes, and trigger incremental event syncs.",
      },
    ],
  },
  {
    slug: "machine-learning",
    href: "/more/technologies/machine-learning",
    name: "Machine Learning",
    category: "Data/AI",
    seo: {
      title: "Applied Machine Learning, NLP & Forecasting Engineering",
      description:
        "Build, evaluate, and serve tabular ML models, document classifiers, and anomaly detectors transparently in production.",
    },
    hero: {
      headline: "Applied Machine Learning Backed by Honest Evaluation",
      subheading:
        "Go beyond generic chatbots—build tabular forecasting, anomaly scoring, hybrid search, and domain classification systems calibrated against real test baselines.",
    },
    whyWeUseIt: {
      summary:
        "Not every prediction problem needs an expensive generative LLM; classical gradient boosting, calibrated embeddings, and lightweight classifiers are often faster, cheaper, and easier to audit.",
      strengths: [
        {
          title: "Right Tool for the Signal",
          detail: "Pair deterministic thresholds, gradient-boosted trees, or transformer classifiers cleanly to your latency budget.",
        },
        {
          title: "Leak-Free Evaluation Discipline",
          detail: "Strict temporal train/validation splits measure real generalization instead of leaked test scores.",
        },
        {
          title: "Explainable Predictions",
          detail: "Surface feature importance and confidence intervals alongside automated flags.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Custom Classification & Anomaly Systems",
        detail: "Detecting telemetry baseload drift, claims sorting tags, and invoice exceptions.",
        serviceHref: "/services/ai-development",
      },
      {
        title: "R&D Benchmark & Feasibility Studies",
        detail: "Testing baseline heuristics against fine-tuned models on representative sample sets.",
        serviceHref: "/services/research-innovation",
      },
    ],
    typicalProjects: [
      {
        title: "Time-Series Meter & Fleet Anomaly Models",
        scope: "Seasonal baseline comparison separating sensor disconnects from genuine operational faults.",
      },
      {
        title: "Domain Document Triage Pipelines",
        scope: "Low-latency multi-label routing ahead of heavy extraction steps.",
      },
    ],
    faqs: [
      {
        question: "How much historical data is needed before training a custom ML model?",
        answer:
          "We inspect data cleanliness and label volume in week one; where labeled data is scarce, we start with deterministic rules or zero-shot/few-shot baselines transparently.",
      },
    ],
  },
  {
    slug: "power-bi",
    href: "/more/technologies/power-bi",
    name: "Power BI",
    category: "Data/AI",
    seo: {
      title: "Power BI Data Modeling, DAX & Automated ETL Reporting",
      description:
        "Clean star-schema warehouses, verifiable DAX metrics, and automated refresh pipelines eliminating manual spreadsheet reporting.",
    },
    hero: {
      headline: "Power BI Executive Reporting Without Broken Spreadsheets",
      subheading:
        "Replace fragile VLOOKUP chains with clean SQL star schemas, audited DAX calculations, and row-level security governance.",
    },
    whyWeUseIt: {
      summary:
        "Dashboards only earn executive trust when the underlying data pipelines validate schema drift and reconcile back to operational ledgers cleanly.",
      strengths: [
        {
          title: "Clean Star-Schema Data Marts",
          detail: "Push heavy transforms into PostgreSQL/Azure SQL upstream so Power BI refreshes run quickly and reliably.",
        },
        {
          title: "Row-Level Security (RLS) Governance",
          detail: "Show branch managers or regional sales leads strictly their own scoped slice safely.",
        },
        {
          title: "Consistent DAX KPIs",
          detail: "Eliminate conflicting spreadsheet totals across Finance and Operations teams.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Automated BI Ingestion & Data Marts",
        detail: "Connecting ETL Pipeline validation cleanly to staging tables driving Power BI reports.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Performance Audit of Slow PBIX Models",
        detail: "Refactoring bloated DAX measures and unindexed source queries cleanly.",
        serviceHref: "/services/cloud-devops",
      },
    ],
    typicalProjects: [
      {
        title: "Multi-Site Operations & Energy Scorecards",
        scope: "Daily automated interval summaries pairing SCADA metrics with utility cost reconciliation.",
      },
      {
        title: "Executive Commercial & SLA Pipelines",
        scope: "Unifying CRM pipeline data and delivery milestone tracking under unified definitions.",
      },
    ],
    faqs: [
      {
        question: "Why do Power BI refreshes often break or slow down?",
        answer:
          "Most bottlenecks come from raw Power Query merges pulling uncleaned Excel or JSON dumps instead of indexed relational star-schema views.",
      },
    ],
  },
  {
    slug: "kotlin",
    href: "/more/technologies/kotlin",
    name: "Kotlin",
    category: "Mobile",
    seo: {
      title: "Native Android (Kotlin) & Multiplatform Mobile Engineering",
      description:
        "Offline-first Android applications using Kotlin Coroutines, Jetpack Compose, and clean architecture for field and consumer apps.",
    },
    hero: {
      headline: "Native Kotlin Android Apps for Field & Consumer Reliability",
      subheading:
        "Build smooth Jetpack Compose mobile experiences featuring offline Room caching, deterministic background sync, and type-safe backend clients.",
    },
    whyWeUseIt: {
      summary:
        "In field logistics, aquaculture, healthcare, and Indian mobile ecosystems, rock-solid Android offline resilience, camera/barcode hardware integration, and battery hygiene require native Kotlin precision.",
      strengths: [
        {
          title: "Jetpack Compose UI Velocity",
          detail: "Clean declarative Android interfaces with adaptive accessibility sizing across varied handset densities.",
        },
        {
          title: "Offline-First Coroutines & Room DB",
          detail: "Field drivers and technicians capture inspections seamlessly without dead-zone data loss.",
        },
        {
          title: "Kotlin Multiplatform Ready",
          detail: "Share networking, serialization, and validation modules cleanly where iOS parity is planned.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Native Android Product Delivery",
        detail: "Consumer and enterprise Android apps integrated cleanly with REST/GraphQL backends.",
        serviceHref: "/services/product-development",
      },
      {
        title: "Field Operations Companion Apps",
        detail: "POD capture, QR inspection forms, and background WorkManager uploads.",
        serviceHref: "/services/enterprise-solutions",
      },
    ],
    typicalProjects: [
      {
        title: "Driver Trip & Proof-of-Delivery Apps",
        scope: "Location pings, offline receipt photo compression, and retry queues on mid-tier Android handsets.",
      },
      {
        title: "Property & Site Inspector Checklists",
        scope: "Guided offline checklists synchronizing smoothly upon Wi-Fi reconnect.",
      },
    ],
    faqs: [
      {
        question: "Do you test mobile apps on budget Android devices common in field deployments?",
        answer:
          "Yes—we optimize memory allocation, image compression, and offline queue behavior specifically for low-RAM handsets and spotty 3G/4G connections.",
      },
    ],
  },
  {
    slug: "xamarin",
    href: "/more/technologies/xamarin",
    name: "Xamarin",
    category: "Mobile",
    seo: {
      title: "Xamarin Support & .NET MAUI Migration Engineering",
      description:
        "Maintain critical legacy Xamarin.Forms mobile apps and migrate cleanly to supported .NET MAUI or native stacks before store policy blocks.",
    },
    hero: {
      headline: "Xamarin Maintenance & Pragmatic .NET MAUI Migration Paths",
      subheading:
        "Keep existing enterprise Xamarin field apps shipping cleanly against Google Play & Apple SDK rules—with clear upgrades onto modern .NET MAUI or native builds.",
    },
    whyWeUseIt: {
      summary:
        "Since Microsoft ended official Xamarin support, many enterprises hold mission-critical C# mobile codebases needing careful stabilization and planned migration rather than panic rewrites.",
      strengths: [
        {
          title: "Shared C# Enterprise Skillset",
          detail: "Aligns naturally with organizations whose backend teams standardize on C# and .NET.",
        },
        {
          title: "Targeted .NET MAUI Upgrade Analysis",
          detail: "Audit third-party NuGet plugins, custom renderers, and iOS/Android target SDK compliance clearly.",
        },
        {
          title: "Preserved Business Logic",
          detail: "Retain existing API sync models and offline SQLite layers while upgrading UI targets.",
        },
      ],
    },
    servicesDelivered: [
      {
        title: "Xamarin-to-.NET MAUI Upgrades",
        detail: "Methodical migration off EOL Xamarin SDKs so apps stay compliant with App Store & Play Store targets.",
        serviceHref: "/services/enterprise-solutions",
      },
      {
        title: "Cross-Platform Mobile Re-Architecture",
        detail: "Transitioning legacy field apps toward .NET MAUI or native Kotlin/React Native cleanly.",
        serviceHref: "/services/product-development",
      },
    ],
    typicalProjects: [
      {
        title: "Enterprise Field Sales & Audit Upgrades",
        scope: "Updating EOL Xamarin.Forms barcode/offline apps smoothly onto modern .NET LTS runtimes.",
      },
      {
        title: "Store SDK Compliance & Bug Remediation",
        scope: "Resolving iOS/Android API level blocks while scoping the next mobile generation.",
      },
    ],
    faqs: [
      {
        question: "Should new mobile projects start on Xamarin?",
        answer:
          "No—Xamarin reached end-of-life. We help maintain existing Xamarin apps solely to bridge them safely onto .NET MAUI, native Kotlin, or modern cross-platform stacks.",
      },
    ],
  },
];

export function getTechnologyBySlug(slug: string): TechnologyDetail | undefined {
  return technologiesCatalog.find((tech) => tech.slug === slug);
}
