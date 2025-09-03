import { Skill } from '../types';

export const skills: Skill[] = [
  // Cloud Platforms
  {
    id: 'azure',
    name: 'Microsoft Azure',
    category: 'technical',
    proficiency: 0.90, // Expert
    yearStarted: 2021,
    projects: ['azure-infrastructure', 'ephemeral-environments'],
    relatedSkills: ['bicep', 'azure-devops', 'infrastructure-as-code'],
    description: 'Expert-level experience with Azure cloud services, infrastructure design, and service deployment'
  },
  {
    id: 'aws',
    name: 'Amazon Web Services',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2020,
    projects: ['cloud-migration', 'reach-platform'],
    relatedSkills: ['terraform', 'cloud-architecture', 'devops'],
    description: 'Advanced experience with AWS cloud services and infrastructure management'
  },
  {
    id: 'oracle-cloud',
    name: 'Oracle Cloud Infrastructure',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2021,
    projects: ['reach-platform', 'jcat-modernization'],
    relatedSkills: ['terraform', 'oracle-gov-cloud', 'cloud-migration'],
    description: 'Advanced experience with Oracle Cloud and Oracle Gov Cloud platforms'
  },
  {
    id: 'gcp',
    name: 'Google Cloud Platform',
    category: 'technical',
    proficiency: 0.60, // Intermediate
    yearStarted: 2023,
    projects: ['cloud-exploration'],
    relatedSkills: ['cloud-architecture', 'multi-cloud'],
    description: 'Intermediate experience with GCP services and architecture'
  },

  // Infrastructure as Code & Configuration Management
  {
    id: 'terraform',
    name: 'Terraform',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2021,
    projects: ['infrastructure-automation', 'jcat-environments'],
    relatedSkills: ['infrastructure-as-code', 'cloud-deployment', 'devops'],
    description: 'Advanced Infrastructure as Code implementation across multiple cloud platforms'
  },
  {
    id: 'bicep',
    name: 'Bicep',
    category: 'technical',
    proficiency: 0.90, // Expert
    yearStarted: 2023,
    projects: ['azure-automation', 'ephemeral-environments'],
    relatedSkills: ['azure', 'infrastructure-as-code', 'arm-templates'],
    description: 'Expert-level Azure-native infrastructure as code implementation'
  },
  {
    id: 'ansible',
    name: 'Ansible',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2023,
    projects: ['configuration-management', 'deployment-automation'],
    relatedSkills: ['automation', 'infrastructure', 'devops'],
    description: 'Advanced configuration management and deployment automation with Ansible'
  },
  {
    id: 'chef',
    name: 'Chef',
    category: 'technical',
    proficiency: 0.70, // Intermediate
    yearStarted: 2021,
    projects: ['jcat-environments', 'configuration-management'],
    relatedSkills: ['configuration-management', 'automation', 'infrastructure'],
    description: 'Intermediate configuration management and infrastructure automation'
  },
  {
    id: 'jinja',
    name: 'Jinja Templating',
    category: 'technical',
    proficiency: 0.80, // Advanced
    yearStarted: 2023,
    projects: ['template-automation', 'infrastructure-templating'],
    relatedSkills: ['automation', 'templating', 'infrastructure-as-code'],
    description: 'Advanced templating for infrastructure and configuration automation'
  },

  // Containers & CI/CD
  {
    id: 'docker',
    name: 'Docker',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2021,
    projects: ['jcat-modernization', 'containerization'],
    relatedSkills: ['containerization', 'microservices', 'devops'],
    description: 'Advanced containerization and microservices deployment'
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2023,
    projects: ['container-orchestration', 'ephemeral-environments'],
    relatedSkills: ['docker', 'container-orchestration', 'cloud-native'],
    description: 'Advanced container orchestration and cluster management'
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'tool',
    proficiency: 0.90, // Expert
    yearStarted: 2021,
    projects: ['ci-cd-pipelines', 'automation-frameworks'],
    relatedSkills: ['ci-cd', 'automation', 'devops'],
    description: 'Expert configuration and management of Jenkins CI/CD pipelines'
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    category: 'tool',
    proficiency: 0.75, // Advanced
    yearStarted: 2022,
    projects: ['ci-cd', 'workflow-automation'],
    relatedSkills: ['ci-cd', 'github', 'automation'],
    description: 'Advanced CI/CD workflow automation using GitHub Actions'
  },
  {
    id: 'gitlab-ci',
    name: 'GitLab CI',
    category: 'tool',
    proficiency: 0.70, // Intermediate
    yearStarted: 2022,
    projects: ['ci-cd', 'pipeline-automation'],
    relatedSkills: ['ci-cd', 'gitlab', 'devops'],
    description: 'Intermediate CI/CD pipeline configuration and management'
  },
  {
    id: 'azure-devops',
    name: 'Azure DevOps',
    category: 'tool',
    proficiency: 0.85, // Advanced
    yearStarted: 2021,
    projects: ['pipeline-automation', 'release-management'],
    relatedSkills: ['azure', 'ci-cd', 'project-management'],
    description: 'Advanced build/release pipeline development and project management'
  },

  // Programming & Scripting
  {
    id: 'python',
    name: 'Python',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2020,
    projects: ['automation-scripts', 'web-development'],
    relatedSkills: ['scripting', 'automation', 'web-development'],
    description: 'Advanced Python development for automation, scripting, and web applications'
  },
  {
    id: 'bash',
    name: 'Bash',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2015,
    projects: ['shell-scripting', 'automation'],
    relatedSkills: ['linux', 'scripting', 'automation'],
    description: 'Advanced shell scripting for Linux environments and automation tasks'
  },
  {
    id: 'powershell',
    name: 'PowerShell',
    category: 'technical',
    proficiency: 0.80, // Advanced
    yearStarted: 2018,
    projects: ['windows-automation', 'azure-management'],
    relatedSkills: ['windows', 'azure', 'automation'],
    description: 'Advanced automation scripting for Windows and Azure environments'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2020,
    projects: ['web-development', 'full-stack-applications'],
    relatedSkills: ['nodejs', 'web-development', 'react'],
    description: 'Advanced JavaScript for web development and full-stack applications'
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2020,
    projects: ['backend-development', 'api-development'],
    relatedSkills: ['javascript', 'express', 'web-development'],
    description: 'Advanced server-side JavaScript development and API creation'
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'technical',
    proficiency: 0.70, // Intermediate
    yearStarted: 2020,
    projects: ['database-management', 'data-analysis'],
    relatedSkills: ['database', 'data-management', 'mysql'],
    description: 'Intermediate database querying and management'
  },

  // Web Development
  {
    id: 'react',
    name: 'React',
    category: 'technical',
    proficiency: 0.75, // Advanced
    yearStarted: 2020,
    projects: ['web-applications', 'user-interfaces'],
    relatedSkills: ['javascript', 'web-development', 'redux'],
    description: 'Advanced React development for modern web applications'
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'technical',
    proficiency: 0.65, // Intermediate
    yearStarted: 2021,
    projects: ['web-applications', 'frontend-development'],
    relatedSkills: ['javascript', 'typescript', 'web-development'],
    description: 'Intermediate Angular development for enterprise web applications'
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    category: 'technical',
    proficiency: 0.80, // Advanced
    yearStarted: 2020,
    projects: ['web-development', 'ui-design'],
    relatedSkills: ['web-development', 'responsive-design', 'ui-ux'],
    description: 'Advanced markup and styling for modern web applications'
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'technical',
    proficiency: 0.70, // Intermediate
    yearStarted: 2020,
    projects: ['api-development', 'backend-services'],
    relatedSkills: ['nodejs', 'web-development', 'api-design'],
    description: 'Intermediate web framework for Node.js API development'
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'technical',
    proficiency: 0.70, // Intermediate
    yearStarted: 2021,
    projects: ['python-web-apps', 'api-development'],
    relatedSkills: ['python', 'web-development', 'api-design'],
    description: 'Intermediate Python web framework for API and web application development'
  },

  // Collaboration & Version Control
  {
    id: 'github',
    name: 'GitHub',
    category: 'tool',
    proficiency: 0.85, // Advanced
    yearStarted: 2020,
    projects: ['version-control', 'collaboration'],
    relatedSkills: ['git', 'collaboration', 'devops'],
    description: 'Advanced version control, collaboration, and DevOps workflows'
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'tool',
    proficiency: 0.75, // Advanced
    yearStarted: 2021,
    projects: ['version-control', 'ci-cd'],
    relatedSkills: ['git', 'devops', 'ci-cd'],
    description: 'Advanced GitLab for version control and CI/CD pipeline management'
  },
  {
    id: 'bitbucket',
    name: 'Bitbucket',
    category: 'tool',
    proficiency: 0.70, // Intermediate
    yearStarted: 2021,
    projects: ['version-control', 'team-collaboration'],
    relatedSkills: ['git', 'atlassian', 'collaboration'],
    description: 'Intermediate Atlassian-based version control and team collaboration'
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'tool',
    proficiency: 0.85, // Advanced
    yearStarted: 2021,
    projects: ['project-management', 'workflow-automation'],
    relatedSkills: ['project-management', 'agile', 'atlassian'],
    description: 'Advanced project management, custom workflows, and team coordination'
  },
  {
    id: 'confluence',
    name: 'Confluence',
    category: 'tool',
    proficiency: 0.75, // Advanced
    yearStarted: 2021,
    projects: ['documentation', 'knowledge-management'],
    relatedSkills: ['documentation', 'collaboration', 'atlassian'],
    description: 'Advanced documentation and knowledge management systems'
  },

  // Building Management & Automation (Specialized Skills)
  {
    id: 'building-management-systems',
    name: 'Building Management Systems',
    category: 'technical',
    proficiency: 0.95, // Expert
    yearStarted: 2012,
    projects: ['hvac-automation', 'building-controls'],
    relatedSkills: ['bacnet', 'modbus', 'hvac-controls'],
    description: 'Expert-level building automation, HVAC controls, and energy management systems'
  },
  {
    id: 'bacnet',
    name: 'BACnet Protocol',
    category: 'technical',
    proficiency: 0.90, // Expert
    yearStarted: 2012,
    projects: ['building-automation', 'network-integration'],
    relatedSkills: ['building-management-systems', 'network-protocols', 'automation'],
    description: 'Expert building automation and control network protocol implementation'
  },
  {
    id: 'modbus',
    name: 'Modbus Protocol',
    category: 'technical',
    proficiency: 0.85, // Advanced
    yearStarted: 2015,
    projects: ['industrial-automation', 'device-communication'],
    relatedSkills: ['industrial-protocols', 'automation', 'device-integration'],
    description: 'Advanced industrial communication protocol for device integration'
  },

  // Soft Skills & Leadership
  {
    id: 'leadership',
    name: 'Team Leadership',
    category: 'soft',
    proficiency: 0.95, // Expert
    yearStarted: 2002,
    projects: ['team-management', 'military-leadership'],
    relatedSkills: ['mentoring', 'project-management', 'communication'],
    description: 'Expert leadership skills developed through military service and technical team management'
  },
  {
    id: 'mentoring',
    name: 'Mentoring & Teaching',
    category: 'soft',
    proficiency: 0.90, // Expert
    yearStarted: 2020,
    projects: ['developer-mentoring', 'knowledge-transfer'],
    relatedSkills: ['communication', 'leadership', 'curriculum-development'],
    description: 'Expert mentoring of developers and technical professionals'
  },
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    category: 'soft',
    proficiency: 0.95, // Expert
    yearStarted: 2002,
    projects: ['troubleshooting', 'system-optimization'],
    relatedSkills: ['analytical-thinking', 'troubleshooting', 'innovation'],
    description: 'Expert problem-solving across technical systems and organizational challenges'
  },
  {
    id: 'collaboration',
    name: 'Cross-functional Collaboration',
    category: 'soft',
    proficiency: 0.90, // Expert
    yearStarted: 2015,
    projects: ['team-coordination', 'stakeholder-management'],
    relatedSkills: ['communication', 'project-management', 'teamwork'],
    description: 'Expert collaboration across diverse teams, departments, and stakeholder groups'
  },

  // Methodologies
  {
    id: 'devops',
    name: 'DevOps Practices',
    category: 'methodology',
    proficiency: 0.90, // Expert
    yearStarted: 2021,
    projects: ['ci-cd-implementation', 'automation-frameworks'],
    relatedSkills: ['automation', 'infrastructure-as-code', 'continuous-integration'],
    description: 'Expert implementation of DevOps practices for improved software delivery'
  },
  {
    id: 'agile',
    name: 'Agile Methodologies',
    category: 'methodology',
    proficiency: 0.80, // Advanced
    yearStarted: 2021,
    projects: ['team-management', 'project-delivery'],
    relatedSkills: ['project-management', 'collaboration', 'continuous-improvement'],
    description: 'Advanced agile methodologies for team productivity and project delivery'
  },
  {
    id: 'platform-engineering',
    name: 'Platform Engineering',
    category: 'methodology',
    proficiency: 0.95, // Expert
    yearStarted: 2023,
    projects: ['ephemeral-environments', 'developer-productivity'],
    relatedSkills: ['infrastructure-automation', 'developer-experience', 'scalability'],
    description: 'Expert platform engineering for developer productivity and system scalability'
  }
];

export default skills;
