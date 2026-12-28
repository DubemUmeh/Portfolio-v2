export type Project = {
  id: number;
  title: string;
  description: string;
  image: string | null;
  tags: string[];
  liveUrl: string;
  liveUrls?: { label: string; url: string }[];
  githubUrl: string;
  category: "web" | "mobile" | "backend" | "fullstack";
  fullDescription: string;
  features: string[];
  challenge: string;
  solution: string;
  results: string;
};

export const projects: Project[] = [
  {
    id: 15,
    title: "Clares Pastries",
    description: "Responsive bakery storefront for Clares Cakes & Pastries, presenting its cake, pastry and baked-goods catalogue with product discovery and filtering.",
    image: null,
    tags: ["Next.js","TypeScript","Tailwind CSS","Bakery"],
    liveUrl: "https://clares.umeh.site",
    githubUrl: "https://github.com/DubemUmeh/Clares-Pastries",
    category: "web",
    fullDescription: "A responsive digital storefront for Clares Cakes & Pastries in Lagos. The experience organises the bakery's range of cakes, cupcakes, doughnuts, croissants, bread and savoury pastries into a clear catalogue, making it easier for visitors to explore products and discover items by category.",
    features: ["Bakery product catalogue across cakes, cupcakes, doughnuts, croissants, bread and savoury pastries","Product search, category filtering and sorting","Responsive mobile and desktop browsing"],
    challenge: "Presenting a varied bakery catalogue in an inviting, easy-to-browse format.",
    solution: "Built a responsive storefront with structured product categories and discovery controls.",
    results: "Provides a dedicated online catalogue. This is a storefront preview, not a connected production ordering or checkout system."
  },
  {
    id: 1,
    title: "Mega Resources Ghana — Borehole Drilling & Water Solutions",
    description: "SEO-focused business website for a Ghanaian borehole drilling contractor, showcasing water-well services, completed projects, customer reviews and quote requests.",
    image: null,
    tags: ["Next.js", "TypeScript", "Technical SEO", "Local SEO", "Drilling Contractor", "Ghana"],
    liveUrl: "https://www.megaresourcesgh.com",
    githubUrl: "https://github.com/DubemUmeh/Mega-Resources",
    category: "web",
    fullDescription: "Designed and developed a responsive company website and content-management dashboard for Mega Resources, a Ghana-based borehole drilling and water-solutions company. The site presents the company's drilling expertise, service offerings, project portfolio and customer reviews, while helping property owners, businesses, institutions and organisations request a site survey or tailored quotation. The content architecture supports search visibility for borehole drilling, groundwater development and water-well services in Ghana without relying on keyword stuffing.",
    features: [
      "Service pages for Geological Surveys, Borehole Drilling, Air Lifting / Developing, Pumping Tests, Water Quality Analysis, Pump Installation, Borehole Rehabilitation, Hydro-fracturing, Piezometer Drilling, Observation Wells, Dewatering Wells and Horizontal Drain Drilling",
      "Project portfolio with project location, service type, drilling depth, yield, summaries and image galleries",
      "Quote-request flow for site surveys and drilling enquiries, capturing location, property type, service requirements and contact preferences",
      "Customer review submission and moderation workflow",
      "Admin dashboard for managing services, projects, gallery media and reviews without editing code",
      "Cloudinary media uploads, PostgreSQL data storage and validated database operations",
      "Responsive layouts, service-focused page structure and search-oriented content for local discovery"
    ],
    challenge: "Presenting a technically diverse set of groundwater and drilling services clearly to prospective customers while making it easier for search engines and visitors to understand each service and submit a relevant enquiry.",
    solution: "Built a structured service and project content experience with dedicated service information, clear calls to action, project details, review content and quote-request workflows. The implementation uses Next.js, TypeScript, Tailwind CSS, Drizzle ORM, PostgreSQL and Cloudinary, with SEO-friendly page content and local-intent terminology around borehole drilling and water solutions in Ghana.",
    results: "Delivered a maintainable marketing website and admin workflow that lets the company keep service, project, gallery and review content current, and gives prospective customers a direct path to request a site survey or quotation."
  },
  {
    id: 16,
    title: "Egrow",
    description: "Investment-focused brand website with an editorial visual direction, animated landing experience and responsive content sections.",
    image: null,
    tags: ["Next.js","TypeScript","Tailwind CSS","Framer Motion"],
    liveUrl: "https://egrow.umeh.site",
    githubUrl: "https://github.com/DubemUmeh/Egrow",
    category: "web",
    fullDescription: "An investment-brand website built around an editorial landing-page experience. Adapted from an Argot-inspired direction, the site combines an animated hero with responsive content sections introducing investment themes and market perspectives.",
    features: ["Animated editorial hero and page transitions","Responsive investment-theme content sections","Brand-led typography and visual hierarchy"],
    challenge: "Giving an investment-oriented brand a distinctive visual experience without making content difficult to scan.",
    solution: "Used an editorial layout, animated hero treatment and responsive sections to balance visual character with readability.",
    results: "A polished digital presence for Egrow. Any market figures or examples are illustrative, not live investment performance or an operating investment service."
  },
  {
    id: 17,
    title: "Media Plug",
    description: "Full-stack social media account marketplace with authentication, inventory management, checkout, wallet transactions and administrative operations.",
    image: null,
    tags: ["Next.js","Better Auth","Drizzle ORM","PostgreSQL","Bachs HQ","Zustand"],
    liveUrl: "https://media-plug.umeh.site",
    githubUrl: "https://github.com/DubemUmeh/media-plug",
    category: "fullstack",
    fullDescription: "A full-stack marketplace for listing and purchasing social media accounts. It combines product discovery and cart flows with authenticated user accounts, order processing, wallet and ledger operations, and administrative tools. The backend uses Better Auth, Drizzle ORM and PostgreSQL, with Bachs HQ integrated into payment flows.",
    features: ["Social account listings and product discovery","Better Auth identity and role-aware access","Cart, checkout and order lifecycle","Bachs HQ payment integration and webhooks","Wallet balances and transaction ledger","Encrypted inventory credential storage","Administrative listing, user and order workflows"],
    challenge: "Connecting browsing, payment confirmation, inventory and fulfilment while protecting credentials and maintaining consistent financial records.",
    solution: "Implemented a Next.js full-stack system with PostgreSQL persistence, Better Auth, server-side payment verification, webhook processing and controlled inventory access.",
    results: "An integrated marketplace workflow spanning account discovery, payment, order tracking, wallet activity and administration."
  },
  {
    id: 18,
    title: "VisaFlow",
    description: "Visa application platform consolidating applicant workflows, staff operations, document handling and payment features in a standalone Next.js application.",
    image: null,
    tags: ["Next.js","TypeScript","Drizzle ORM","PostgreSQL","Authentication","Payments"],
    liveUrl: "https://visaflow-web-eight.vercel.app",
    githubUrl: "https://github.com/DubemUmeh/Visaflow",
    category: "fullstack",
    fullDescription: "A visa application platform migrated into a standalone Next.js application. It brings applicant and staff workflows together with authentication, country and visa information, application records, document handling, payments and wallet-related functionality.",
    features: ["Applicant and staff authentication","Country and visa information management","Visa application and document workflows","Payment and wallet functionality","Drizzle-backed PostgreSQL data access","S3-compatible document storage","REST API routes and server-sent events"],
    challenge: "Consolidating a multi-package application and separate backend into a maintainable Next.js codebase.",
    solution: "Moved the application into the Next.js App Router with server-side route handlers, shared validation, Drizzle-backed PostgreSQL access and compatible storage and event mechanisms.",
    results: "A unified Next.js application structure for applicant journeys and internal visa-processing operations."
  },
  {
    id: 19,
    title: "Prince Nelson School Management System",
    description: "School results management platform for recording assessments, approving term results and delivering student report cards.",
    image: null,
    tags: ["Next.js","TypeScript","Prisma","Education"],
    liveUrl: "",
    githubUrl: "https://github.com/DubemUmeh/Prince-Nelson-School-Management-System",
    category: "fullstack",
    fullDescription: "A results-focused school management platform for a single school. Administrators manage sessions, terms, classes, teachers and students; teachers enter continuous-assessment and examination scores; management approves results before parents and students access termly reports.",
    features: ["Academic sessions, terms, classes, teachers and student records","Continuous assessment and examination score entry","Automated totals, averages and grading","Management review and approval","Admission number and secret PIN result access","PDF termly report cards"],
    challenge: "Making term-result preparation consistent while ensuring results are reviewed before release.",
    solution: "Structured role-specific administration, teacher assessment entry and management approval around centralised grading and report generation.",
    results: "A focused digital workflow for preparing, approving and distributing termly academic results."
  },
  {
    id: 20,
    title: "Davidtron",
    description: "Business website for a Ghanaian electrical engineering and solar solutions company, presenting its services, products and locations across two design versions.",
    image: null,
    tags: ["Next.js","TypeScript","Solar Energy","Electrical Engineering"],
    liveUrl: "https://davidtron.umeh.site",
    liveUrls: [{ label: "Design 1", url: "https://davidtron.umeh.site" }, { label: "Design 2", url: "https://davidtron-v2.umeh.site" }],
    githubUrl: "https://github.com/DubemUmeh/Davidtron",
    category: "web",
    fullDescription: "A digital business presence for Davidtron, a Ghanaian electrical engineering, electronics and solar solutions company. The website introduces services including solar panel installations and lithium battery storage, and provides location information for its retail presence in Takoradi Mall and Accra. Two live design versions are available.",
    features: ["Electrical engineering and electronics services","Solar panel installation and lithium battery storage","Product and service information","Takoradi Mall and Accra location details","Two published design versions"],
    challenge: "Communicating a broad technical service offering clearly across two visual directions.",
    solution: "Created responsive business-site experiences organising services, products and locations into a customer-facing presentation.",
    results: "Two published website design directions for Davidtron's electrical, electronics and solar business."
  },
  {
    id: 2,
    title: "GGP Images — Printing, Branding & Visual Production in Takoradi",
    description: "Printing and branding website for GGP Images in Takoradi, Ghana, showcasing commercial printing, textile printing, embroidery, large-format displays, business branding and visual production services.",
    image: null,
    tags: ["Printing Services", "Commercial Printing", "Textile Printing", "Large Format Printing", "Branding", "Embroidery", "Takoradi, Ghana", "Next.js"],
    liveUrl: "https://ggpimages.com",
    githubUrl: "https://github.com/DubemUmeh/GGP-IMAGES",
    category: "web",
    fullDescription: "Designed and developed a responsive website for GGP Images, a printing, branding and visual-production business based in Takoradi, Ghana. The site presents the company's print services and specialist offerings to businesses, schools, churches, event organisers and individuals looking for printing and branded materials in Takoradi and across Ghana. Dedicated service content helps visitors explore relevant options and request a quote or booking.",
    features: [
      "Textile and fabric printing: T-shirt printing, DTF printing, school uniform printing, church anniversary cloths, memorial and ceremonial cloths, corporate apparel printing, custom event wear and scarf printing",
      "Embroidery for polo shirts, corporate and school uniforms, jackets, workwear, hoodies and towels",
      "Large-format printing for banners, billboards, backdrops, roll-up banners, scaffold wraps, outdoor advertising prints and event display materials",
      "Digital printing for ID and access cards, invitation cards, certificates and testimonials, business cards, flyers, brochures, magazines, booklets, photocopying, document printing, scanning, lamination, promotional print materials and UV DTF printing",
      "Branding services including logo design and brand identity, business rebranding, packaging branding, labels and stickers, cutting and plottering, corporate uniform branding, branded mugs, pens, keyholders and souvenirs",
      "Visual production including graphic design, social media designs, website design and development, digital marketing, content, event visual materials and corporate presentation designs",
      "Dedicated service pages, quote and booking pathways, gallery and admin-managed media content",
      "Responsive website built with Next.js and TypeScript, with PostgreSQL/Neon, Drizzle ORM and Cloudinary-supported media workflows"
    ],
    challenge: "Making a broad range of printing, branding and creative production services easy to discover and understand, while helping different customer groups identify the right service and submit a clear enquiry.",
    solution: "Built a multi-page website with structured service categories and detailed service pages, location-relevant metadata for Takoradi and Ghana, a gallery, and clear quote and booking pathways. The implementation uses Next.js, TypeScript, Drizzle ORM, PostgreSQL/Neon and Cloudinary-supported media management.",
    results: "Delivered a service-focused online presence that explains GGP Images' print and branding capabilities, supports local discovery for printing services in Takoradi, and gives customers a direct route to enquire about production work."
  },
  {
    id: 21,
    title: "Supplier API",
    description: "Go and PostgreSQL API foundation for authorised resellers to access supplier catalogue, pricing, availability and order workflows securely.",
    image: null,
    tags: ["Go","PostgreSQL","OAuth 2.0","JWT","Webhooks","API"],
    liveUrl: "",
    githubUrl: "https://github.com/DubemUmeh/Supplier-API",
    category: "backend",
    fullDescription: "A supplier-side API under active development, designed to expose controlled catalogue and order capabilities to authorised reseller integrations. It uses OAuth 2.0 client credentials and RS256-signed short-lived JWTs with scopes, with PostgreSQL supporting business records.",
    features: ["OAuth 2.0 client-credentials authentication","RS256 short-lived scoped JWTs","Argon2id client-secret hashing","Catalogue and reseller pricing endpoints","Availability, reservations and supplier orders","Idempotency, signed webhooks and audit logs"],
    challenge: "Exposing supplier capabilities to authorised resellers without unrestricted inventory access or duplicate order operations.",
    solution: "Designed scoped API access with hashed client secrets, signed tokens, idempotent operations, webhook signing and audit trails.",
    results: "An API foundation for reseller workflows. The project is in progress and is not presented as production-ready."
  },
  {
    id: 22,
    title: "Lady Porsh",
    description: "Beauty and cosmetics storefront for discovering skincare, makeup and personal-care products, available in two live design versions.",
    image: null,
    tags: ["Next.js","E-Commerce","Beauty","Responsive Design"],
    liveUrl: "https://porsh-1.umeh.site",
    liveUrls: [{ label: "Design 1", url: "https://porsh-1.umeh.site" }, { label: "Design 2", url: "https://porsh-2.umeh.site" }],
    githubUrl: "https://github.com/The-Luckytwins/Lady-Porsh",
    category: "web",
    fullDescription: "A premium beauty storefront concept for Lady Porsh, focused on skincare, makeup and everyday beauty essentials. The experience is designed around product discovery and a polished retail presentation, with two published design versions.",
    features: ["Skincare, makeup and beauty product presentation","Product discovery and shopping-cart interactions","Responsive storefront layouts","Two live design versions"],
    challenge: "Presenting beauty products clearly while maintaining a premium brand feel across devices.",
    solution: "Organised the storefront around product-led browsing, a restrained visual hierarchy and responsive shopping interactions.",
    results: "Two live design directions for the Lady Porsh beauty storefront."
  },
  {
    id: 23,
    title: "InvestCore",
    description: "Investment research and education brand website presenting market themes across equities, fixed income and real assets.",
    image: null,
    tags: ["Next.js","Investment Research","Financial Education","Responsive Design"],
    liveUrl: "",
    githubUrl: "https://github.com/The-Luckytwins/InvestCore",
    category: "web",
    fullDescription: "An investment research and education brand website structured around market insights and major asset classes, including global equities, fixed income and real assets. Editorial content and illustrative data visualisations explain investment themes and support informed exploration.",
    features: ["Investment research themes across asset classes","Global equities, fixed income and real assets","Market insight and educational sections","Illustrative charts and responsive layouts"],
    challenge: "Explaining complex investment topics accessibly without implying unsupported performance claims.",
    solution: "Used an editorial experience with asset-class sections and illustrative visualisations.",
    results: "A digital home for investment education and research themes. Charts are illustrative, not live portfolio data or evidence of an operating investment service."
  },
  {
    id: 3,
    title: "Glossy Affair E-Commerce",
    description: "Full-stack e-commerce solution with integrated secure payment processing.",
    image: "/assets/projects/glossy-affair.png",
    tags: ["React", "Stripe", "PostgreSQL", "Supabase Auth"],
    liveUrl: "https://glossy-affair.mandc2025.org",
    githubUrl: "https://github.com/DubemUmeh",
    category: "fullstack",
    fullDescription: "Architected a comprehensive e-commerce platform tailored for the modern online retail of cosmetics. The system integrates seamless user authentication, real-time inventory synchronization, and a fully functional administrative dashboard for analytics.",
    features: [
      "Secure, multi-channel payment processing via Stripe",
      "Real-time inventory tracking and order state management",
      "Comprehensive administrative panel for revenue analytics",
      "Role-based access control leveraging Supabase Auth"
    ],
    challenge: "Engineering a highly scalable checkout system capable of handling concurrent transactions and maintaining database consistency during flash sales.",
    solution: "Implemented Supabase Auth alongside optimized PostgreSQL relational queries to ensure ACID compliance and immediate inventory locking during checkout.",
    results: "Reduced checkout friction by 30% and improved mobile conversion rates by 25% through an optimized mobile-first UI."
  },
  {
    id: 4,
    title: "Wedding Management Platform",
    description: "Responsive digital platform for event coordination and high-resolution media delivery.",
    image: "/assets/projects/wedding.png",
    tags: ["React", "Node.js", "MongoDB", "Cloudinary"],
    liveUrl: "https://mandc2025.org",
    githubUrl: "https://github.com/DubemUmeh",
    category: "web",
    fullDescription: "Engineered a robust wedding management application to centralize event details, guest RSVPs, and post-event media sharing. The platform utilizes a decoupled architecture to ensure rapid content delivery and an intuitive user experience across all devices.",
    features: [
      "Dynamic RSVP form handling with real-time database updates",
      "Automated image transformation and delivery via Cloudinary",
      "High-speed NoSQL data retrieval using MongoDB",
      "Responsive multimedia galleries and interactive timelines"
    ],
    challenge: "Serving hundreds of high-resolution images simultaneously to varying device form factors without severely degrading load times or Core Web Vitals.",
    solution: "Integrated Cloudinary for edge-cached image delivery, implementing aggressive lazy-loading and dynamic responsive image sizing based on the viewport.",
    results: "Successfully processed over 500 RSVPs with zero downtime and delivered high-resolution image galleries with sub-second load times."
  },
  {
    id: 5,
    title: "Enterprise Bulk Mailing Platform",
    description: "Secure, high-throughput mailing system supporting multiple SMTP integrations.",
    image: "/assets/projects/bulky.png",
    tags: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "https://bulky.dev.mandc2025.org",
    githubUrl: "https://github.com/dubemUmeh",
    category: "web",
    fullDescription: "Architected a secure and scalable email dispatch application enabling simultaneous delivery across multiple addresses. The platform securely manages sensitive SMTP credentials and authenticates outgoing web requests via unique, encrypted passkeys.",
    features: [
      "Dynamic injection and management of multiple SMTP configurations",
      "Cryptographic token and passkey generation for secure API access",
      "Real-time dispatch tracking and delivery status monitoring",
      "Strict data sanitization to prevent injection vulnerabilities"
    ],
    challenge: "Safeguarding highly sensitive SMTP credentials and preventing potential SQL injection attacks while processing large-scale batch mailing requests.",
    solution: "Implemented AES-256 data encryption at rest for credential storage and utilized parameterized queries combined with strict role-based access control.",
    results: "Enabled businesses to consistently dispatch over 10,000 emails daily while maintaining 99.9% uptime and zero security breaches."
  },
  {
    id: 6,
    title: "JoeTech Hydraulics Portal",
    description: "High-performance corporate storefront for complex industrial equipment distribution.",
    image: "/assets/projects/joetech.png",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Framer Motion", "Cloudinary"],
    liveUrl: "https://dev.mandc2025.org",
    githubUrl: "https://github.com/dubemUmeh",
    category: "web",
    fullDescription: "Developed a professional, SEO-optimized e-commerce solution catering specifically to industrial hydraulic fittings. Leveraging Next.js and Server-Side Rendering, the platform presents a vast catalog of technical products with an intuitive search architecture.",
    features: [
      "Advanced product filtering algorithms based on technical specifications",
      "Immersive virtual tours and interactive equipment showcases",
      "Real-time agent messaging integration for instant B2B support",
      "Custom administrative dashboard for granular inventory management"
    ],
    challenge: "Structuring and querying a highly complex relational dataset with diverse product specifications without suffering from slow query execution times.",
    solution: "Engineered a custom inventory management system with heavily indexed PostgreSQL tables and aggressive server-side caching mechanisms.",
    results: "Streamlined inventory tracking, reducing manual data entry errors by 80% and driving a significant increase in online sales inquiries."
  },
  {
    id: 7,
    title: "Silver Jubilee Celebration Platform",
    description: "Immersive multimedia application commemorating a 25th wedding anniversary.",
    image: "/assets/projects/wedding-anniversary.png",
    tags: ["Next.js", "Framer Motion", "TypeScript", "GSAP", "Cloudinary", "Neon PostgreSQL"],
    liveUrl: "https://anniversary.mandc2025.org",
    githubUrl: "https://github.com/dubemUmeh",
    category: "web",
    fullDescription: "Architected an elegant, animation-rich web experience to celebrate a 25-year milestone. The application seamlessly blends high-performance GSAP animations with a secure, authenticated guestbook and media gallery, ensuring a polished user journey.",
    features: [
      "Hardware-accelerated interactive hero layouts and timeline animations",
      "Dynamic guestbook with real-time 'add wish' functionality",
      "Optimized masonry gallery layouts for diverse media formats",
      "Secure administrative interface for content moderation"
    ],
    challenge: "Maintaining a fluid 60fps frame rate for complex GSAP hero animations across legacy browsers and underpowered mobile devices.",
    solution: "Developed a progressive enhancement strategy utilizing a 'hasAnimationSupport' custom hook to gracefully degrade to CSS transitions on unsupported hardware.",
    results: "Delivered a flawless digital experience to over 200 concurrent guests, maintaining perfect cross-browser stability and visual fidelity."
  },
  {
    id: 8,
    title: "Account Market SPA",
    description: "Streamlined single-page application for secure social media account acquisition.",
    image: "/assets/projects/account-market.png",
    tags: ["React", "Framer Motion", "TailwindCSS", "JivoChat API"],
    liveUrl: "https://account-market-dubem-umehs-projects.vercel.app",
    githubUrl: "https://github.com/dubemUmeh",
    category: "web",
    fullDescription: "Built a fast, intuitive single-page application (SPA) facilitating the seamless browsing and acquisition of social media assets. The platform prioritizes clear typography, robust state management, and immediate customer engagement.",
    features: [
      "Dynamic product availability polling and state synchronization",
      "Smooth, physics-based page transitions via Framer Motion",
      "Real-time customer support integration utilizing JivoChat API",
      "Fully responsive, mobile-first utility styling with Tailwind CSS"
    ],
    challenge: "Minimizing user friction and drop-off during the critical decision-making phase of the purchasing funnel.",
    solution: "Integrated a low-latency, real-time messaging interface that securely connects users directly to support agents without leaving the product view.",
    results: "Drastically reduced support response times to under two minutes, significantly boosting user trust and accelerating conversion velocity."
  },
  {
    id: 9,
    title: "Bulk Mailing Mobile App",
    description: "Mobile-first platform for secure, high-volume email dispatch on the go.",
    image: "/assets/projects/bulky-app.png",
    tags: ["React Native", "Node.js", "WebSockets"],
    liveUrl: "https://dev.mandc2025.org",
    githubUrl: "https://github.com/dubemUmeh",
    category: "mobile",
    fullDescription: "Engineering a native mobile application designed to bring desktop-class bulk mailing capabilities to mobile devices. The app interfaces with a custom mail server to manage complex SMTP injections and dispatch telemetry securely from anywhere.",
    features: [
      "Secure injection and management of multiple remote SMTP profiles",
      "Cryptographic passkey generation for verified server integration",
      "Integrated webmail capabilities for monitoring active dispatch streams",
      "Direct interfacing with a custom-built, high-throughput mail server"
    ],
    challenge: "Maintaining persistent, secure connections to backend dispatch servers while navigating inconsistent mobile network conditions.",
    solution: "Implementing robust background sync processes and WebSocket connections with aggressive reconnection backoff algorithms.",
    results: "Anticipated to revolutionize remote campaign management by delivering enterprise-grade mailing power directly to mobile workflows."
  },
  {
    id: 10,
    title: "GCP Images ERP System",
    description: "Enterprise resource planning desktop application for print management and operations.",
    image: null,
    tags: ["Tauri", "Next.js", "TypeScript", "TailwindCSS"],
    liveUrl: "",
    githubUrl: "",
    category: "fullstack",
    fullDescription: "Architected a comprehensive desktop ERP solution tailored for image printing businesses. The system manages complex operational workflows, from order intake to fulfillment, leveraging a modern web stack embedded within a native desktop environment. This ensures cross-platform compatibility while maintaining high-performance local processing capabilities.",
    features: [
      "Native desktop experience with Tauri integration",
      "Real-time operational dashboard with data visualization",
      "Optimized order and inventory management workflows",
      "Seamless cross-platform compatibility for Windows and macOS"
    ],
    challenge: "Integrating a complex React-based frontend with native desktop capabilities while maintaining seamless window rendering and state synchronization across the IPC boundary.",
    solution: "Leveraged Tauri for lightweight rust-based bindings, paired with a highly optimized Next.js frontend, ensuring minimal memory footprint and fast execution of UI updates.",
    results: "Reduced memory consumption by 60% compared to Electron alternatives and improved application startup times by 2.5x."
  },
  {
    id: 11,
    title: "IT Choice Technologies",
    description: "Premium enterprise storefront and service platform for hardware and security solutions.",
    image: "",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Drizzle ORM", "PostgreSQL"],
    liveUrl: "https://it-choice.vercel.app",
    githubUrl: "https://github.com/DubemUmeh/IT-CHOICE-TECH-LTD",
    category: "web",
    fullDescription: "Designed and implemented a high-performance, SEO-optimized e-commerce platform for a leading computer hardware and security systems provider. Built entirely on the Next.js App Router, the application delivers lightning-fast page transitions, dynamic metadata management, and advanced database querying capabilities.",
    features: [
      "Server-side rendering (SSR) for optimized SEO and dynamic content delivery",
      "Type-safe relational database querying with Drizzle ORM",
      "Immersive, hardware-accelerated animations using Framer Motion and Three.js",
      "Automated sitemap generation and structured JSON-LD data integration"
    ],
    challenge: "Delivering a highly interactive, media-rich user interface while maintaining sub-second page load times and perfect Core Web Vitals for organic search ranking.",
    solution: "Leveraged Next.js Server Components, Turbopack, and optimized image rendering strategies to aggressively defer non-critical JavaScript and minimize main thread blocking.",
    results: "Achieved a perfect 100/100 Lighthouse performance score and boosted organic search visibility by 35%."
  },
  {
    id: 12,
    title: "RepoStruct Visualizer",
    description: "Interactive visualization tool for exploring and downloading GitHub repository architectures.",
    image: "",
    tags: ["Next.js", "ReactFlow", "NextAuth.js", "TailwindCSS"],
    liveUrl: "",
    githubUrl: "https://github.com/DubemUmeh/repostruct-visualizer",
    category: "web",
    fullDescription: "Architected a sophisticated tool for visualizing complex GitHub repository structures using dynamic, node-based graphs. The application authenticates users via GitHub OAuth, allowing seamless exploration and batch downloading of both public and private repository contents.",
    features: [
      "Dynamic, interactive tree-based repository visualization with ReactFlow",
      "Secure OAuth integration for accessing private GitHub environments",
      "Client-side ZIP archiving and batch downloading capabilities",
      "Smart repository search and metadata aggregation"
    ],
    challenge: "Handling the recursive fetching and rendering of massive repositories with thousands of files without triggering API rate limits or crashing the browser.",
    solution: "Implemented a lazy-loading strategy and virtualized node rendering within ReactFlow, alongside intelligent caching mechanisms for GitHub API responses.",
    results: "Enabled smooth visualization of repositories containing up to 5,000 nodes while reducing redundant API calls by 80%."
  },
  {
    id: 13,
    title: "INVERX Webmail Client",
    description: "Advanced webmail platform with custom SMTP injection and domain verification.",
    image: "",
    tags: ["Next.js", "NestJS", "Drizzle ORM", "Supabase", "BetterAuth", "PostgreSQL"],
    liveUrl: "",
    githubUrl: "https://github.com/DubemUmeh/INVERX-WEBMAIL",
    category: "fullstack",
    fullDescription: "Architected a highly secure and scalable webmail platform enabling users to send emails via custom SMTP configurations. The system securely ingests third-party API keys, validates domain ownership via Cloudflare DNS zones, and supports robust mail alias management.",
    features: [
      "Custom SMTP integration and third-party API key ingestion for flexible outbound delivery",
      "Automated domain verification flows integrating directly with Cloudflare DNS zones",
      "Mail alias configuration for dynamic and secure identity management",
      "Robust authentication and session management utilizing BetterAuth"
    ],
    challenge: "Securely managing diverse third-party API keys and SMTP credentials while seamlessly orchestrating automated DNS verification across external providers.",
    solution: "Engineered a secure, type-safe backend utilizing NestJS and Drizzle ORM to rigorously validate configurations and orchestrate Cloudflare zone interactions asynchronously.",
    results: "Successfully enabled dynamic, zero-trust SMTP integrations with automated domain verification, achieving enterprise-grade delivery reliability."
  },
  {
    id: 14,
    title: "Investsphare Platform",
    description: "Full-stack investment platform with secure backend and interactive dashboard.",
    image: "",
    tags: ["Next.js", "Express", "Drizzle ORM", "PostgreSQL", "Framer Motion"],
    liveUrl: "",
    githubUrl: "",
    category: "fullstack",
    fullDescription: "Architected a comprehensive investment and portfolio management platform. Combining a highly interactive Next.js frontend with a robust Express backend, the platform enables secure financial tracking, user authentication, and real-time data visualization.",
    features: [
      "Secure user authentication utilizing JWT and bcrypt",
      "Type-safe relational database querying with Drizzle ORM and PostgreSQL",
      "Dynamic, animated user interfaces powered by Framer Motion",
      "Robust RESTful API architecture for financial data aggregation"
    ],
    challenge: "Ensuring strict data integrity and type safety across the full stack while dealing with complex financial transactions and user states.",
    solution: "Leveraged Drizzle ORM paired with Zod schema validation to guarantee end-to-end type safety from the database layer to the client.",
    results: "Eliminated runtime type errors and improved backend response times by streamlining complex relational queries."
  }
];
