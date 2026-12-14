export interface BlogPost {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  slug: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'Zero-Downtime Deployments with Docker & GitHub Actions',
    category: 'DevOps & CI/CD',
    author: 'Mahmudul Hasan',
    date: '05 June 2026',
    readTime: '5 min read',
    image: '/images/blogs/blog-1.png',
    slug: 'zero-downtime-deployments-docker-github-actions',
    excerpt:
      'Explore how containerizing multi-tier web applications with Docker and automating CI/CD pipelines eliminates deployment failures and downtime.',
    content: [
      'Modern production environments demand automated, reproducible release cycles. Containerization using Docker guarantees parity across local development, staging, and production clusters.',
      'By integrating GitHub Actions workflows with automated testing, linting, Docker image build and push, and AWS EC2 rolling updates, engineering teams achieve zero downtime with absolute confidence.',
      'We discuss environment variable secrets management, health checks, multi-stage Docker builds for minimal image footprints, and reverse-proxy routing with Nginx.',
    ],
  },
  {
    id: '2',
    title: 'Architecting Scalable Multi-Tenant Systems with Next.js & PostgreSQL',
    category: 'Backend Architecture',
    author: 'Mahmudul Hasan',
    date: '04 June 2026',
    readTime: '6 min read',
    image: '/images/blogs/blog-2.png',
    slug: 'architecting-scalable-multitenant-systems',
    excerpt:
      'How to design performant schema isolation, Redis caching, and role-based access control for enterprise SaaS platforms.',
    content: [
      'Building an enterprise-ready SaaS application requires deliberate data modeling from day one. In high-concurrency systems, optimizing database connection pooling and query performance is vital.',
      'Leveraging Next.js App Router alongside PostgreSQL and Prisma ORM enables clean domain-driven design, while Redis handles session persistence and distributed rate limiting.',
      'We walk through indexing strategies, row-level security, JWT RBAC authorization middleware, and automated database migrations in continuous deployment workflows.',
    ],
  },
  {
    id: '3',
    title: 'Integrating AI Agents & LangChain into Production Web Apps',
    category: 'AI Engineering',
    author: 'Mahmudul Hasan',
    date: '03 June 2026',
    readTime: '4 min read',
    image: '/images/blogs/blog-3.png',
    slug: 'integrating-ai-agents-langchain-production',
    excerpt:
      'Bridging LLM capabilities with production web backends using FastAPI, LangChain, vector retrieval (RAG), and streaming responses.',
    content: [
      'AI agents are moving from simple chat prompts to autonomous workflow orchestrators that interact with live business APIs and private knowledge bases.',
      'By combining Python FastAPI microservices, LangChain/LangGraph pipelines, and PostgreSQL pgvector embeddings, we build deterministic, grounded AI features with low latency.',
      'Discover best practices for error recovery, prompt caching, token usage monitoring, and securing LLM endpoints in high-volume production applications.',
    ],
  },
  {
    id: '4',
    title: 'Building a Full-Stack Feature from Database to Deployment',
    category: 'Full Stack Development',
    author: 'Mahmudul Hasan',
    date: '02 June 2026',
    readTime: '5 min read',
    image: '/images/blogs/blog-2.png',
    slug: 'full-stack-feature-database-to-deployment',
    excerpt:
      'A practical look at connecting a typed interface, validated API, persistent data model, and reliable production release into one cohesive feature.',
    content: [
      'A full-stack feature is more than a screen backed by an endpoint. It needs a clear contract between the interface, application logic, and data layer so each part can evolve without surprising the others.',
      'Start with the user workflow and define the data shape. Validate input at the API boundary, keep database operations behind a focused service, and return predictable errors that the interface can present usefully.',
      'Before release, cover the important paths with tests, run type checks and linting in CI, and deploy behind health checks. Observability after launch closes the loop by showing how the feature behaves with real traffic.',
    ],
  },
];
