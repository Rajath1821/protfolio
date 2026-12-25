export const PERSONAL_INFO = {
  brandName: 'RAJATHESH.',
  fullName: 'S Rajathesh Bhat',
  subtitle: 'MCA Student | Technology Enthusiast',
  heroIntro:
    "I'm currently pursuing my Master of Computer Applications at The National Institute of Engineering, Mysuru. I enjoy exploring new technologies, developing creative projects and continuously improving my technical knowledge.",
  typingPhrases: [
    'Welcome to My Portfolio',
    'Passionate About Technology',
    'Building Creative Projects',
    'Exploring New Technologies',
    'Always Learning and Growing',
  ],
  email: 'rajathmkt95@gmail.com',
  phone: '+91 8904695721',
  location: 'Mysuru, Karnataka, India',
  githubUsername: 'Rajath1821',
  githubUrl: 'https://github.com/Rajath1821',
  // Set your real LinkedIn URL in .env (VITE_LINKEDIN_URL) or directly here when ready.
  linkedinUrl: import.meta.env.VITE_LINKEDIN_URL || '',
  profilePhoto: '/profile.jpg',
  resumePath: '/resume.pdf',
  resumeFileName: 'S_Rajathesh_Bhat_Resume.pdf',
};

export const ABOUT_CONTENT = {
  paragraphs: [
    "I'm S Rajathesh Bhat, currently pursuing my Master of Computer Applications (MCA) at The National Institute of Engineering, Mysuru. I completed my Bachelor of Computer Applications (BCA) in Software Development and Web Design from Srinivas University.",
    'I am interested in technology, programming and developing practical applications. I enjoy working on academic projects, exploring different technologies and improving my technical and problem-solving abilities.',
    'I believe in continuous learning, creativity and building solutions that address real-world problems.',
  ],
  infoCards: [
    { label: 'Full Name', value: 'S Rajathesh Bhat', icon: 'User' },
    { label: 'Current Education', value: 'Master of Computer Applications', icon: 'GraduationCap' },
    { label: 'College', value: 'The National Institute of Engineering, Mysuru', icon: 'Building2' },
    { label: 'Location', value: 'Mysuru, Karnataka, India', icon: 'MapPin' },
    { label: 'BCA University', value: 'Srinivas University', icon: 'BookOpen' },
    { label: 'Achievement', value: 'Best Performer 2025', icon: 'Award' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    accent: 'from-blue-500/20 to-cyan-500/10',
    skills: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'PHP', icon: 'php' },
      { name: 'C', icon: 'c' },
    ],
  },
  {
    title: 'Frontend Development',
    accent: 'from-violet-500/20 to-blue-500/10',
    skills: [
      { name: 'HTML5', icon: 'html5' },
      { name: 'CSS3', icon: 'css3' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React.js', icon: 'react' },
    ],
  },
  {
    title: 'Backend Development',
    accent: 'from-emerald-500/20 to-blue-500/10',
    skills: [
      { name: 'Flask', icon: 'flask' },
      { name: 'PHP', icon: 'php' },
    ],
  },
  {
    title: 'Database Management',
    accent: 'from-sky-500/20 to-indigo-500/10',
    skills: [
      { name: 'SQL', icon: 'sql' },
      { name: 'MySQL', icon: 'mysql' },
    ],
  },
  {
    title: 'AI and Machine Learning',
    accent: 'from-purple-500/20 to-pink-500/10',
    skills: [
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Deep Learning', icon: 'dl' },
      { name: 'YOLOv8n', icon: 'yolo' },
      { name: 'CNN', icon: 'cnn' },
      { name: 'VGG16', icon: 'vgg16' },
      { name: 'ResNet10', icon: 'resnet10' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Keras', icon: 'keras' },
      { name: 'OpenCV', icon: 'opencv' },
    ],
  },
  {
    title: 'Development Tools',
    accent: 'from-amber-500/20 to-blue-500/10',
    skills: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Jupyter Notebook', icon: 'jupyter' },
      { name: 'Arduino IDE', icon: 'arduino' },
    ],
  },
];

export const EDUCATION_TIMELINE = [
  {
    institution: 'The National Institute of Engineering, Mysuru',
    degree: 'Master of Computer Applications (MCA)',
    duration: '2025 – Present',
    cgpa: '7.43',
    status: 'Current',
    highlights: [
      'Pursuing postgraduate studies in Computer Applications.',
      'Focusing on software engineering, database systems, and applied machine learning.',
    ],
  },
  {
    institution: 'Srinivas University, Mangalore',
    degree: 'Bachelor of Computer Applications (BCA)',
    duration: '2022 – 2025',
    cgpa: '9.14',
    status: 'Completed',
    highlights: [
      'Specialized in Software Development and Web Design.',
      'Recognized with the Best Performer 2025 award.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'wastify',
    title: 'WASTIFY – AI-Based Waste Segregation and Smart Monitoring System',
    shortTitle: 'WASTIFY',
    category: 'AI & IoT System',
    visualTheme: 'emerald',
    description:
      'WASTIFY is an AI-powered smart waste segregation system that identifies waste using a YOLOv8n deep learning model and automatically operates a waste bin using Arduino.',
    features: [
      'AI-based waste classification',
      'Dry and wet waste identification',
      'Camera-based image capture',
      'Image upload and prediction',
      'YOLOv8n object detection',
      'Confidence threshold to reject uncertain predictions',
      'Arduino Uno integration',
      'Servo-controlled automatic bin lids',
      'Ultrasonic sensors for bin fill-level monitoring',
      'RGB LED indicators',
      'Buzzer alerts',
      'LCD display',
      'Web dashboard for prediction and monitoring',
    ],
    performance: [
      '95% overall accuracy on a 500-image test set',
      'Approximately 25 ms inference time per image',
    ],
    technologies: [
      'Python',
      'YOLOv8n',
      'Ultralytics',
      'OpenCV',
      'Flask',
      'PySerial',
      'Arduino',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/Rajath1821/wastify-',
    liveUrl: '',
  },
  {
    id: 'rg-fire-flex-gym',
    title: 'RG FIRE FLEX GYM – Fitness and Gym Website',
    shortTitle: 'RG FIRE FLEX GYM',
    category: 'Web Application & Portal',
    visualTheme: 'blue',
    description:
      'Smart Gym Management System & Member Portal built for RG Flex Fire Fitness in Mysuru, combining a responsive public website with dedicated Member and Admin portals.',
    features: [
      'Responsive gym landing page showcasing facilities, trainers, and membership plans',
      'Interactive contact and membership inquiry form connected to Admin Messages',
      'Separate Member Portal with digital holographic QR/barcode gym pass',
      'Member profile management, password updates, and personal attendance log',
      'Downloadable & printable Member Registration PDF pass (jsPDF & html2canvas)',
      'Admin Dashboard with member search, status filters, and 17-field member registration',
      'Simulated door turnstile QR pass scanner, CSV export, and PDF records',
    ],
    performance: [],
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
      'jsPDF',
      'html2canvas',
      'qrcode.react',
    ],
    githubUrl: 'https://github.com/Rajath1821/rg-flex-fire-fitness',
    liveUrl: 'https://rg-flex-fire-fitness.vercel.app',
  },
  {
    id: 'eventify-hub',
    title: 'Eventify Hub – E-Commerce Web Application',
    shortTitle: 'Eventify Hub',
    category: 'E-Commerce Platform',
    visualTheme: 'violet',
    description:
      'Eventify Hub is an e-commerce web platform where users can browse and purchase event-related products.',
    features: [
      'Product catalogue',
      'Add-to-cart functionality',
      'Shopping cart management',
      'Product quantity updates',
      'Checkout functionality',
      'Database integration',
    ],
    performance: [],
    technologies: ['HTML', 'CSS', 'PHP', 'MySQL', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'apartment-visitor',
    title: 'Apartment Visitor Management System',
    shortTitle: 'Visitor Management',
    category: 'Database & Web App',
    visualTheme: 'cyan',
    description:
      'A web-based application designed to log, track and manage apartment visitors with secure login and role-based access.',
    features: [
      'Visitor management',
      'Secure login',
      'Role-based access',
      'Visitor record management',
      'Database normalization',
      'SQL triggers and assertions',
    ],
    performance: [],
    technologies: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: '',
    liveUrl: '',
  },
  {
    id: 'brain-tumor',
    title: 'Brain Tumor Classification Using Deep Learning',
    shortTitle: 'Brain Tumor AI',
    category: 'Deep Learning',
    visualTheme: 'purple',
    description:
      'A deep learning-based application that classifies brain tumors into four categories using MRI images.',
    features: [
      'MRI image upload',
      'Four-category tumor classification',
      'CNN-based image classification',
      'VGG16 architecture',
      'ResNet10 architecture',
      'Real-time prediction through a web application',
    ],
    performance: [],
    technologies: ['Python', 'TensorFlow', 'Keras', 'Flask', 'NumPy'],
    githubUrl: '',
    liveUrl: '',
  },
];

export const ACHIEVEMENTS_AND_COURSES = {
  achievements: [
    {
      title: 'Best Performer 2025',
      subtitle: 'Academic & Project Excellence Recognition',
      detail: 'Awarded Best Performer 2025 for consistent academic dedication and practical project work.',
    },
    {
      title: 'Best Project Award – Wastify',
      subtitle: 'AI & Smart Monitoring Recognition',
      detail:
        'Recognized for Wastify, an AI-powered smart bin that sorts dry and wet waste with 95% accuracy using YOLOv8n and tracks bin fill levels live through a web dashboard.',
    },
  ],
  internships: [
    {
      role: 'Full Stack Developer Intern',
      organization: 'CodeLab Systems, Mangalore',
      description: 'Completed internship focused on full stack web application development.',
    },
  ],
  courses: [
    {
      title: 'PHP Web Development',
      category: 'Backend & Server-Side Web',
      description: 'Server-side scripting, session handling, form processing, and MySQL database integration.',
    },
    {
      title: 'Python Programming',
      category: 'Core Programming & Scripting',
      description: 'Data structures, object-oriented programming, automation, and problem-solving in Python.',
    },
    {
      title: 'Full Stack Development',
      category: 'End-to-End Web Applications',
      description: 'Building responsive frontends, backend logic, and relational database architectures.',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];
