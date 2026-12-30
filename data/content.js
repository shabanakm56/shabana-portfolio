// Edit this file to update the whole site.
export const profile = {
  name: "Shabana",
  title: "Aspiring Software Engineer | Python, React, AI & Test Automation",
  tagline:
  "I build responsive web interfaces, automate the tests that keep software reliable, turn data into decisions, and build AI applications.",
  
  about: [
    "I am a Computer Science Engineering graduate who builds end to end: a clean front end in React and JavaScript, Python with FastAPI or Django behind it, and PostgreSQL or MySQL underneath.",
    "I care about reliability. I design test cases, automate them with Selenium and pytest, and verify behaviour across browsers with BrowserStack and Selenium Grid.",
    "I also turn raw data into decisions. I clean it in Python, analyse it with SQL and report it in Power BI. In one retail analysis, every sale with a discount above 40% made a loss.",
    "I also build AI applications. Secure Knowledge Assistant answers questions from documents, using only the ones each user is allowed to read. JD Analyzer Agent compares job descriptions with my skills.",
  ],
  location: "Malappuram, Kerala, India",
  email: "shabanakm56@gmail.com",
  phone: "+91 9061975453",
  linkedin: "https://www.linkedin.com/in/shabana03",
  github: "https://github.com/shabanakm56",
};

export const projects = [
  {
    name: "Secure Knowledge Assistant: AI Document Assistant with Access Control",
    stack: ["Python", "FastAPI", "RAG", "PostgreSQL", "Gemini API", "React", "Docker"],
    problem: "An organisation's documents are not all meant for everyone, so an AI assistant should not answer from a file the user is not allowed to read.",
    solution: "A web application that answers questions from uploaded documents and shows the source of each answer. The database filters documents by role and department before the AI writes an answer.",
    contribution: "Designed, built, tested and deployed the full application: back end, front end, database, access rules and admin pages.",
    outcome: "Live online, with 53 automated tests. The first version scored 50 out of 50 on a custom accuracy test.",
    live: "https://secure-knowledge-assistant.onrender.com",
    github: "https://github.com/shabanakm56/secure-knowledge-assistant",
    featured: true,
  },

  {
    name: "JD Analyzer Agent: LLM Agent for Job Description Matching",
    stack: ["Python", "Gemini API", "Tool Calling", "JSON"],
    problem: "Checking by hand whether a job description fits my skills is slow and inconsistent.",
    solution: "An LLM agent that reads a job description, decides on its own to call a get_my_skills tool, and returns structured JSON: role type, required skills, matching skills, missing skills and a fit score. Every run is logged to JSONL, and a batch script writes all results to CSV.",
    contribution: "Designed and built the agent, the tool, the system prompt, retry and model-fallback logic, and the run logging.",
    outcome: "Tested on real job descriptions across roles such as AI Engineering and QA Automation, with failures found and fixed, including empty-input answers and a wrong missing-skill result.",
    github: "https://github.com/shabanakm56/jd-analyzer-agent",
  },

  {
    name: "QA Test Automation (Codecraft Infotech Internship)",
    stack: ["Python", "Selenium WebDriver", "pytest", "BrowserStack"],
    problem: "A shopping website must work the same way on every browser and phone, and login errors must be caught early.",
    solution: "Tested a demo shopping site by hand across 8 user flows on Chrome, Firefox, Edge and Safari. Then automated login, sorting and cart tests with Selenium and pytest.",
    contribution: "Wrote the test cases, built the automated tests and documented the results during my QA internship.",
    outcome: "All 10 login tests passed, and 6 more tests ran on 6 browser and device setups using BrowserStack, including a real iPhone and a Galaxy phone.",
    github: "https://github.com/shabanakm56/CODECRAFT_QA_03",
  },

  {
    name: "Retail Sales Performance Analysis",
    stack: ["Python", "pandas", "MySQL", "Excel", "Power BI"],
    problem: "A store can sell a lot and still lose money, so it needs to know which products, regions and discounts earn a profit.",
    solution: "Cleaned 9,994 order lines from a public Kaggle dataset in Python, answered 8 business questions with SQL, and built a 4-page interactive Power BI dashboard.",
    contribution: "Did the full analysis: data cleaning, charts, SQL queries, Excel pivot tables and dashboard design.",
    outcome: "Found that every sale with a discount above 40% made a loss, and that Furniture had high sales (742K) but little profit (18K).",
    github: "https://github.com/shabanakm56/retail-sales-analysis",
  },

  {
    name: "EVESTA: Location-Based Event Recommendation And Discovery Platform using AI",
    stack: ["Django", "MySQL", "Flutter", "Android Studio"],
    problem: "People find it hard to discover events happening near them.",
    solution: "An AI-based platform that recommends nearby events from the user's location, with a user-friendly interface.",
    contribution: "Designed and built as a team: recommendation logic, UI, and real-time data handling with performance optimization.",
    outcome: "Delivered as a working final-year team project.",
  },

  {
    name: "SAP Tracker: Student Assessment & Performance Tracker",
    stack: ["Python", "MySQL", "Android Studio"],
    problem: "Tracking student academic performance and assessments is hard to do consistently.",
    solution: "A mobile application with assessment management and progress monitoring features.",
    contribution: "Developed the application as part of a team.",
    outcome: "Completed as a college mini project. Research published in IRJMETS (March 2025).",
  },

  {
    name: "Personal Portfolio Website",
    stack: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    problem: "Projects across development, QA and data needed one place where a recruiter can see them quickly.",
    solution: "A responsive portfolio site with all content managed from a single data file.",
    contribution: "Designed, built and deployed the site.",
    outcome: "Live at shabana-portfolio-ten.vercel.app.",
    live: "https://shabana-portfolio-ten.vercel.app",
  },
];

export const skills = {
  "Web & Mobile Development": ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Flutter", "Responsive Web Design", "REST APIs"],
  "Back-End & Data": ["Python", "FastAPI", "Django", "SQL", "PostgreSQL", "MySQL", "Power BI"],
  "QA & Test Automation": ["Manual Testing", "Test Case Design", "Functional Testing", "Negative Testing", "Cross-Browser Testing", "Responsive Testing", "Selenium WebDriver", "pytest", "BrowserStack"],
  "AI & LLM": ["RAG", "Vector Search", "LLM Tool Calling", "Prompt Engineering", "Gemini API", "Structured JSON Output"],
  "Tools": ["Git", "GitHub", "VS Code", "PyCharm", "Jupyter Notebook", "Docker", "Neon", "Render", "Vercel", "Android Studio", "Claude"],
  "Office Tools": ["Microsoft Excel", "Pivot Tables", "Microsoft Word", "Microsoft PowerPoint"],
};

export const education = [
  { title: "B.Tech, Computer Science and Engineering", place: "KMCT College of Engineering, KTU", when: "2026", note: "CGPA 7.06" },
  { title: "Higher Secondary Education", place: "GHSS Thadathilparamba, Kerala", when: "2022" },
  { title: "SSLC", place: "EMEA Higher Secondary School, Kerala", when: "2020" },
];

export const certifications = [
  { title: "Career Essentials in Generative AI", place: "Microsoft and LinkedIn Learning", when: "Nov 2026" },
  { title: "GenAI Powered Data Analytics Job Simulation", place: "Tata (Forage)", when: "Jun 2026" },
  { title: "Cyber Security and Ethical Hacking", place: "Metaloop Global IT Services", when: "Jun 2025" },
];
