import { Education } from '../types';

export const education: Education[] = [
  {
    id: 'austin-coding-academy',
    institution: 'Austin Coding Academy',
    degree: 'Full Stack Web Development Certificate',
    field: 'Full Stack Web Development',
    startDate: '2020-01',
    endDate: '2020-09',
    location: 'Austin, TX',
    achievements: [
      'Completed comprehensive 9-month full stack development program',
      'Gained proficiency in HTML, CSS, JavaScript, Node.js, React, Redux, and MySQL',
      'Developed multiple full-stack web applications during the program',
      'Prepared for transition from building automation to software development career'
    ]
  }
];

// Certifications (can be displayed separately or integrated into education)
export const certifications = [
  {
    id: 'terraform-associate',
    name: 'HashiCorp Certified Terraform Associate',
    issuer: 'HashiCorp',
    dateEarned: '2023-01',
    description: 'Validates foundational knowledge of Terraform and Infrastructure as Code principles'
  },
  {
    id: 'aws-cloud-practitioner',
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    dateEarned: '2023-01',
    description: 'Demonstrates foundational knowledge of AWS cloud services and architecture'
  }
];

export default education;
