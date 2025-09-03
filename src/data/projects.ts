import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ephemeral-environments',
    name: 'Ephemeral Environment Automation',
    description: 'Designed and automated on-demand ephemeral environments that spin up full payment stacks (services, databases, gateways) per Git branch, enabling the first scalable alternative to shared dev environments.',
    thumbnail: '%PUBLIC_URL%/platformtools.png',
    technologies: ['Jenkins', 'Ansible', 'Bicep', 'Jinja', 'Azure', 'Kubernetes', 'Git', 'Payment Systems'],
    startDate: '2023-10',
    endDate: 'Present',
    highlights: [
      'Reduced QA bottlenecks by over 70% through isolated, production-like testing environments',
      'Delivered full payment stack environments in under 15 minutes per Git branch',
      'Enabled scalable alternative to shared development environments',
      'Automated complex infrastructure provisioning and application deployment'
    ],
    category: 'professional'
  },
  {
    id: 'azure-foundation-automation',
    name: 'Azure Foundation Infrastructure Automation',
    description: 'Built end-to-end automation using Jenkins, Ansible, Bicep, and Jinja to create Azure subscriptions and carve out foundational infrastructure for migrating business units from AWS, Azure, and on-premises environments.',
    thumbnail: '%PUBLIC_URL%/certificates.png',
    technologies: ['Jenkins', 'Ansible', 'Bicep', 'Jinja', 'Azure', 'Infrastructure as Code', 'Cloud Migration'],
    startDate: '2023-10',
    endDate: 'Present',
    highlights: [
      'Reduced manual setup time by over 60% through comprehensive automation',
      'Streamlined migration of business units from multiple cloud and on-premises environments',
      'Built modular, reusable Infrastructure as Code templates',
      'Cut environment setup time in half through standardized automation'
    ],
    category: 'professional'
  },
  {
    id: 'jcat-modernization',
    name: 'JCAT Application Modernization',
    description: 'Modernized the in-house JCAT (Journey to Cloud Automation Tool) application by containerizing services with Docker and introducing Jenkins-based CI workflows, significantly accelerating development cycles.',
    thumbnail: '%PUBLIC_URL%/dockercontainers.png',
    technologies: ['Docker', 'Jenkins', 'CI/CD', 'Microservices', 'Containerization', 'DevOps'],
    startDate: '2021-05',
    endDate: '2023-10',
    highlights: [
      'Accelerated feature-integration cycles by approximately 40%',
      'Successfully containerized legacy application services',
      'Implemented modern CI/CD workflows using Jenkins',
      'Improved development team productivity and deployment reliability'
    ],
    category: 'professional'
  },
  {
    id: 'reach-platform-migration',
    name: 'REACH Platform Oracle Gov Cloud Migration',
    description: 'Re-created the REACH payments platform on Oracle Gov Cloud as a proof of concept, demonstrating full parity with AWS deployments while meeting critical client security requirements.',
    thumbnail: '%PUBLIC_URL%/shouldideploy.png',
    technologies: ['Oracle Gov Cloud', 'AWS', 'Payment Processing', 'Cloud Migration', 'Security Compliance'],
    startDate: '2021-08',
    endDate: '2022-12',
    highlights: [
      'Successfully demonstrated full parity between AWS and Oracle Gov Cloud deployments',
      'Met stringent government security and compliance requirements',
      'Validated migration feasibility for critical payment processing systems',
      'Established foundation for future government cloud deployments'
    ],
    category: 'professional'
  },
  {
    id: 'oci-microservices-orchestration',
    name: 'OCI Microservices Environment Orchestration',
    description: 'Provisioned modular OCI (Oracle Cloud) environments for JCAT with Terraform, Chef, Consul, Vault, and Jenkins, orchestrating up to 20 microservice components on demand.',
    thumbnail: '%PUBLIC_URL%/platformtools.png',
    technologies: ['Oracle Cloud Infrastructure', 'Terraform', 'Chef', 'Consul', 'Vault', 'Jenkins', 'Microservices'],
    startDate: '2022-01',
    endDate: '2023-06',
    highlights: [
      'Cut build time from hours to under an hour for complex environments',
      'Orchestrated up to 20 microservice components on demand',
      'Implemented comprehensive infrastructure as code practices',
      'Enabled rapid development and testing of distributed applications'
    ],
    category: 'professional'
  },
  {
    id: 'hvac-automation-upgrade',
    name: 'Campus-Wide HVAC Automation Upgrade',
    description: 'Led a comprehensive HVAC-automation upgrade program across BAE Systems facilities, redesigning control layouts, installing new field devices, and integrating custom dashboards for energy management.',
    thumbnail: '%PUBLIC_URL%/certificates.png',
    technologies: ['Building Management Systems', 'BACnet', 'HVAC Controls', 'Energy Management', 'Custom Dashboards'],
    startDate: '2016-01',
    endDate: '2019-12',
    highlights: [
      'Achieved approximately $40K in annual energy & maintenance savings',
      'Maintained approximately 99% uptime across environmental systems at four sites',
      'Designed and implemented preventive-maintenance alerting systems',
      'Recognized four times for impactful building-automation and sustainability contributions'
    ],
    category: 'professional'
  },
  {
    id: 'azure-devops-pipeline-automation',
    name: 'Azure DevOps Pipeline Automation',
    description: 'Developed comprehensive Azure DevOps build/release pipelines and automation scripts using Python, Bash, and PowerShell, replacing manual run-books and significantly reducing operational overhead.',
    thumbnail: '%PUBLIC_URL%/platformtools.png',
    technologies: ['Azure DevOps', 'Python', 'Bash', 'PowerShell', 'CI/CD', 'Automation Scripts'],
    startDate: '2021-05',
    endDate: '2023-10',
    highlights: [
      'Trimmed manual hand-offs by approximately 30% through automation',
      'Replaced error-prone manual processes with reliable automated workflows',
      'Improved deployment consistency and reduced human error',
      'Enabled faster and more reliable software delivery cycles'
    ],
    category: 'professional'
  },
  {
    id: 'atlassian-toolchain-management',
    name: 'Enterprise Atlassian Toolchain Administration',
    description: 'Owned application-lifecycle administration for Jira, Confluence, Bitbucket, Artifactory, and Jenkins across multiple project teams, designing custom workflows and maintaining near-perfect uptime.',
    thumbnail: '%PUBLIC_URL%/platformtools.png',
    technologies: ['Jira', 'Confluence', 'Bitbucket', 'Artifactory', 'Jenkins', 'Workflow Design', 'System Administration'],
    startDate: '2021-05',
    endDate: '2023-10',
    highlights: [
      'Maintained near-100% tool availability for multiple project teams',
      'Designed custom Jira workflows to improve team productivity',
      'Successfully managed upgrades and maintenance across critical development tools',
      'Supported seamless collaboration across distributed development teams'
    ],
    category: 'professional'
  },
  {
    id: 'developer-mentoring-program',
    name: 'Full Stack Developer Mentoring Program',
    description: 'Mentored 15–20 aspiring developers per cohort through comprehensive full-stack curriculum, providing one-on-one tutoring, code reviews, and live-coding demos across modern web technologies.',
    thumbnail: '%PUBLIC_URL%/learn2chess.png',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'React', 'Redux', 'MySQL', 'Teaching', 'Mentoring'],
    startDate: '2020-10',
    endDate: '2021-05',
    highlights: [
      'Cut one-on-one tutoring requests by nearly 50% through comprehensive supplemental content',
      'Raised cohort collaboration scores by approximately 20% on end-of-course surveys',
      'Successfully guided students through challenging technical concepts and peer programming',
      'Developed innovative educational materials that improved learning outcomes'
    ],
    category: 'professional'
  },
  {
    id: 'commercial-bms-solutions',
    name: 'Commercial Building Management Solutions',
    description: 'Designed and installed 50+ bespoke control solutions for NYC commercial sites, managing comprehensive building automation systems and achieving exceptional client retention rates.',
    thumbnail: '%PUBLIC_URL%/certificates.png',
    technologies: ['Building Management Systems', 'BACnet', 'HVAC Controls', 'Sensors', 'VFDs', 'System Commissioning'],
    startDate: '2012-02',
    endDate: '2015-08',
    highlights: [
      'Restored HVAC operation within one business day in approximately 90% of cases',
      'Maintained 92% annual contract-renewal rate, well above industry benchmark of 85-95%',
      'Successfully designed and installed 50+ custom control solutions from concept to completion',
      'Reduced repeat service calls by approximately 20% through comprehensive staff training'
    ],
    category: 'professional'
  },
  {
    id: 'tactical-communications-systems',
    name: 'Tactical Communications Systems Management',
    description: 'Led satellite communications and tactical radio operations for 60+ Marines across combat deployments, maintaining critical communication links in austere environments with exceptional uptime.',
    thumbnail: '%PUBLIC_URL%/transcriber.png',
    technologies: ['Satellite Communications', 'Phoenix Systems', 'Smart-T', 'SWAN Systems', 'HF/VHF/UHF Radio', 'Leadership'],
    startDate: '2002-07',
    endDate: '2012-02',
    highlights: [
      'Sustained >99% satellite link uptime during combat and humanitarian operations',
      'Successfully led and mentored 60+ Marines through two combat deployments',
      'Earned Navy & Marine Corps Achievement Medal for exceptional mission execution',
      'Restored critical communications within minutes under austere combat conditions'
    ],
    category: 'professional'
  }
];

export default projects;
