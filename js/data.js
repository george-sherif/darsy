// Course dataset: each course is an object inside the courses array.
// Adding a new object here automatically renders a new card on the catalogue page.

const courses = [
  {
    id: "html",
    title: "HTML and CSS Basics",
    category: "Programming",
    level: "Beginner",
    hours: 20,
    price: 600,
    students: 1240,
    teacher: "Eng. Eman Samy",
    tags: ["HTML5", "CSS", "Flexbox"],
    about: "Start from an empty file and end up with a page that looks right on a phone and on a laptop.",
    modules: ["Page structure", "Text and links", "Images and lists", "CSS basics", "Flexbox", "A small page"]
  },
  {
    id: "js",
    title: "JavaScript Basics",
    category: "Programming",
    level: "Beginner",
    hours: 24,
    price: 700,
    students: 1580,
    teacher: "Eng. Mostafa Asem",
    tags: ["Variables", "Functions", "Arrays", "DOM"],
    about: "The language behind every button on this site. Variables, functions, arrays and how to change a page.",
    modules: ["Variables", "Functions", "Arrays", "Objects", "The DOM", "Events", "Small project"]
  },
  {
    id: "modern-js",
    title: "New in JavaScript",
    category: "Programming",
    level: "Intermediate",
    hours: 12,
    price: 800,
    students: 420,
    teacher: "Eng. Yousef Lashin",
    tags: ["ES2024", "ES2025", "ES2026"],
    about: "What changed in the last few versions of JavaScript and which of it is worth using in a normal project.",
    modules: ["Object.groupBy", "toSorted", "Math.sumPrecise", "Iterator helpers", "What we skipped"]
  },
  {
    id: "figma",
    title: "Design with Figma",
    category: "Design",
    level: "Beginner",
    hours: 16,
    price: 650,
    students: 910,
    teacher: "Eng. Nour Adel",
    tags: ["Figma", "Wireframes", "Colours"],
    about: "Draw the pages before writing them. Frames, colours, text sizes and a simple clickable prototype.",
    modules: ["Frames", "Colour and text", "Components", "Prototype"]
  },
  {
    id: "sql",
    title: "SQL and Databases",
    category: "Data",
    level: "Beginner",
    hours: 22,
    price: 600,
    students: 1300,
    teacher: "Eng. Ibrahim Khalil",
    tags: ["SQL", "Tables", "Joins"],
    about: "Turn a problem into tables and then ask the tables questions.",
    modules: ["Tables", "SELECT", "WHERE", "Joins", "Grouping", "Normalisation"]
  },
  {
    id: "linux",
    title: "Linux Commands",
    category: "Networks",
    level: "Beginner",
    hours: 14,
    price: 450,
    students: 1470,
    teacher: "Eng. Mostafa Asem",
    tags: ["Bash", "Files", "Permissions"],
    about: "Files, permissions and processes from the terminal instead of clicking through folders.",
    modules: ["Files and folders", "Permissions", "Processes", "Pipes"]
  },
  {
    id: "networks",
    title: "Networks Basics",
    category: "Networks",
    level: "Intermediate",
    hours: 30,
    price: 900,
    students: 640,
    teacher: "Eng. Ahmed Fathy",
    tags: ["OSI", "TCP/IP", "Subnetting"],
    about: "How a packet gets from one machine to another, and why subnetting matters.",
    modules: ["OSI model", "TCP/IP", "Addressing", "Subnetting", "Routing"]
  },
  {
    id: "english",
    title: "Technical English",
    category: "Languages",
    level: "Beginner",
    hours: 10,
    price: 400,
    students: 520,
    teacher: "Ms. Dalia Mansour",
    tags: ["Writing", "Presentations"],
    about: "Write a bug report and a README that somebody else can actually follow.",
    modules: ["Vocabulary", "Bug reports", "README", "Presenting"]
  },
  {
    id: "security",
    title: "Web Security Basics",
    category: "Networks",
    level: "Beginner",
    hours: 18,
    price: 750,
    students: 860,
    teacher: "Eng. Salma Youssef",
    tags: ["Security", "XSS", "HTTPS"],
    about: "Common web risks and how to avoid them: XSS, SQL injection and safe authentication.",
    modules: ["How Attacks Work", "XSS & Injection", "Auth & Sessions", "HTTPS & Headers"]
  }
];
