/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, PortfolioProject, TimelineEvent, ValueItem, StatItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'software-dev',
    title: 'Software Development',
    description: 'End-to-end web and mobile development — from high-performance web platforms to cross-platform iOS and Android apps built with native fidelity.',
    longDescription: 'We engineer full-spectrum digital products covering both web and mobile. Our web stack leverages Next.js, TypeScript, and GraphQL for sub-second performance, while our mobile engineering uses React Native, Expo, and native Swift/Kotlin bindings. From offline-first syncing to scalable serverless backends, we build software that works flawlessly at any scale.',
    tags: ['Next.js', 'React Native', 'TypeScript', 'Swift', 'Kotlin', 'GraphQL', 'Node.js'],
    iconName: 'Globe'
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Automation',
    description: 'We identify and eliminate operational bottlenecks by automating repetitive business processes, saving your team hours of manual work every day.',
    longDescription: 'From automated data pipelines and scheduled task orchestration to intelligent document processing and CRM integrations, we design custom automation workflows tailored to your business. We leverage tools like n8n, Zapier, and custom APIs to connect your systems and make them work in harmony — so your team focuses on what matters.',
    tags: ['n8n', 'Zapier', 'API Integrations', 'RPA', 'Process Automation', 'Webhooks'],
    iconName: 'Zap'
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Networking',
    description: 'Comprehensive security assessments, network architecture design, and proactive threat mitigation to keep your infrastructure and data safe.',
    longDescription: 'We provide end-to-end cybersecurity solutions including penetration testing, vulnerability assessments, firewall configuration, VPN setup, and network monitoring. Our team designs secure network architectures, implements zero-trust policies, and establishes incident response protocols to protect your business against evolving cyber threats.',
    tags: ['Penetration Testing', 'Firewall Setup', 'VPN', 'Network Design', 'Zero-Trust', 'SIEM'],
    iconName: 'Shield'
  },
  {
    id: 'it-support',
    title: 'IT Support & Consultancy',
    description: 'Reliable IT support and strategic technology consultancy to help businesses run efficiently, make better tech decisions, and scale with confidence.',
    longDescription: 'We act as your dedicated technology partner — providing helpdesk support, infrastructure management, software procurement advice, and long-term IT roadmap planning. Whether you need day-to-day technical support or expert guidance on a major technology transformation, our consultants bring clarity and execution to every engagement.',
    tags: ['Helpdesk Support', 'IT Strategy', 'Infrastructure Management', 'Cloud Migration', 'Tech Audits'],
    iconName: 'Headphones'
  },
  {
    id: 'ai-ml',
    title: 'AI & ML Solutions',
    description: 'Custom AI/ML models, intelligent chatbots, autonomous AI agents, and RAG systems that embed intelligence directly into your products and operations.',
    longDescription: 'We build production-ready AI applications tailored to your domain — from custom-trained machine learning models and retrieval-augmented generation (RAG) pipelines to multi-turn conversational chatbots and autonomous agent frameworks. Our team bridges cutting-edge research with practical deployment, using tools like Gemini, PyTorch, LangChain, and vector databases to deliver measurable outcomes.',
    tags: ['Gemini API', 'LangChain', 'RAG', 'AI Agents', 'PyTorch', 'Vector Databases', 'Fine-tuning'],
    iconName: 'Brain'
  },
  {
    id: 'trainings',
    title: 'Trainings',
    description: 'Hands-on technical training programs in software development, cybersecurity, AI/ML, and digital tools — empowering individuals and teams to build and innovate.',
    longDescription: 'Our training programs are designed for professionals, students, and organizations seeking to up-skill in modern technology. We offer structured bootcamps, corporate workshops, and one-on-one mentorship sessions covering web and mobile development, cybersecurity fundamentals, AI/ML concepts, and business automation tools. All programs are practical, project-based, and adapted to the African tech landscape.',
    tags: ['Web Dev Bootcamp', 'Cybersecurity Training', 'AI/ML Workshops', 'Corporate Training', 'Mentorship'],
    iconName: 'GraduationCap'
  }
];

export const PORTFOLIO_DATA: PortfolioProject[] = [
  {
    id: 'susupay',
    title: 'SusuPay: West African Merchant Micro-finance Protocol',
    client: 'SusuPay Africa Ltd',
    industry: 'FinTech',
    year: '2025',
    category: 'Mobile & Web Core',
    challenge: 'West African market women and retail merchants process billions in micro-savings and cooperative collections daily, yet they are excluded from modern banking systems because of connectivity dropouts and complex complex interfaces.',
    solution: 'We engineered an offline-first mobile app using decentralized synchronization, enabling cooperative collectors to log transactions with zero mobile network access. The app automatically pushes updates to a secure, cloud-replicated transactional backend upon reconnecting.',
    outcome: 'Successful merchant adoption with over $4.2M in monthly transaction volume processed, zero transactional discrepancies, and an average customer onboarding speed of less than two minutes.',
    mainImage: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=1200',
    tags: ['React Native', 'Go Backend', 'PostgreSQL', 'Offline Protocol', 'USSD Integration'],
    features: [
      'Peer-to-peer ledger sync via low-frequency local connection',
      'Dual SMS/USSD micro-gateway backup to handle 2G situations',
      'Encrypted client-side database storage with military-grade AES-256',
      'Custom visual analytics dashboard with localized acoustic feedback'
    ],
    metrics: { label: 'Active Merchants', value: '18,500+' }
  },
  {
    id: 'kentecare',
    title: 'KenteCare: AI-Guided Rural Diagnostics System',
    client: 'Ministry of Health, Digital Innovation Unit',
    industry: 'HealthTech',
    year: '2025',
    category: 'Machine Learning & Web Systems',
    challenge: 'Rural health clinics suffer from a severe deficit of diagnostic physicians, meaning skin infections, visual pathology, and other vital indicators are frequently misidentified, leading to preventable complications.',
    solution: 'We created an ultra-lightweight web app hosted on a resilient cloud edge, loaded with highly custom computer vision models trained to run client-side. Clinicians can snap low-light images on cheap smartphones and receive high-probability diagnostic guidance offline.',
    outcome: 'Deployed to 142 remote clinics in Northern Ghana, reducing transfer backlogs by 68% and improving accuracy of skin-condition referrals to 94.2%.',
    mainImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200',
    tags: ['React Studio', 'TensorFlow.js', 'Google Cloud Serverless', 'PWA Core'],
    features: [
      'In-browser computer-vision model optimization (TensorFlow edge)',
      'Sub-15MB deployment payload designed for slow 3G cellular pipelines',
      'Automated medical report templates translateable to local phonetic dialects',
      'Biometric sign-in security keeping patient data private'
    ],
    metrics: { label: 'Referral Accuracy Rate', value: '94.2%' }
  },
  {
    id: 'afrisoko',
    title: 'AfriSoko: Cross-Border Logistics and Craft Commerce Gateway',
    client: 'AfriSoko Alliance',
    industry: 'E-Commerce',
    year: '2024',
    category: 'E-Commerce & Supply Chain',
    challenge: 'West African hand-woven textile and cultural artifact makers have massive international appeal but fail to reach global buyers due to unpredictable shipping brokers and high international gateway checkout friction.',
    solution: 'We designed a gorgeous, content-driven editorial marketplace with an integrated logistics clearinghouse. It dynamically couples custom inventory tracking with international shipping APIs (DHL, Fedex) and automatically calculates correct international tax, customs, and global payments.',
    outcome: 'Connected 12,000+ local artisans to global markets, boosting average merchant income by 340% within six months of deployment.',
    mainImage: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&q=80&w=1200',
    tags: ['Next.js Framework', 'GraphQL API', 'Node Architecture', 'Stripe Multi-Currency', 'DHL Logistic Hub'],
    features: [
      'Dynamic dimensional weight calculations paired with route APIs',
      'Artisan dashboard translated into multiple local audio formats',
      'Secure multi-currency split checkout routes paying artisans in Mobile Money',
      'Vibrant photography galleries with smooth, fast image loading'
    ],
    metrics: { label: 'Artisan Revenue Growth', value: '340%' }
  },
  {
    id: 'kelewele-express',
    title: 'Kelewele Express: sub-Saharan Fleet Optimization Engine',
    client: 'Kelewele Freight logistics',
    industry: 'Logistics',
    year: '2024',
    category: 'Enterprise Middleware',
    challenge: 'Heavy freight transporters suffer catastrophic delivery delays and fuel waste due to poorly mapped roads, random municipal checkpoints, and complete lack of live route-sharing systems.',
    solution: 'We built a high-frequency routing engine fueled by localized data layers, including predictive algorithms that optimize routes around construction blocks and customs bottlenecks in real time.',
    outcome: 'Successfully optimized 420 large multi-ton freight fleets, lowering average carbon footprint and transit times by 26% and reducing delay times to record lows.',
    mainImage: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200',
    tags: ['MapBox GL', 'Rust Backend', 'Realtime WebSockets', 'PostGIS Datastore'],
    features: [
      'Asynchronous spatial sorting utilizing PostGIS databases',
      'Offline-resistant navigation caching route vectors on device storage',
      'Dispatcher interface displaying animated visual streams',
      'Automated cargo temperature monitoring with telemetry triggers'
    ],
    metrics: { label: 'Fuel Savings', value: '26%' }
  },
  {
    id: 'nkyimu',
    title: 'Nkyimu: Cultural Language Preservation Portal',
    client: 'The Sankofa Language Foundation',
    industry: 'Education',
    year: '2023',
    category: 'Web Experience & Generative AI',
    challenge: 'Cultural preservation of Ghana’s verbal dialects is dwindling in the diaspora, with standard text apps lacking the phonetic depth and responsive vocal conversational contexts required to teach them.',
    solution: 'We designed a modern web application merging linguistic phonetics with artificial intelligence. The platform leverages speech synthesis and conversational voice models allowing users to speak Twi, Ga, or Fante and receive vocal corrections immediately.',
    outcome: 'Used by over 80,000 active diaspora learners worldwide and recognized as a benchmark education interface design in cultural tech.',
    mainImage: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1200',
    tags: ['Gemini Audio SDK', 'React Web Audio', 'NextJS App Router', 'Pinecone Vector DB'],
    features: [
      'High-performance audio recording API using in-browser compression',
      'Localized grammar correction using semantic neural embeddings',
      'Sleek gamification dashboard celebrating native Adinkra symbols',
      'Interactive speech-driven stories that adapt based on spoken choices'
    ],
    metrics: { label: 'Active Global Students', value: '80,000+' }
  }
];

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    year: '2022',
    title: 'The Seed & Meaning of Sankofa',
    subtitle: 'Sankofa - "Go back and retrieve it"',
    description: 'Sankofa Labs was born out of a simple core ideology: in order to build an innovative digital future, we must research and master the timeless foundation of engineering and craftsmanship from our ancestry. We opened our first small design room in Accra with three elite engineers.'
  },
  {
    year: '2023',
    title: 'Pioneering Offline-First Solutions',
    subtitle: 'Solving Real-World Infrastructures',
    description: 'We realized that standard Western SaaS architectures crumble in environments with fluctuating networks and high data tariffs. We invested heavily in custom local-sync and lightweight machine learning protocols, launching our first major global logistics and education products.'
  },
  {
    year: '2024',
    title: 'Scaling up FinTech Landscapes',
    subtitle: 'Connecting the Unbanked',
    description: 'We collaborated with national scale actors to build complex SMS and offline transactional backends. Sankofa Labs expanded its reach, enabling global companies in London, Accra, and Silicon Valley to build highly responsive software tailored for emerging economic powers.'
  },
  {
    year: '2025',
    title: 'The Modern Digital Studio',
    subtitle: 'Pioneering AI & High-Consequence Web Systems',
    description: 'By merging deep neural pipeline APIs with incredibly polished, bespoke designs, we became a leading boutique digital studio. Today, we are a cohesive team of dedicated software designers and custom backend engineers pushing boundaries daily.'
  }
];

export const VALUES_DATA: ValueItem[] = [
  {
    id: 'innovation',
    title: 'Rooted Innovation',
    accentText: 'SANKOFA SPIRIT',
    description: 'We invent from first-principles of software architecture, combining historical engineering wisdom with cutting edge technologies like Generative AI and low-latency databases.'
  },
  {
    id: 'excellence',
    title: 'Pure Craftsmanship',
    accentText: 'AWARDS STANDARDS',
    description: 'No half-measures. Standard templates and sloppy code bases do not exist here. Every pixel is placed with intent, and every API request is planned for sub-millisecond efficiency.'
  },
  {
    id: 'collaboration',
    title: 'Empathetic Alliance',
    accentText: 'TRUE PARTNERSHIP',
    description: 'We don’t just write code for hire. We link arms with our clients as true technical partners, translating business vision directly into high-consequence business outcomes.'
  },
  {
    id: 'integrity',
    title: 'Architectural Honesty',
    accentText: 'CLEAR & RELIABLE',
    description: 'We design transparent software architectures with zero bloated technical-larping. We communicate openly, launch reliably on-time, and respect user privacy and security.'
  }
];

export const STATS_DATA: StatItem[] = [
  {
    value: '25+',
    label: 'World-Class Products',
    description: 'Custom web, mobile systems, and AI modules launched globally.'
  },
  {
    value: '98%',
    label: 'Client Partnership Rating',
    description: 'Clients returning for continuous scale and structural growth.'
  },
  {
    value: '08+',
    label: 'Industries Reimagined',
    description: 'Specialized focus in Fintech, Medical, Logistics, and Education.'
  },
  {
    value: 'Accra',
    label: 'Global Rooted Base',
    description: 'Proudly engineered in West Africa with international standards.'
  }
];
