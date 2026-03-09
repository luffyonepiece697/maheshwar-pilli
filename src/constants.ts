export interface Project {
  id: string;
  title: string;
  tech: string[];
  description: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  category: string;
  expertise: string;
  description: string;
  color: string;
  icon: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'food-delivery',
    title: 'Food Delivery Microservices Platform',
    tech: ['Spring Boot', 'Spring Cloud', 'Eureka', 'API Gateway', 'OpenFeign', 'MySQL'],
    description: 'A scalable distributed food delivery platform built using Spring Boot microservices architecture. The system handles the full order lifecycle from restaurant selection to order completion while ensuring fault-isolated service communication.',
    highlights: [
      'Implemented microservices architecture with independent services',
      'Integrated Eureka for dynamic service discovery',
      'Used API Gateway for centralized request routing',
      'Enabled inter-service communication using OpenFeign',
      'Achieved 99% API uptime with fault-isolated service deployments'
    ]
  },
  {
    id: 'insurance-report',
    title: 'Insurance Report Generation System',
    tech: ['Spring Boot', 'JPA', 'MySQL', 'iText', 'Apache POI', 'Gmail SMTP'],
    description: 'A production-ready backend reporting system that generates insurance reports with dynamic search capabilities, automated email delivery, and export features.',
    highlights: [
      'Implemented dynamic search filters for report generation',
      'Automated PDF and Excel report exports',
      'Integrated email delivery pipeline for automated reporting',
      'Reduced manual processing time by 80%',
      'Achieved 100% automated reporting workflow'
    ]
  }
];

export const SKILLS: Skill[] = [
  // Backend
  { 
    name: 'Java', 
    category: 'Backend', 
    expertise: 'Core', 
    description: 'Primary language used for building enterprise backend services and microservices.', 
    color: '#f89820',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'
  },
  { 
    name: 'Spring Boot', 
    category: 'Backend Framework', 
    expertise: 'Core', 
    description: 'Used to develop scalable REST APIs and microservices architectures.', 
    color: '#6db33f',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'
  },
  { 
    name: 'Spring MVC', 
    category: 'Backend Framework', 
    expertise: 'Advanced', 
    description: 'Implemented structured backend architecture for enterprise web applications.', 
    color: '#6db33f',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'
  },
  { 
    name: 'Spring Security', 
    category: 'Backend Framework', 
    expertise: 'Advanced', 
    description: 'Implemented authentication and security mechanisms in backend systems.', 
    color: '#40b5ad',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'
  },
  { 
    name: 'Microservices', 
    category: 'Backend Architecture', 
    expertise: 'Core', 
    description: 'Designed and deployed distributed backend services for scalable enterprise systems.', 
    color: '#00a8e8',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'
  },
  
  // Programming Languages
  { 
    name: 'SQL', 
    category: 'Programming Language', 
    expertise: 'Advanced', 
    description: 'Used for relational database design and query optimization.', 
    color: '#4479a1',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
  },
  { 
    name: 'C', 
    category: 'Programming Language', 
    expertise: 'Working Knowledge', 
    description: 'Used for foundational programming and systems concepts.', 
    color: '#a8b9cc',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg'
  },
  
  // Databases
  { 
    name: 'PostgreSQL', 
    category: 'Database', 
    expertise: 'Core', 
    description: 'Used in enterprise microservices to manage transactional data.', 
    color: '#336791',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'
  },
  { 
    name: 'MySQL', 
    category: 'Database', 
    expertise: 'Advanced', 
    description: 'Used in microservices projects and backend systems.', 
    color: '#4479a1',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg'
  },
  
  // Cloud & DevOps
  { 
    name: 'Google Cloud', 
    category: 'Cloud Platform', 
    expertise: 'Advanced', 
    description: 'Integrated backend services with cloud infrastructure.', 
    color: '#4285f4',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg'
  },
  { 
    name: 'Docker', 
    category: 'DevOps', 
    expertise: 'Advanced', 
    description: 'Containerized backend applications for scalable deployment.', 
    color: '#2496ed',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'
  },
  { 
    name: 'Kubernetes', 
    category: 'DevOps', 
    expertise: 'Advanced', 
    description: 'Orchestrated containerized microservices deployments.', 
    color: '#326ce5',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg'
  },
  { 
    name: 'Jenkins', 
    category: 'DevOps', 
    expertise: 'Advanced', 
    description: 'Automated CI/CD pipelines for reliable software delivery.', 
    color: '#d24939',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg'
  },
  
  // Frontend
  { 
    name: 'ReactJS', 
    category: 'Frontend', 
    expertise: 'Advanced', 
    description: 'Integrated frontend applications with backend REST APIs.', 
    color: '#61dafb',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'
  },
  { 
    name: 'JavaScript', 
    category: 'Frontend', 
    expertise: 'Advanced', 
    description: 'Used for dynamic UI interactions in React applications.', 
    color: '#f7df1e',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'
  },
  
  // Tools
  { 
    name: 'Git', 
    category: 'Version Control', 
    expertise: 'Core', 
    description: 'Managed version control and collaborative development.', 
    color: '#f05032',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'
  },
  { 
    name: 'GitHub', 
    category: 'Collaboration Platform', 
    expertise: 'Advanced', 
    description: 'Hosted repositories and managed project collaboration.', 
    color: '#ffffff',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg'
  }
];
