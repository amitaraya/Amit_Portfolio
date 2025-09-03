import { 
  FaReact, FaHtml5, FaCss3Alt, FaSass, FaBootstrap, FaGitAlt, FaGithub, FaNpm, 
  FaNodeJs 
} from "react-icons/fa";
import { 
  SiJavascript, SiTypescript, SiRedux, SiAxios, SiJest, SiTestinglibrary, SiCypress,
  SiWebpack, SiVite, SiBabel, SiMongodb, SiExpress, SiGraphql, SiTailwindcss,
  SiStyledcomponents, SiStorybook, SiEslint, SiPrettier,
  SiNextdotjs, SiGatsby, SiFirebase, SiDocker, SiKubernetes, SiPostman, SiVitest,
  SiMui,
  // FluentLogo24Filled
} from "react-icons/si";
import { VscVscode,VscJson } from "react-icons/vsc";  // ✅ Correct import


export const workTimelineData = {
  timelineName: "Work Experience",
  items: [
    {
      year: "April 2025 - Present",
      icon: "💼",
      title: "Comviva",
      description:["Comviva is a leading global provider of technology solutions, specializing in mobility, digital financial services, telecom platforms, and customer engagement tools. Headquartered in Gurgaon, India, with significant presence in Bangalore, Mumbai and international offices across Africa, Middle East, Europe, the U.S., and beyond, Comviva serves clients in over 100 countries",
      "Founded in 1999 as Bharti Telesoft, the company merged with CellCloud in 2002, rebranded to Comviva in 2009, and became part of Tech Mahindra in 2012"
    ],
      project: "ViZigoo",
      projectDescription:
        "ViZigoo is a comprehensive telecom solution designed to streamline and enhance various aspects of telecom operations. It offers a suite of tools and features that cater to the needs of telecom operators, service providers, and enterprises, enabling them to manage their networks, services, and customer interactions more efficiently.",
      roles: [
        "Developed Skelton for Automated Testing using tech: Robot Framework + Selenium + Python. & heled in inhanding the project flow testing faster",
        "Helped to improve load time of application by using: GOOGLE LIGHTHOUSE",
        "Developed Configurator cum Dashboard to keep track on apllication for telecomProject(ViGigo)",
        "Worked closely with the Mobile Dev Team to develop ViGigoo mobile version using React Native.",
        "Automated case and document notifications, enhancing workflow efficiency."
      ]
    },
    {
      year: "May 2021 - April 2024",
      icon: "🏢",
      title: "NEC Software Solutions Pvt. Ltd.",
      description:
        "NEC Corporation is a global leader in integrating IT and network technologies, driving innovation under its brand statement, 'Orchestrating a brighter world.' For more information, visit [NEC](http://www.nec.com).",
      project:
        "Workzone (WZ) | Case & Document Management System (Govt. of Denmark)",
      projectDescription:
        "Workzone (WZ) is a Case and Document Management add-on for Microsoft 365, initially developed for the Denmark Government. Running for over 25 years, it plays a crucial role in their technical ecosystem. WZ was re-engineered using modern technologies, transitioning from .NET and C# to React.js, Redux-Saga, and Fluent-UI. Additionally, I collaborated with the Mobile Dev Team to develop WZ for mobile platforms using React Native, Redux, Headless.js, and O-Data. We also built a Configurator App for managing content controls.",
      roles: [
        "Developed and maintained responsive Mobile & Web applications using React Native and React.JS, HTML, CSS, and JS, TS, MS- Fluient-UI, MS-Azure, Git.",
        "Implemented Redux for efficient state management and improved application performance.",
        "Integrated WZ as a Microsoft 365 add-on, enabling users to manage cases and documents within MS Office, Teams, Outlook, and Calendar.",
        "Worked closely with the Mobile Dev Team to develop Workzone’s mobile version using React Native.",
        "Automated case and document notifications, enhancing workflow efficiency."
      ]
    },
    {
      year: "Dec 2018 - May 2021",
      icon: "🔗",
      title: "MoBIt Technologies Pvt. Ltd.",
      description:
        "Started my career as an internship in the IT industry with MoBIt Technologies.",
      project: " Transport Management System | Transport domain",
      projectDescription:
        "Transport Management System (TMS) is a web-based application designed to streamline and optimize transportation operations. It provides real-time tracking, route optimization, and efficient management of transport resources.",
      roles: [
        "Developed and maintained web applications using React.js, HTML, CSS, and JavaScript.",
        "Collaborated with cross-functional teams to gather requirements and implement features.",
        "Participated in code reviews and contributed to improving code quality.",
        "Worked on integrating RESTful APIs for data retrieval and manipulation."
      ]
    }
  ]
};



export const studyTimelineData = {
   timelineName: "Education History",
  items: [
    {
      year: "April 2017 - October 2018",
      icon: "🎓",
      title: "Post Graduation - (P.G.T.D)",
      description: "Completed PG in CAD / CAM from TRTC, Patna (BHAR)",
    detail: "Completed PG in CAD / CAM from TRTC, Patna (BHAR)",
  },
  {
    year: "July 2012 - August 2016",
    icon: "🎓",
    title: "B.Tech",
    description: "Graduated from Roorkee College of Engineering, Roorkee (U.K).",
    detail: "Graduated from Roorkee College of Engineering, Roorkee (U.K).",
  },
  {
    year: "July 2009 - 2011",
    icon: "📖",
    title: "Intermediate ( 10+2th )",
    description: "Completed 12th from NIOS",
    detail: "Completed 12th from NIOS",
  },
  {
    year: "May 2009 - May 2010",
    icon: "📚",
    title: "Matriculation (10th)",
    description: "Completed 10th from JMV Residential School,Patna (Bihar).",
    detail: "Completed 10th from JMV Residential School,Patna (Bihar).",
  },
]};

export const moreInfo = [
  { content: "Built and maintained responsive single-page applications (SPA) using React.js, improving user experience and reducing page load times by 30%." },
  { content: "Ensured cross-browser compatibility and responsive design for desktop and mobile users." },
  { content: "Integrated RESTful APIs and handled asynchronous data flow using Axios and Fetch API." },
  { content: "Utilized React hooks (useState, useEffect, useReducer) to manage component lifecycle and logic efficiently." },
  { content: "Implemented state management solutions using Redux and React's built-in Context API to streamline data handling across the application." },
  { content: "Developed reusable UI components and styled them using CSS3, SASS, and Bootstrap." },
  { content: "Optimized application performance by identifying and resolving bottlenecks and improving load times." },
  { content: "Collaborated with backend developers to design and implement RESTful APIs and integrate them into the application." },
  { content: "Conducted code reviews and provided constructive feedback to improve code quality and maintainability." },
  { content: "Participated in daily stand-ups and sprint planning meetings to discuss project requirements and timelines." },
  { content: "Worked closely with QA engineers to identify and resolve bugs and ensure the application's stability." },
  { content: "Deployed applications to cloud platforms like Netlify and Heroku and monitored their performance." },
  { content: "Implemented unit and integration tests using Jest and React Testing Library to ensure code quality and reliability." },
  { content: "Continuously learned and adopted new technologies and best practices to improve development processes." },
  { content: "Contributed to open-source projects and collaborated with the developer community to share knowledge and insights." },
  { content: "Provided technical support and guidance to junior developers and interns to help them grow and succeed." },
  { content: "Participated in hackathons and coding challenges to enhance problem-solving skills and creativity." },
  { content: "Attended tech conferences and workshops to stay updated on the latest trends and advancements in web development." },
  { content: "Engaged in online courses and tutorials to learn new technologies and expand my skill set." },
  { content: "Actively participated in tech meetups and networking events to connect with industry professionals and build relationships." },
  { content: "Volunteered as a mentor at coding boot camps and hackathons to help aspiring developers learn and grow." },
];

export const techSkills = [
  // Core Frontend
  { skill: "React.js", short: "React", icon: <FaReact color="#150290ff" /> },
  { skill: "React Native", short: "Native", icon: <FaReact color="#61DBFB" /> },
  { skill: "Next.js", short: "Next", icon: <SiNextdotjs color="#000000" /> },
  { skill: "JavaScript (ES6+)", short: "JS", icon: <SiJavascript color="#f7df1e" /> },
  { skill: "TypeScript", short: "TS", icon: <SiTypescript color="#3178c6" /> },
  { skill: "HTML5", short: "HTML", icon: <FaHtml5 color="#e34c26" /> },
  { skill: "CSS3", short: "CSS", icon: <FaCss3Alt color="#264de4" /> },
  { skill: "SASS / SCSS", short: "SASS", icon: <FaSass color="#cc6699" /> },
  { skill: "TailwindCSS", short: "Tailwind", icon: <SiTailwindcss color="#06b6d4" /> },
  { skill: "Styled Components", short: "SC", icon: <SiStyledcomponents color="#db7093" /> },
  { skill: "Bootstrap", short: "BS", icon: <FaBootstrap color="#7952b3" /> },
  { skill: "Material UI", short: "MUI", icon: <SiMui color="#007fff" /> },
  // { skill: "Fluent UI", short: "Fluent", icon: <FluentLogo24Filled color="#0078d4" /> },

  // State Management
  { skill: "Redux", short: "Redux", icon: <SiRedux color="#764abc" /> },
  { skill: "Context API", short: "Ctx", icon: <VscJson color="#f0db4f" /> },

  // APIs
  { skill: "RESTful APIs", short: "REST", icon: <SiAxios color="#5a29e4" /> },
  { skill: "Axios", short: "Axios", icon: <SiAxios color="#5a29e4" /> },
  { skill: "GraphQL", short: "GraphQL", icon: <SiGraphql color="#e10098" /> },
  { skill: "Postman", short: "Postman", icon: <SiPostman color="#ef5b25" /> },

  // Node + Backend (light touch since you’re frontend-focused)
  { skill: "Node.js", short: "Node", icon: <FaNodeJs color="#339933" /> },
  { skill: "Express.js", short: "Express", icon: <SiExpress color="#000000" /> },
  { skill: "MongoDB", short: "MongoDB", icon: <SiMongodb color="#47a248" /> },
  { skill: "Firebase", short: "Firebase", icon: <SiFirebase color="#ffca28" /> },

  // Testing
  { skill: "Jest", short: "Jest", icon: <SiJest color="#99425b" /> },
  { skill: "React Testing Library", short: "RTL", icon: <SiTestinglibrary color="#e33332" /> },


  // Build Tools
  { skill: "Webpack", short: "Webpack", icon: <SiWebpack color="#8dd6f9" /> },
  { skill: "Vite", short: "Vite", icon: <SiVite color="#646cff" /> },
  { skill: "Babel", short: "Babel", icon: <SiBabel color="#f9dc3e" /> },

  // Productivity
  { skill: "Storybook", short: "SB", icon: <SiStorybook color="#ff4785" /> },
  { skill: "ESLint", short: "ESLint", icon: <SiEslint color="#4b32c3" /> },
  { skill: "Prettier", short: "Prettier", icon: <SiPrettier color="#f7b93e" /> },

  // DevOps / Tools
  { skill: "Git", short: "Git", icon: <FaGitAlt color="#f34f29" /> },
  { skill: "GitHub", short: "GH", icon: <FaGithub /> },
  { skill: "NPM", short: "NPM", icon: <FaNpm color="#cb3837" /> },
  { skill: "VS Code", short: "VSCode", icon: <VscVscode color="#0078d7" /> },
  { skill: "Docker", short: "Docker", icon: <SiDocker color="#2496ed" /> },
  { skill: "Kubernetes", short: "K8s", icon: <SiKubernetes color="#326ce5" /> },

  // Agile Practices
  { skill: "Agile", short: "Agile", icon: <SiCypress color="#00a86b" /> },
  { skill: "Scrum", short: "Scrum", icon: <SiCypress color="#00a86b" /> },
  { skill: "Kanban", short: "Kanban", icon: <SiCypress color="#00a86b" /> },
  { skill: "CI/CD", short: "CI/CD", icon: <SiCypress color="#00a86b" /> },
];

export const LanguagesIntrests = [
  { content: "I can efficiently communicate in HINDI & ENGLISH" },
  { content: "I love Gardening & Traveling" },
  { content: "Love to do Mediteation & Yoga Sometime...." },
  { content: "I am a good listener & a quick learner" },
]

export const contactInfo = [
  { content: "Email: aamit.wincent@gmail.com" },
  { content: "Phone: +91-7464060122" },
  { content: "Address: Bangalore, India" },
]