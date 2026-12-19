export const skills = {
  Frontend: [
    'React.js', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'HTML5', 'CSS3',
    'Bootstrap', 'Responsive design', 'UI design', 'Performance optimization',
  ],
  Backend: [
    'Node.js', 'Express.js', 'REST APIs', 'JWT authentication', 'Socket.io', 'WebSockets',
    'Zod', 'API security', 'API documentation',
  ],
  Testing: ['Jest', 'Supertest', 'Unit testing', 'Integration testing', 'Performance testing', 'TDD', 'BDD'],
  Languages: ['JavaScript (ES6+)', 'TypeScript', 'Dart', 'Java', 'C++'],
  Mobile: ['Flutter', 'Dart', 'Provider', 'StreamProvider', 'Flutter BLoC', 'Protected routing'],
  Databases: ['MongoDB', 'MongoDB Atlas', 'MySQL', 'SQLite', 'Vector databases'],
  'Cloud & DevOps': [
    'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'Vercel', 'Render', 'Netlify', 'Railway', 'Hostinger',
  ],
  'Architecture & AI': ['Microservices', 'Design patterns', 'Scalability', 'Generative AI'],
  Tools: ['Git', 'GitHub', 'Cloudinary', 'Postman'],
} as const

export type SkillCategory = keyof typeof skills
export type SkillName = (typeof skills)[SkillCategory][number]
