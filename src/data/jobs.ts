import { Job } from '../types';

export const jobs: Job[] = [
  {
    id: 'fullsteam-platform-engineer',
    title: 'Platform Engineer',
    company: 'Fullsteam',
    startDate: '2023-10',
    endDate: 'Present',
    location: 'Auburn, AL',
    responsibilities: [
      'Built end-to-end automation using Jenkins, Ansible, Bicep, and Jinja to create Azure subscriptions and carve out foundational infrastructure for migrating business units from AWS, Azure, and on-premises.',
      'Spearheaded the design and automation of on-demand ephemeral environments that spun up full payment stacks (services, databases, gateways) per Git branch.',
      'Collaborated with developers, architects, and project managers across cloud migrations, infrastructure planning, and automation initiatives.',
      'Utilized Jenkins and Ansible to automate infrastructure provisioning, configuration, and application deployments across diverse environments including Kubernetes clusters, Azure services, and ephemeral environments.',
      'Built modular, reusable Infrastructure as Code using Ansible Galaxy, Bicep, and Jinja templating.'
    ],
    technologies: [
      'Jenkins', 'Ansible', 'Bicep', 'Jinja', 'Azure', 'Infrastructure as Code',
      'Kubernetes', 'Git', 'DevOps', 'CI/CD', 'Cloud Migration', 'Payment Systems'
    ],
    achievements: [
      'Reduced manual setup time by over 60% through comprehensive automation of Azure subscription creation and infrastructure provisioning',
      'Enabled the first scalable alternative to shared dev environments, reducing QA bottlenecks by over 70% through isolated, production-like testing environments',
      'Delivered full payment stack environments in under 15 minutes per Git branch',
      'Cut environment setup time in half through modular, reusable Infrastructure as Code templates',
      'Increased deployment reliability through standardized automation processes'
    ],
    notes: 'Leading platform engineering initiatives for payment infrastructure automation'
  },
  {
    id: 'accenture-devops',
    title: 'DevOps Engineer',
    company: 'Accenture',
    startDate: '2021-05',
    endDate: '2023-10',
    location: 'Austin, TX',
    responsibilities: [
      'Developed Azure DevOps build/release pipelines and automation scripts using Python, Bash, and PowerShell.',
      'Re-created the REACH payments platform on Oracle Gov Cloud as a proof of concept, demonstrating full parity with AWS deployments.',
      'Modernized the in-house JCAT (Journey to Cloud Automation Tool) application by containerizing services with Docker and introducing Jenkins-based CI workflows.',
      'Provisioned modular OCI (Oracle Cloud) environments for JCAT with Terraform, Chef, Consul, Vault, and Jenkins.',
      'Owned application-lifecycle administration for Jira, Confluence, Bitbucket, Artifactory, and Jenkins including designing custom Jira workflows and performing upgrades.'
    ],
    technologies: [
      'Azure DevOps', 'Oracle Gov Cloud', 'Oracle Cloud Infrastructure', 'Docker', 'Jenkins',
      'Terraform', 'Chef', 'Consul', 'Vault', 'Python', 'Bash', 'PowerShell',
      'Jira', 'Confluence', 'Bitbucket', 'Artifactory', 'CI/CD'
    ],
    achievements: [
      'Replaced manual run-books with automated pipelines, trimming hand-offs by approximately 30%',
      'Successfully demonstrated full parity between AWS and Oracle Gov Cloud deployments for REACH payments platform',
      'Accelerated feature-integration cycles by approximately 40% through JCAT application modernization',
      'Orchestrated up to 20 micro-service components on demand, cutting build time from hours to under an hour',
      'Maintained near-100% tool availability for multiple project teams across critical development tools'
    ],
    notes: 'Specialized in cloud platform migrations and DevOps toolchain management'
  },
  {
    id: 'vandelay-education',
    title: 'Full Stack Teaching Assistant & Tutor',
    company: 'Vandelay Education',
    startDate: '2020-10',
    endDate: '2021-05',
    location: 'Austin, TX',
    responsibilities: [
      'Mentored 15–20 aspiring developers per cohort, providing one-on-one tutoring, code reviews, and live-coding demos.',
      'Developed supplemental lesson content and troubleshooting guides to address recurring student challenges.',
      'Guided students through challenging technical questions and peer-programming sessions.',
      'Created educational content covering HTML, CSS, JavaScript, Node.js, React, Redux, and MySQL.',
      'Conducted code reviews and provided constructive feedback to improve student coding practices.'
    ],
    technologies: [
      'HTML', 'CSS', 'JavaScript', 'Node.js', 'React', 'Redux', 'MySQL',
      'Teaching', 'Mentoring', 'Code Review', 'Technical Writing'
    ],
    achievements: [
      'Reduced recurring blockers and lifted average assignment-completion rates through comprehensive supplemental content',
      'Cut one-on-one tutoring requests by nearly 50% through proactive educational materials',
      'Raised cohort collaboration scores on end-of-course surveys by approximately 20%',
      'Successfully mentored 15-20 developers per cohort through full-stack development curriculum'
    ],
    notes: 'Focused on developing next-generation developers through hands-on mentoring and curriculum development'
  },
  {
    id: 'bae-systems',
    title: 'Automations Engineer',
    company: 'BAE Systems',
    startDate: '2015-08',
    endDate: '2020-10',
    location: 'Austin, TX | Greenlawn, NY',
    responsibilities: [
      'Owned Building Management Systems at four sites (Austin + 3 remote), troubleshooting BACnet/Modbus networks and re-programming HVAC controllers.',
      'Led a campus-wide HVAC-automation upgrade program, redesigning control layouts and installing new field devices.',
      'Integrated custom dashboards and tuned graphics/alarms to maintain environmental systems.',
      'Developed preventive-maintenance alerting systems and provided technician training.',
      'Managed complex building automation projects across multiple geographic locations.'
    ],
    technologies: [
      'Building Management Systems', 'BACnet', 'Modbus', 'HVAC Controls', 
      'Automation Systems', 'Custom Dashboards', 'Preventive Maintenance',
      'Field Device Programming', 'Network Troubleshooting'
    ],
    achievements: [
      'Maintained approximately 99% uptime across environmental systems at four sites',
      'Achieved approximately $40K in annual energy & maintenance savings through HVAC automation upgrades',
      'Recognized four times for impactful building-automation and sustainability contributions',
      'Significantly reduced downtime through preventive-maintenance alerting and technician training programs'
    ],
    notes: 'Specialized in large-scale building automation and energy management systems'
  },
  {
    id: 'automated-logic',
    title: 'HVAC Controls Technician',
    company: 'Automated Logic',
    startDate: '2012-02',
    endDate: '2015-08',
    location: 'New York, NY',
    responsibilities: [
      'Supported a rotating roster of 25+ NYC commercial sites, troubleshooting an average of 30 BMS tickets per week.',
      'Designed and installed 50+ bespoke control solutions end-to-end including running conduit and wiring for 200+ sensors, VFDs, and zone controllers.',
      'Loaded point databases and commissioned each system while coordinating directly with site managers and vendors.',
      'Partnered with facilities teams to fine-tune control sequences and train staff on new dashboards.',
      'Provided comprehensive technical support for building management systems across diverse commercial environments.'
    ],
    technologies: [
      'Building Management Systems', 'HVAC Controls', 'BACnet', 'Sensors', 'VFDs',
      'Zone Controllers', 'Point Databases', 'System Commissioning', 'Field Wiring',
      'Control Sequences', 'Commercial BMS'
    ],
    achievements: [
      'Restored HVAC operation within one business day in approximately 90% of cases',
      'Successfully designed and installed 50+ bespoke control solutions from concept to completion',
      'Maintained an approximately 92% annual contract-renewal rate, well above the industry\'s 85-95% benchmark',
      'Reduced repeat service calls by approximately 20% through comprehensive staff training and system optimization'
    ],
    notes: 'Focused on commercial building management systems and customer relationship management'
  },
  {
    id: 'us-marine-corps',
    title: 'Platoon Sergeant | Satellite Communications Technician | Radio Technician',
    company: 'United States Marine Corps',
    startDate: '2002-07',
    endDate: '2012-02',
    location: 'Various Locations',
    responsibilities: [
      'Installed, configured, and maintained Phoenix, Smart-T, SWAN V1/V2/V3, 93-D, and LMST terminals in forward areas.',
      'Programmed and troubleshot HF/VHF/UHF systems under austere conditions, restoring critical communications within minutes.',
      'Served 18 months as Platoon Sergeant, leading and mentoring 60+ Marines across day-to-day training cycles, field exercises, and two combat deployments.',
      'Planned convoy communications, coordinated air-ground interfaces, and trained cross-functional teams.',
      'Maintained satellite link uptime and enabled secure command-and-control across dispersed units.'
    ],
    technologies: [
      'Satellite Communications', 'Phoenix Systems', 'Smart-T', 'SWAN Systems', 'LMST',
      'HF/VHF/UHF Radio', 'Tactical Communications', 'Leadership', 'Training',
      'Military Communications', 'Command and Control Systems'
    ],
    achievements: [
      'Sustained >99% satellite link uptime for battalion-level data, voice, and video during combat and humanitarian operations',
      'Successfully led and mentored 60+ Marines through training cycles, field exercises, and two combat deployments',
      'Earned the Navy & Marine Corps Achievement Medal and Good Conduct Medal for mission execution and troop welfare',
      'Restored critical communications within minutes under austere combat conditions',
      'Enabled secure command-and-control across dispersed fire teams and joint units'
    ],
    notes: 'Military communications leadership with combat deployment experience'
  }
];

export default jobs;
