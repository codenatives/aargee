export const COMPANY = {
  name: "Aar Gee Info Solutions",
  tagline: "Transforming Operations with Applied AI",
  email: "info@aargeeinfosolutions.com",
  phone: "+91 98765 43210",
  address: "Hyderabad, Telangana, India",
  social: {
    linkedin: "https://linkedin.com/company/aargee-info-solutions",
    twitter: "https://twitter.com/aargeeinfo",
    github: "https://github.com/aargee-info",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export const SERVICES = [
  {
    id: "ai-strategy",
    title: "AI Strategy & Roadmap",
    shortDesc: "Define your AI vision with a clear, actionable roadmap tailored to your business objectives.",
    description: "We work closely with your leadership team to assess AI readiness, identify high-impact use cases, and build a phased implementation roadmap that aligns technology investments with measurable business outcomes.",
    icon: "strategy",
    benefits: [
      "Executive-level AI readiness assessment",
      "Prioritized use case identification",
      "Phased implementation timeline",
      "ROI projection and KPI frameworks",
      "Technology stack recommendations",
    ],
  },
  {
    id: "enterprise-ai",
    title: "Enterprise AI Implementation",
    shortDesc: "End-to-end deployment of AI solutions across your enterprise operations.",
    description: "From proof-of-concept to production-scale deployment, we architect and implement AI solutions that integrate seamlessly with your existing infrastructure, ensuring reliability, security, and compliance at every step.",
    icon: "enterprise",
    benefits: [
      "Production-grade ML pipelines",
      "Scalable cloud-native architecture",
      "Enterprise security & compliance",
      "Continuous monitoring & optimization",
      "Change management support",
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering & Modernization",
    shortDesc: "Build the data foundation your AI initiatives need to succeed.",
    description: "Transform your data landscape with modern data platforms, real-time pipelines, and governance frameworks that turn raw data into actionable intelligence, powering AI and analytics across your organization.",
    icon: "data",
    benefits: [
      "Modern data platform design",
      "Real-time data pipeline architecture",
      "Data quality & governance frameworks",
      "Cloud data warehouse migration",
      "Data mesh & lakehouse strategies",
    ],
  },
  {
    id: "ai-agents",
    title: "AI Agents & Automation",
    shortDesc: "Deploy intelligent agents that automate complex workflows and decisions.",
    description: "Harness the power of autonomous AI agents to streamline operations, automate repetitive tasks, and enable intelligent decision-making across your business processes with cutting-edge agentic frameworks.",
    icon: "agents",
    benefits: [
      "Custom AI agent development",
      "Multi-agent orchestration systems",
      "Workflow automation integration",
      "Human-in-the-loop safeguards",
      "Continuous learning & adaptation",
    ],
  },
  {
    id: "llm-integration",
    title: "LLM Integration & Fine-tuning",
    shortDesc: "Leverage large language models customized for your domain and use cases.",
    description: "Integrate state-of-the-art LLMs into your products and processes. We handle everything from model selection and fine-tuning to RAG pipeline development and prompt engineering, optimized for your specific domain.",
    icon: "llm",
    benefits: [
      "Custom LLM fine-tuning & training",
      "RAG (Retrieval-Augmented Generation) pipelines",
      "Prompt engineering & optimization",
      "Model evaluation & benchmarking",
      "Cost optimization & model routing",
    ],
  },
];

export const CASE_STUDIES = [
  {
    id: "manufacturing-ai",
    title: "Predictive Maintenance for Manufacturing Giant",
    industry: "Manufacturing",
    tags: ["IoT", "Predictive Analytics", "Computer Vision"],
    problem: "A leading manufacturing company was experiencing $2.3M in annual losses due to unplanned equipment downtime. Their reactive maintenance approach led to costly production halts and safety concerns.",
    solution: "We deployed an AI-powered predictive maintenance system combining IoT sensor data, computer vision for visual inspection, and machine learning models to predict equipment failures 72 hours in advance.",
    results: [
      { metric: "87%", label: "Reduction in Unplanned Downtime" },
      { metric: "$1.8M", label: "Annual Cost Savings" },
      { metric: "340%", label: "ROI in First Year" },
      { metric: "99.2%", label: "Prediction Accuracy" },
    ],
    image: "manufacturing",
  },
  {
    id: "fintech-llm",
    title: "Intelligent Document Processing for FinTech",
    industry: "Financial Services",
    tags: ["LLM", "NLP", "Document AI"],
    problem: "A growing fintech startup was manually processing thousands of loan applications daily, leading to 5-day processing times, high error rates, and customer dissatisfaction.",
    solution: "We implemented an LLM-powered document processing pipeline with custom fine-tuned models for financial document understanding, automated compliance checks, and intelligent data extraction.",
    results: [
      { metric: "94%", label: "Faster Processing Time" },
      { metric: "99.7%", label: "Extraction Accuracy" },
      { metric: "60%", label: "Cost Reduction" },
      { metric: "4.8/5", label: "Customer Satisfaction" },
    ],
    image: "fintech",
  },
  {
    id: "healthcare-agents",
    title: "AI Agent System for Healthcare Operations",
    industry: "Healthcare",
    tags: ["AI Agents", "Automation", "Integration"],
    problem: "A hospital network struggled with fragmented administrative workflows across 12 departments, resulting in scheduling conflicts, billing errors, and staff burnout from repetitive manual tasks.",
    solution: "We designed and deployed a multi-agent AI system that orchestrates patient scheduling, insurance verification, billing processing, and inter-department communication through intelligent autonomous agents.",
    results: [
      { metric: "73%", label: "Reduction in Admin Tasks" },
      { metric: "45%", label: "Fewer Scheduling Conflicts" },
      { metric: "$920K", label: "Annual Labor Savings" },
      { metric: "91%", label: "Staff Satisfaction Score" },
    ],
    image: "healthcare",
  },
];

export const TESTIMONIALS = [
  {
    quote: "Aar Gee transformed our approach to AI. Their strategic roadmap gave us clarity and their implementation team delivered beyond expectations.",
    author: "Rajesh Sharma",
    role: "CTO",
    company: "TechVista Solutions",
  },
  {
    quote: "The AI agents they built for our operations have been game-changing. We've automated processes we never thought possible.",
    author: "Priya Menon",
    role: "VP of Operations",
    company: "NovaCorp Industries",
  },
  {
    quote: "Their data engineering expertise helped us build a foundation that powers all our AI initiatives. Truly world-class consulting.",
    author: "Amit Patel",
    role: "Head of Data",
    company: "FinEdge Capital",
  },
];

export const BLOG_POSTS = [
  {
    id: "future-of-ai-agents",
    title: "The Future of AI Agents in Enterprise Operations",
    excerpt: "Explore how autonomous AI agents are reshaping enterprise operations, from customer service to supply chain management.",
    date: "2025-12-15",
    readTime: "8 min read",
    category: "AI Agents",
    image: "agents",
  },
  {
    id: "llm-enterprise-guide",
    title: "A Practical Guide to LLM Integration in Enterprise",
    excerpt: "Learn the key considerations, best practices, and common pitfalls when integrating large language models into enterprise systems.",
    date: "2025-11-28",
    readTime: "12 min read",
    category: "LLM",
    image: "llm",
  },
  {
    id: "data-mesh-architecture",
    title: "Data Mesh Architecture: Building for AI-Ready Organizations",
    excerpt: "How data mesh principles can create the distributed, domain-oriented data infrastructure that modern AI systems demand.",
    date: "2025-11-10",
    readTime: "10 min read",
    category: "Data Engineering",
    image: "data",
  },
  {
    id: "ai-strategy-pitfalls",
    title: "5 Critical Mistakes in Enterprise AI Strategy",
    excerpt: "Avoid the most common strategic errors that derail AI initiatives and learn how to build a resilient AI transformation plan.",
    date: "2025-10-22",
    readTime: "6 min read",
    category: "Strategy",
    image: "strategy",
  },
];

export const STATS = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 50, suffix: "+", label: "Enterprise Clients" },
  { value: 98, suffix: "%", label: "Client Retention" },
  { value: 12, suffix: "+", label: "Industries Served" },
];
