const courses = [
  {
    id: 1,
    title: "HTML and CSS Basics",
    category: "Programming",
    level: "Beginner",
    teacher: "Eng. Farhan Samy",
    hours: 20,
    description: "Start from an empty file and end up with a page that looks right on a phone or on a laptop.",
    modules: ["HTML structure", "CSS styling", "Layout with Flexbox"],
    tags: ["HTML5", "CSS3", "Flexbox"],
    students: 1240,
    price: 600
  },
  {
    id: 2,
    title: "JavaScript Basics",
    category: "Programming",
    level: "Beginner",
    teacher: "Eng. Miralda Ameen",
    hours: 24,
    description: "The language behind every button on this site. Variables, functions, arrays and how to change a page.",
    modules: ["Variables and types", "Functions", "Arrays", "Changing the page"],
    tags: ["Variables", "Functions", "Arrays", "DOM"],
    students: 1580,
    price: 700
  },
  {
    id: 3,
    title: "New in JavaScript",
    category: "Programming",
    level: "Intermediate",
    teacher: "Eng. Yousef Farhan",
    hours: 12,
    description: "What changed in the last few versions of JavaScript and which of it is worth using in a normal project.",
    modules: ["ES2022 features", "ES2023 features", "ES2024 features"],
    tags: ["ES2024", "ES2023", "ES2022"],
    students: 420,
    price: 800
  },
  {
    id: 4,
    title: "Design with Figma",
    category: "Design",
    level: "Beginner",
    teacher: "Eng. Noura Adel",
    hours: 16,
    description: "Draw the pages before writing them. Frames, colours, text sizes and a simple clickable prototype.",
    modules: ["Frames and layout", "Colours and text", "Clickable prototype"],
    tags: ["Figma", "Wireframes", "Colours"],
    students: 910,
    price: 650
  },
  {
    id: 5,
    title: "SQL and Databases",
    category: "Data",
    level: "Beginner",
    teacher: "Eng. Ibrahim Khalil",
    hours: 22,
    description: "Turn a problem into tables and then ask the tables questions.",
    modules: ["Tables and keys", "Writing queries", "Joins"],
    tags: ["SQL", "Tables", "Joins"],
    students: 1300,
    price: 600
  },
  {
    id: 6,
    title: "Linux Commands",
    category: "Networks",
    level: "Beginner",
    teacher: "Eng. Mostafa Ameen",
    hours: 14,
    description: "Files, permissions and processes from the terminal instead of clicking through folders.",
    modules: ["Files and folders", "Permissions", "Processes"],
    tags: ["Bash", "Files", "Permissions"],
    students: 1470,
    price: 450
  },
  {
    id: 7,
    title: "Databases & SQL",
    category: "Backend",
    teacher: "Dr. Khaled Mostafa",
    hours: 30,
    description: "Design tables, query data with SQL and connect it to your application.",
    modules: ["Tables & Keys", "SELECT & JOIN", "Indexes", "CRUD from Code"],
    tags: ["sql", "database", "crud"]
  },
  {
    id: 8,
    title: "Web Security Basics",
    category: "Security",
    teacher: "Eng. Salma Youssef",
    hours: 18,
    description: "Common web risks and how to avoid them: XSS, SQL injection and safe authentication.",
    modules: ["How Attacks Work", "XSS & Injection", "Auth & Sessions", "HTTPS & Headers"],
    tags: ["security", "auth", "https"]
  }
];

export default courses;
