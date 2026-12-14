export interface ServiceItem {
  id: string;
  title: string;
  tags: string[];
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: '01.',
    title: 'Full Stack Web Development',
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    description:
      'Building high-performance, responsive web applications with modern frontend engineering, robust state management, and optimized sub-second load times.',
  },
  {
    id: '02.',
    title: 'DevOps, Docker & CI/CD',
    tags: ['Docker', 'GitHub Actions', 'AWS Deployments', 'Vercel'],
    description:
      'Automating zero-downtime CI/CD deployment pipelines, containerizing multi-service architectures with Docker, and provisioning scalable cloud environments.',
  },
  {
    id: '03.',
    title: 'Backend & API Architecture',
    tags: ['Node.js', 'FastAPI', 'NestJS', 'REST & GraphQL'],
    description:
      'Engineering resilient microservices, high-throughput REST & GraphQL APIs, JWT authentication, and secure role-based access control (RBAC).',
  },
  {
    id: '04.',
    title: 'Database Design & Optimization',
    tags: ['PostgreSQL', 'MongoDB', 'Redis Caching', 'Prisma ORM'],
    description:
      'Architecting relational and NoSQL schemas, optimizing complex SQL queries, and utilizing Redis caching layers to slash API response latencies.',
  },
  {
    id: '05.',
    title: 'AI Engineering & Automation',
    tags: ['LangChain', 'RAG Pipelines', 'OpenAI API', 'n8n Workflows'],
    description:
      'Integrating intelligent LLM agents, vector document search, autonomous sales outreach bots, and automated business workflows seamlessly into production.',
  },
];
