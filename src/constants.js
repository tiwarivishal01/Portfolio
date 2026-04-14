// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import cLogo from "./assets/tech_logo/c.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import vercelLogo from "./assets/tech_logo/vercel.png";
import Emailjs from "./assets/tech_logo/emailjs-logo.png";
import Auth0 from "./assets/tech_logo/auth0-logo.png";
import CMC from "./assets/tech_logo/CMC-logo.png";
import Hostinger from "./assets/tech_logo/hostinger-logo.png";
import AWS from "./assets/tech_logo/AWS-logo.png";
import MaterialUi from "./assets/tech_logo/materialUi-logo.png";
import Leaflet from "./assets/tech_logo/leaflet-logo.png";
import EJS from "./assets/tech_logo/ejs-logo.png";

// Project Section Logo's
const Giflix = "https://via.placeholder.com/300x200?text=Giflix";
const BookPulse = "https://via.placeholder.com/300x200?text=BookPulse";
const StockPulse = "https://via.placeholder.com/300x200?text=StockPulse";
const MeetPulse = "https://via.placeholder.com/300x200?text=MeetPulse";
const Foodify = "https://via.placeholder.com/300x200?text=Foodify";

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "EJS", logo: EJS },
    ],
  },
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Emailjs", logo: Emailjs },
      { name: "Auth0", logo: Auth0 },
      { name: "Cloudinary", logo: CMC },
      { name: "Hostinger", logo: Hostinger },
      { name: "AWS", logo: AWS },
      { name: "MaterialUi", logo: MaterialUi },
      { name: "React Leaflet", logo: Leaflet },
    ],
  },
];

export const projects = [
  {
    id: 0,
    title: "Foodify – Where Hunger Meets Happiness",
    description:
      "Foodify is a modern online food ordering platform that connects users with their favorite restaurants in just a few clicks. From quick bites to full meals, Foodify makes food ordering simple, fast, and reliable, delivering delicious food right to your doorstep.",
    image: Foodify,
    tags: ["React JS", "MongoDB", "ExpressJS", "NodeJS"],
    github: "https://github.com/tufailsarovar/Foodify",
    webapp: "https://foodify-myjz.vercel.app/",
  },
  {
    id: 1,
    title: "MeetPulse – Real-Time Meeting & Chatting Platform",
    description:
      "MeetPulse is a smart meeting management system designed to simplify scheduling, attendance tracking, and session monitoring. It helps users organize meetings efficiently and view all activity in a clean, intuitive dashboard.",
    image: MeetPulse,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap","NodeJS", "ExpressJS", "MongoDB"],
    github: "https://github.com/tufailsarovar/MeetPulse",
    webapp: "https://meet-pulse-tufail.vercel.app/",
  },
  {
    id: 2,
    title: "BookPulse - Fuel your passion for books.",
    description:
      "BookPulse is a modern, user-friendly online bookstore platform designed to enhance the book-buying and reading experience. It allows users to browse, search, review, and purchase books seamlessly. The platform features personalized recommendations, category-based filtering, and an interactive interface that connects readers with the stories they love.",
    image: BookPulse,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap"],
    github: "https://github.com/tufailsarovar/BookPulse",
    webapp: "https://book-pulse-two.vercel.app/",
  },
  {
    id: 3,
    title: "StockPulse - Smart Insights for Smarter Investments.",
    description:
      "StockPulse is an intelligent stock market analysis platform that captures the real-time pulse of financial markets. It provides users with deep insights into stock trends, market movements, and investor sentiment through data visualization and analytics. By combining live market data, predictive algorithms, and user-friendly dashboards, StockPulse empowers investors and traders to make informed decisions with confidence. Whether tracking individual stocks or monitoring the overall market mood, StockPulse keeps users ahead of the curve in today’s fast-paced trading environment.",
    image: StockPulse,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind-CSS", "NodeJS", "ExpressJS", "MongoDB"],
    github: "https://github.com/tufailsarovar/StockPulse",
    webapp: "https://stockpulse-six.vercel.app/",
  },
  {
    id: 4,
    title: "Giflix – Be Animated",
    description:
      "Giflix is a dynamic and responsive web application built with React that allows users to explore, search, and share trending GIFs seamlessly. The platform delivers an engaging user experience with real-time data fetching and smooth UI animations, offering a fast and interactive way to discover visual content. Designed with a modern interface and optimized performance, Giflix reflects my focus on creating intuitive and visually appealing digital experiences.",
    image: Giflix,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "Tailwind-CSS", "API"],
    github: "https://github.com/tufailsarovar/Giflix",
    webapp: "https://giflix.vercel.app/",
  },
];
