// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Arnav Kumar Palia',
  shortName: 'Arnav',
  initials: 'AK',
  title: 'Software Engineer',
  currentRole: 'Software Engineer @ Xperi',
  roles: [
    'Full Stack Developer',
    'React & Smart-TV Engineer',
    'Spring Boot Developer',
    'Video Streaming Engineer',
  ],
  tagline:
    'I build streaming experiences for smart TVs and the web, and the Spring Boot services that power them.',
  email: 'arnavkumarpalia@gmail.com',
  // Remove `phone` to hide it from the public site.
  phone: { display: '+91 97735 09325', href: 'tel:+919773509325' },
  links: {
    github: 'https://github.com/Arnav-kUM',
    linkedin: 'https://www.linkedin.com/in/arnav-kumar-761431243/',
  },
  resume: '/Arnav_Kumar_Palia_Resume.pdf',
  careerStart: '2024-06-01',
}

export const about = {
  paragraphs: [
    "I'm a software engineer who enjoys working across the whole stack, from the player that streams video onto a living-room TV to the services and APIs behind it.",
    "At Xperi, I build and maintain a React-based smart-TV (Tizen and webOS) and web app that delivers Live TV, VOD and nDVR recordings, with Shaka Player handling adaptive HLS/DASH playback and DRM. On the backend, I built a Spring Boot coupon management microservice on AWS DynamoDB, containerized with Docker and deployed on Kubernetes.",
    'Before that, at Thrifty AI, I built a Flask, React and PostgreSQL platform for creating AI-powered digital humans, with OpenAI function calling, knowledge-base retrieval and real-time Socket.IO messaging.',
  ],
  focus: [
    {
      icon: 'tv',
      title: 'Streaming front-ends',
      text: 'Smart-TV and web apps for Live TV, VOD and nDVR, with adaptive HLS/DASH playback, DRM and resilient error handling.',
    },
    {
      icon: 'server',
      title: 'Backend & APIs',
      text: 'Spring Boot microservices on AWS DynamoDB, shipped with Docker and Kubernetes, plus Flask and Express backends on PostgreSQL and MongoDB.',
    },
    {
      icon: 'spark',
      title: 'Real-time & AI',
      text: 'WebSocket and Socket.IO features, and OpenAI integrations with function calling and knowledge-base retrieval.',
    },
  ],
}

export const experience = [
  {
    company: 'Xperi',
    role: 'Software Engineer',
    period: 'Feb 2025 — Present',
    current: true,
    summary: 'Modernizing a streaming platform for smart TVs and the web.',
    points: [
      'Developed a Spring Boot Coupon Management microservice on AWS DynamoDB, handling unique coupon allocation and expiry validation, then containerized it with Docker and deployed it on Kubernetes.',
      'Built and maintain a React-based smart-TV/web application (Tizen and webOS) delivering Live TV, VOD, nDVR (recordings), one-pass recordings, parental controls and bookmarking.',
      'Integrated and customized Shaka Player as the core playback engine, configuring adaptive bitrate (ABR) behavior, buffering logic and UI controls for secure HLS/DASH delivery.',
      'Implemented DRM license fetching, retry mechanisms and structured error handling for playback resilience and content-security compliance across Live, VOD and nDVR streams.',
      'Debugged and resolved critical production playback issues under time pressure, improving streaming reliability, startup performance and viewer experience across TV devices.',
    ],
    tags: ['React', 'Shaka Player', 'HLS / DASH', 'DRM', 'Spring Boot', 'DynamoDB', 'Docker', 'Kubernetes'],
  },
  {
    company: 'Thrifty AI',
    role: 'Full Stack Developer',
    period: 'Jun 2024 — Jan 2025',
    current: false,
    summary: 'A platform for creating and managing AI-powered digital humans.',
    points: [
      'Built a full-stack platform using Flask, React and PostgreSQL that lets users create and manage custom AI-powered digital humans.',
      'Integrated the OpenAI API and further LLM capabilities, including function calling and knowledge-base retrieval, to power conversational, generative-AI features.',
      'Developed real-time communication features with Socket.IO, keeping persistent front-end/back-end connections.',
      'Implemented JWT-based authentication for secure, reliable access across the platform.',
    ],
    tags: ['Flask', 'React', 'PostgreSQL', 'OpenAI API', 'Socket.IO', 'JWT'],
  },
]

export const projects = [
  {
    title: 'Messaging App',
    kind: 'Real-time chat',
    art: 'chat',
    description:
      'A full-stack chat app with a Spring Boot backend and instant delivery over WebSockets.',
    points: [
      '14 REST endpoints for messaging, contacts and read receipts.',
      "Real-time messages and read receipts pushed to every one of a user's devices.",
    ],
    stack: ['Spring Boot', 'Java', 'WebSocket', 'React'],
    links: [{ label: 'Live demo', href: 'https://messaging-app-frontend-29c7.netlify.app/' }],
  },
  {
    title: 'TA Allocation System',
    kind: 'Campus platform · IIIT Delhi',
    art: 'network',
    description:
      'A React and Express website that streamlines Teaching Assistant allocation at IIIT Delhi.',
    points: [
      'Separate views for Admins, Professors and Students.',
      'Two-way OTP authentication and automated emails for allocations and deallocations.',
    ],
    stack: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    // Swap in the repository URL if you want to link the project directly.
    links: [{ label: 'GitHub', href: 'https://github.com/Arnav-kUM' }],
  },
  {
    title: 'Real Estate Aggregator',
    kind: 'Marketplace',
    art: 'home',
    description:
      'A marketplace where users can list, buy and sell properties, with a virtual payment flow.',
    points: [
      'Virtual payment system and two-way OTP authentication.',
      'JWT auth plus safeguards against script injection and SQL injection.',
    ],
    stack: ['React', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    links: [{ label: 'GitHub', href: 'https://github.com/Arnav-kUM' }],
  },
]

export const skills = [
  {
    icon: 'code',
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Python', 'SQL'],
  },
  {
    icon: 'layers',
    title: 'Frameworks',
    items: ['React', 'Spring Boot', 'Express.js', 'Django', 'Flask', 'Tailwind CSS'],
  },
  {
    icon: 'signal',
    title: 'Streaming & Smart TV',
    items: ['Shaka Player', 'HLS', 'DASH', 'DRM', 'Adaptive bitrate (ABR)', 'Tizen', 'webOS'],
  },
  {
    icon: 'database',
    title: 'Data & Architecture',
    items: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'REST APIs', 'Microservices', 'WebSockets'],
  },
  {
    icon: 'package',
    title: 'Libraries',
    items: ['Redux', 'Socket.IO', 'JWT', 'Axios', 'node-cron', 'threads', 'SweetAlert'],
  },
  {
    icon: 'wrench',
    title: 'Developer Tools',
    items: [
      'Git',
      'GitHub',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'AWS',
      'Firebase',
      'JavaFX',
      'VirtualBox',
      'VS Code',
      'IntelliJ',
    ],
  },
]

export const education = [
  {
    school: 'Indraprastha Institute of Information Technology Delhi',
    short: 'IIIT Delhi',
    degree: 'B.Tech in Computer Science and Design',
    period: 'Aug 2020 — Jun 2024',
    location: 'Delhi',
  },
  {
    school: 'Kendriya Vidyalaya Vigyan Vihar',
    short: 'KV Vigyan Vihar',
    degree: 'Class XII · CBSE · 84.6%',
    period: 'Apr 2019 — Mar 2020',
    location: 'Delhi',
  },
]

// Scrolling strip under the hero.
export const marquee = [
  'React',
  'Spring Boot',
  'Shaka Player',
  'HLS / DASH',
  'DRM',
  'Microservices',
  'Docker',
  'Kubernetes',
  'DynamoDB',
  'TypeScript',
  'Java',
  'Flask',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
  'Socket.IO',
  'OpenAI API',
  'Redux',
  'AWS',
  'Jenkins',
]
