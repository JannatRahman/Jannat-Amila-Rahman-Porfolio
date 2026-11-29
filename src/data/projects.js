import p7 from "@/assets/bloodbridge.png";
import p8 from "@/assets/drivemart.png";
import p9 from "@/assets/beautyvault.jpg";
import p10 from "@/assets/bookvibe.png";
import p11 from "@/assets/digiTools.jpg";
import p12 from "@/assets/SkillSphere.png";
import p13 from "@/assets/tracker.png";
import p14 from "@/assets/playStore.jpg";
import p15 from "@/assets/image-new.jpg";
import p16 from "@/assets/issue-tracker.png"
import p17 from "@/assets/digitool.png"
import p18 from "@/assets/banking-app.jpg"

const projects = [
  {
    img: p18,
    title: "Trustora Bank",
    desc: "Trustora Bank is a full-stack digital banking management application built to simulate real-world banking operations. It provides a centralized platform where customers can manage their bank accounts, transfer funds, submit deposit and withdrawal requests, apply for loans, and monitor their financial activities.",
    tags: ["TypeScript", "Next.js", "Node.js", "MongoDB", "React.js","Redux Toolkit", "Recharts", "API", "RBAC", "FinTech","Tailwind CSS"],
    category: "Fullstack",
    live: "https://trustora-bank.vercel.app/",
    github: "https://github.com/JannatRahman/TrustoraBank",
    challenges: "Implementing secure authentication and role-based access control for three user roles, maintaining financial data consistency during transactions, preventing duplicate transfers and unauthorized access, designing a reliable MongoDB database architecture, handling transaction PIN security and recovery, and integrating real-time financial analytics with production data.",
    improvements: "Integrate real-time payment gateways, implement push and email notifications for transactions and account activities, add multi-factor authentication, introduce AI-powered fraud detection, expand financial analytics and reporting, add multi-language support, and develop a mobile banking application using React Native for broader accessibility.",
  },

  {
    img: p7,
    title: "BloodBridge",
    desc: "Full-stack blood donation platform connecting donors, volunteers, and recipients through a secure role-based system with Stripe payments.",
    tags: ["JavaScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "Tailwind CSS"],
    category: "Fullstack",
    live: "https://blood-bridge-client-five.vercel.app/",
    githubClient: "https://github.com/JannatRahman/blood-bridge-client",
    githubServer: "https://github.com/JannatRahman/blood-bridge-server",
    challenges: "Implementing real-time blood availability tracking across multiple blood banks was complex. Integrating Stripe payment flows securely while maintaining role-based access for donors, volunteers, and recipients required careful architecture. Managing state across a multi-step donation workflow also posed significant challenges.",
    improvements: "Add push notifications for urgent blood requests, implement a map-based donor finder using geolocation, add multi-language support, and build a mobile app version using React Native for broader accessibility.",
  },
  {
    img: p8,
    title: "DriveMart",
    desc: "Full-stack car marketplace with advanced search, filtering, sorting, pagination, and personalized analytics dashboard.",
    tags: ["TypeScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "Tailwind CSS"],
    category: "Fullstack",
    live: "https://typescript-car-marketplace-client.vercel.app/",
    githubClient: "https://github.com/JannatRahman/typescript-car-marketplace-client",
    githubServer: "https://github.com/JannatRahman/typescript-car-marketplace-server",
    challenges: "Building type-safe API endpoints with TypeScript across both client and server demanded rigorous type definitions. Implementing performant search and filtering with compound queries on MongoDB required careful indexing. The analytics dashboard with real-time data aggregation was the most complex feature to optimize.",
    improvements: "Add AI-powered car price estimation, implement WebSocket for real-time chat between buyers and sellers, add vehicle history reports integration, and build an admin dashboard with comprehensive marketplace analytics.",
  },
  {
    img: p9,
    title: "BeautyVault",
    desc: "Modern, premium e-commerce web application tailored for beauty and cosmetic products with an elegant UI, seamless animations, user authentication, and AI-powered recommendations.",
    tags: ["JavaScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "BetterAuth"],
    category: "Fullstack",
    live: "https://beautyvault-client.vercel.app/",
    githubClient: "https://github.com/JannatRahman/beauty-vault-client",
    githubServer: "https://github.com/JannatRahman/beauty-vault-server",
    challenges: "Creating a visually stunning UI that matched premium beauty brand aesthetics while maintaining performance was challenging. Integrating BetterAuth for seamless authentication flows and building the AI recommendation engine that suggests products based on skin type and preferences required deep experimentation.",
    improvements: "Implement virtual try-on using AR, add a subscription box feature, integrate customer reviews with photo uploads, build a loyalty rewards program, and add live chat support for beauty consultations.",
  },
  {
    img: p15,
    title: "StudyNook",
    desc: "Full-stack study room booking platform that enables students to discover, book, and manage study rooms through a secure, responsive, and intuitive interface.",
    tags: ["JavaScript", "Next.js", "React.js", "MongoDB", "Express.js", "Node.js", "BetterAuth"],
    category: "Fullstack",
    live: "https://studynook.vercel.app/",
    githubClient: "https://github.com/JannatRahman/studynook-client-server",
    githubServer: "https://github.com/JannatRahman/studynook-server",
    challenges: "Building a real-time room availability system that updates across multiple concurrent users was complex. Managing booking states, handling time-slot conflicts, and designing a role-based system for room owners vs students required careful data modeling and state management.",
    improvements: "Add in-app messaging between students and room owners, implement a calendar sync feature with Google Calendar, add payment integration for premium rooms, and build a review and rating system for study spaces.",
  },
  {
    img: p12,
    title: "SkillSphere",
    desc: "Modern online learning platform where users can explore trending courses, discover top instructors, and enroll in skill-based programs with a focus on responsive design and clean UI.",
    tags: ["JavaScript", "Next.js", "React.js", "Tailwind CSS", "HeroUI"],
    category: "Frontend",
    live: "https://skill-sphere-kappa.vercel.app/",
    githubClient: "https://github.com/JannatRahman/SkillSphere",
    challenges: "Designing a visually engaging course catalog that loads quickly while handling large datasets of course information was a challenge. Creating smooth page transitions and responsive layouts across all breakpoints using HeroUI components required careful planning.",
    improvements: "Add a progress tracking dashboard for enrolled courses, implement a certification system, integrate live video sessions for instructors, and add AI-powered course recommendations based on user interests.",
  },
  {
    img: p11,
    title: "KeenKeeper",
    desc: "Modern contact management app designed to track user interaction activities such as text messages, calls, and video calls with a clean timeline-based UI.",
    tags: ["JavaScript", "Next.js", "React.js", "Tailwind CSS", "DaisyUI"],
    category: "Frontend",
    live: "https://kin-keeper-rosy.vercel.app/",
    githubClient: "https://github.com/JannatRahman/KinKeeper",
    challenges: "Designing an intuitive timeline interface that dynamically renders different activity types was complex. Managing state efficiently with React Context API across multiple contact profiles while keeping the UI responsive required careful architecture.",
    improvements: "Add push notification reminders for follow-ups, implement a search and filter system for contacts, add export functionality, and integrate with phone contacts for automatic syncing.",
  },
  {
    img: p17,
    title: "DigiTools",
    desc: "Modern e-commerce cart application that enables users to browse products, add items to their cart, view the total price in real time, and complete purchases through a clean interface.",
    tags: ["JavaScript", "React.js", "Tailwind CSS"],
    category: "Frontend",
    live: "https://github.com/JannatRahman/digitools-platform",
    githubClient: "https://github.com/JannatRahman/digitools",
    challenges: "Building a performant cart system that updates totals in real time without unnecessary re-renders required careful state management. Ensuring smooth add-to-cart animations and responsive product layouts across devices was also a key challenge.",
    improvements: "Add user accounts to save cart state, implement product search and filtering, add a wishlist feature, integrate a payment gateway, and build an admin dashboard for inventory management.",
  },
 
  {
    img: p16,
    title: "IssueTracker",
    desc: "Responsive GitHub issue management application that allows users to browse and search GitHub-style issues, filter them by status, and view detailed issue information through API integration.",
    tags: ["JavaScript", "React.js", "Tailwind CSS"],
    category: "Frontend",
    live: "https://jannatrahman.github.io/GitHub-ISSUE-TRACKER/",
    githubClient: "https://github.com/JannatRahman/GitHub-ISSUE-TRACKER",
    challenges: "Handling GitHub API rate limits while maintaining a smooth search and filter experience required implementing debouncing and caching strategies. Displaying complex issue data with markdown formatting in a clean, readable layout was also challenging.",
    improvements: "Add user authentication for personalized issue tracking, implement real-time updates via webhooks, add label and milestone management, and build a dashboard with issue statistics and trends.",
  },
  {
    img: p10,
    title: "Book Vibe",
    desc: "Responsive book browsing app where users can explore their favorite books, browse collections, and download to read them.",
    tags: ["JavaScript", "Tailwind CSS", "HTML"],
    category: "Frontend",
    live: "https://book-vibe-jv2ah3vde-jannatrahman1290-2981s-projects.vercel.app/",
    githubClient: "https://github.com/JannatRahman/Book-Vibe",
    challenges: "Creating a fast and responsive book browsing experience with vanilla technologies required efficient DOM manipulation. Implementing smooth download functionality and responsive card layouts without a framework pushed my CSS and JavaScript skills.",
    improvements: "Add a reading list feature, implement book search with autocomplete, add user reviews and ratings, and create a responsive navigation system for genre filtering.",
  },
  {
    img: p13,
    title: "JobTracker",
    desc: "Responsive job tracking application that allows users to manage job applications by marking them as Interview or Rejected, track statistics through a dashboard, and update counts in real time.",
    tags: ["JavaScript", "HTML", "Tailwind CSS"],
    category: "Frontend",
    live: "https://jannatrahman.github.io/job-application-tracker/",
    githubClient: "https://github.com/JannatRahman/job-application-tracker",
    challenges: "Building a real-time dashboard that updates statistics instantly when job statuses change required efficient event handling. Managing application state without a framework while keeping the UI responsive and interactive was the main challenge.",
    improvements: "Add calendar view with deadline visualization, implement recurring task reminders, add file attachments for resumes and cover letters, and integrate email notifications for application updates.",
  },
  {
    img: p14,
    title: "PlayStore",
    desc: "A pixel-perfect Google Play Store clone featuring app listings, search functionality, categories, download app and detailed app pages.",
    tags: ["JavaScript", "Tailwind CSS", "HTML"],
    category: "Frontend",
    live: "https://play-store-one.vercel.app/",
    githubClient: "https://github.com/JannatRahman/Play-Store",
    challenges: "Replicating the exact look and feel of the Google Play Store required meticulous attention to spacing, typography, and color. Implementing performant search with debouncing and handling large lists of apps with virtual scrolling pushed my frontend skills.",
    improvements: "Add user reviews and ratings system, implement app install tracking, add a wishlist feature, and build an admin dashboard for app management.",
  },
];

export default projects;
