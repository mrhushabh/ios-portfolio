// ============================================================
//  PORTFOLIO DATA — Edit this file to update your portfolio!
//  Just change the values below and refresh the browser.
// ============================================================

const PORTFOLIO = {

    // ----------------------------------------------------------
    //  PERSONAL INFO
    // ----------------------------------------------------------
    name: "Rhushabh Madurwar",
    firstName: "Rhushabh",
    title: "iOS Developer",
    tagline: "USC '25",
    email: "rushmadurwar@gmail.com",
    phone: "+1 213-681-2321",

    // Set to true if you're looking for jobs, false to hide the badge
    openToWork: true,

    // Hero section subtitle (supports HTML like &amp; for &)
    heroSubtitle: `iOS Developer &amp; MS CS grad from USC, building native mobile 
        experiences with Swift, SwiftUI &amp; the Apple ecosystem.`,

    // ----------------------------------------------------------
    //  SOCIAL LINKS  (use "#" as placeholder if not ready yet)
    // ----------------------------------------------------------
    social: {
        github: "https://github.com/mrhushabh",
        linkedin: "https://www.linkedin.com/in/rhushabh-madurwar/"
        // twitter: "#",
    },

    // ----------------------------------------------------------
    //  TECH PILLS  (shown in hero section)
    // ----------------------------------------------------------
    heroPills: [
        { icon: "\uF8FF", label: "Swift" },
        { icon: "\u2630", label: "SwiftUI" },
        { icon: "\uD83D\uDCF1", label: "UIKit" },
        { icon: "\u2699", label: "MVVM" },
        { icon: "\uD83D\uDE80", label: "CoreML" },
        { icon: "\uD83D\uDE80", label: "AWS" },
    ],

    // ----------------------------------------------------------
    //  ABOUT SECTION
    // ----------------------------------------------------------
    about: {
        heading: "Building native iOS apps that solve real problems.",
        bio: [
            `I'm Rhushabh — an iOS Developer with an MS in Computer Science from the 
            University of Southern California. From architecting native SwiftUI dashboards 
            at USC to building AI-powered chat apps and stock trading platforms, I thrive 
            on turning complex ideas into clean, performant mobile experiences.`,

            `My toolkit spans Swift, SwiftUI, UIKit, CoreML, Combine, and the broader 
            Apple ecosystem. I've also worked across the full stack with Python, Flask, 
            React, and AWS — so I understand the big picture, not just the front end.`,
        ],
        // The Swift code snippet shown in the about card
        codeSnippet: {
            structName: "Developer",
            fields: [
                { name: "name", value: '"Rhushabh"' },
                { name: "role", value: '"iOS Developer"' },
                { name: "school", value: '"USC \'25"' },
                { name: "loves", value: '"Swift & AI"' },
            ],
        },
        stats: [
            { number: "1+", label: "Years Exp" },
            { number: "6+", label: "Apps Built" },
            { number: "2", label: "Degrees" },
        ],
    },

    // ----------------------------------------------------------
    //  SKILLS  (6 cards)
    //  accent: CSS color for the top-border glow
    //  iconBg: background color for the icon circle
    //  icon:   emoji or HTML entity for the icon
    // ----------------------------------------------------------
    skills: [
        {
            title: "Swift & SwiftUI",
            accent: "#ff9f0a",
            iconBg: "rgba(255, 159, 10, 0.1)",
            icon: "\u261E",
            description: "Building modern, declarative UIs with SwiftUI, Combine for reactive data flow, and Swift Concurrency for async operations.",
            tags: ["Swift", "SwiftUI", "Combine", "Async/Await", "Objective-C"],
        },
        {
            title: "UIKit & Apple Frameworks",
            accent: "#0a84ff",
            iconBg: "rgba(10, 132, 255, 0.1)",
            icon: "\uD83D\uDEE0",
            description: "Deep expertise in UIKit, AVFoundation, Vision Framework, CoreML, and WebKit for rich native experiences.",
            tags: ["UIKit", "CoreML", "Vision", "AVFoundation", "WebKit"],
        },
        {
            title: "Architecture & Patterns",
            accent: "#30d158",
            iconBg: "rgba(48, 209, 88, 0.1)",
            icon: "\uD83D\uDCDA",
            description: "Clean, scalable codebases with MVVM, modular architecture, OOP principles, and Agile workflows.",
            tags: ["MVVM", "Core Data", "OOP", "Agile", "Git"],
        },
        {
            title: "Backend & Cloud",
            accent: "#bf5af2",
            iconBg: "rgba(191, 90, 242, 0.1)",
            icon: "\u2601",
            description: "Full-stack capable — REST APIs, Supabase, Firebase, Flask, Node.js, and AWS deployment (EC2, S3, CloudFront).",
            tags: ["REST APIs", "Supabase", "Firebase", "AWS", "Flask", "Node.js"],
        },
        {
            title: "Languages & Web",
            accent: "#ff453a",
            iconBg: "rgba(255, 69, 58, 0.1)",
            icon: "\uD83D\uDCBB",
            description: "Polyglot developer: Swift, Python, Kotlin, Java, JavaScript/TypeScript, and cross-platform thinking.",
            tags: ["Python", "Kotlin", "Java", "JavaScript", "TypeScript", "React"],
        },
        {
            title: "Data & ML",
            accent: "#64d2ff",
            iconBg: "rgba(100, 210, 255, 0.1)",
            icon: "\uD83D\uDCC8",
            description: "On-device ML with CoreML, NLP pipelines, and data layer expertise across MongoDB, MySQL, and Postgres.",
            tags: ["CoreML", "NLP", "MongoDB", "MySQL", "Postgres", "Kafka"],
        },
    ],

    // ----------------------------------------------------------
    //  EXPERIENCE  (ordered top-to-bottom as you want them shown)
    // ----------------------------------------------------------
    experience: [
        {
            role: "Software Developer",
            company: "Easley-Dunn Productions, Inc.",
            location: "San Jose, USA",
            date: "Feb 2026 — Present",
            description: `Engineered a multi-screen SwiftUI app with full auth flow, camera
                integration, and live settlement tracking, reducing bill splitting time from
                5 minutes of manual entry to under 30 seconds per receipt. Integrated Supabase
                Realtime subscriptions into SwiftUI views, keeping friend balances and
                settlement states in sync across devices instantly, with offline read support
                via SwiftData local caching.`,
            tech: ["Swift", "SwiftUI", "Supabase", "SwiftData", "Realtime"],
        },
        {
            role: "Student Developer (Mobile)",
            company: "University of Southern California",
            location: "Los Angeles, USA",
            date: "May 2024 — Dec 2025",
            description: `Architected a native iOS dashboard using SwiftUI and MVVM for
                integration health and system metrics. Built a log tracking module with
                Combine & URLSession, reducing issue resolution time by 40%. Deployed on
                AWS (EC2, S3, CloudFront) with 99.9% uptime, and optimized legacy systems
                to boost overall performance by 25%.`,
            tech: ["Swift", "SwiftUI", "MVVM", "Combine", "AWS", "Python"],
        },
        {
            role: "Software Developer Intern",
            company: "Hudson Advisors L.P.",
            location: "New York, USA",
            date: "May 2025 — Aug 2025",
            description: `Built a Tax Compliance Tracker using .NET and Blazor UI, enabling
                efficient management of compliance deliverables. Integrated Power BI dashboards
                within the CRM to deliver real-time visibility.`,
            tech: [".NET", "Blazor", "Power BI", "CRM"],
        },
        {
            role: "Software Engineering Intern",
            company: "PTC Inc.",
            location: "Pune, India",
            date: "Jul 2022 — Jun 2023",
            description: `Developed Python automation scripts with Selenium, BeautifulSoup, 
                and Kafka for Help Center web pages, reducing manual effort by 75%. Designed 
                a Kafka-based event-driven architecture for real-time content updates with 
                low-latency data synchronization.`,
            tech: ["Python", "Kafka", "Selenium", "Event-Driven"],
        },
        {
            role: "iOS Developer & ML Researcher",
            company: "Pune University",
            location: "Pune, India",
            date: "Sep 2022 — May 2023",
            description: `Engineered an iOS app using SwiftUI and CoreML to deploy 
                custom-trained CNN and RNN models for real-time handwriting digitization. 
                Architected an on-device OCR pipeline with Apple's Vision Framework, cutting 
                data processing latency by 40%. Built a mobile-first scanning interface with 
                UIKit and AVFoundation.`,
            tech: ["Swift", "SwiftUI", "CoreML", "Vision", "UIKit", "AVFoundation"],
        },
    ],

    // ----------------------------------------------------------
    //  PROJECTS
    //  The FIRST project is rendered as the "featured" card.
    //  screenGradient: gradient for the iPhone screen mockup
    //  previewBg:      gradient for the card background
    //  glowColor:      radial glow color
    //  screenIcon:     emoji shown inside the phone screen
    //  demo:           YouTube or video demo link (leave empty or omit to hide)
    // ----------------------------------------------------------
    projects: [
        {
            featured: true,
            type: "AI Chat iOS App",
            title: "NeverGone",
            description: `An AI-powered chat app with real-time SSE streaming, progressive 
                text rendering, and stream cancellation using Swift Concurrency. Backend built 
                on Supabase with Edge Functions, Postgres migrations, and Row Level Security. 
                Integrated Gemini API for streaming chat responses and AI-powered conversation 
                summarization.`,
            tech: ["Swift", "SwiftUI", "Supabase", "Gemini API", "Swift Concurrency"],
            screenGradient: "linear-gradient(135deg, #0a84ff 0%, #5e5ce6 100%)",
            previewBg: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
            glowColor: "rgba(10, 132, 255, 0.3)",
            screenIcon: "\uD83D\uDCAC",
            github: "https://github.com/mrhushabh/Interview-Assignment",
            appStore: "",  // leave empty to hide App Store button
            demo: "https://www.youtube.com/watch?v=qV8aeACZUmI",      // YouTube demo link (leave empty to hide)
        },
        {
            type: "Receipt Splitting iOS App",
            title: "BillIt",
            description: `Scan a receipt, split it with friends, done. Uses on-device Apple
                Vision to read the receipt, a Python/FastAPI service to pull out the items and
                totals, and a Supabase/Postgres backend to keep everyone's balances in sync.`,
            tech: ["Swift", "SwiftUI", "Vision", "Python", "FastAPI", "Supabase", "PostgreSQL"],
            screenGradient: "linear-gradient(135deg, #ffd60a 0%, #ff9500 100%)",
            previewBg: "linear-gradient(135deg, #2a2210 0%, #2e1e0e 100%)",
            glowColor: "rgba(255, 214, 10, 0.3)",
            screenIcon: "🧾",
            github: "https://github.com/mrhushabh/billit",
            demo: "https://l.gotourl.es/l/029f74b06ec234245a097a30a346bd09495c242f?notrack=1&u=13825524",
        },
        {
            type: "iOS + Web App",
            title: "Stockplay",
            description: `Cross-platform stock trading and portfolio analysis app. SwiftUI 
                iOS app + MERN stack web app with Finnhub APIs for real-time data, MongoDB 
                for portfolio management, and HighCharts/WebKit for interactive financial 
                visualizations.`,
            tech: ["SwiftUI", "React", "Flask", "Node.js", "MongoDB", "REST API"],
            screenGradient: "linear-gradient(135deg, #30d158 0%, #00c7be 100%)",
            previewBg: "linear-gradient(135deg, #1a2a1a 0%, #162e16 100%)",
            glowColor: "rgba(48, 209, 88, 0.3)",
            screenIcon: "\uD83D\uDCC8",
            github: "https://github.com/mrhushabh/iOS_StockApp",
            demo: "https://www.youtube.com/watch?v=F8raFihjc6c",      // YouTube demo link
        },
        {
            type: "NLP + iOS App",
            title: "ChatDB",
            description: `Natural language to database queries. Python NLP engine using NLTK 
                converts plain English into SQL/NoSQL queries. iOS frontend in Swift with 
                SwiftUI & UIKit for intuitive query input, with Flask backend integration for 
                real-time execution and result visualization.`,
            tech: ["Swift", "SwiftUI", "UIKit", "Python", "Flask", "NLP"],
            screenGradient: "linear-gradient(135deg, #bf5af2 0%, #ff375f 100%)",
            previewBg: "linear-gradient(135deg, #2a1a2a 0%, #2e1636 100%)",
            glowColor: "rgba(191, 90, 242, 0.3)",
            screenIcon: "\uD83D\uDDE3",
            github: "#",
            demo: "",      // YouTube demo link
        },
        {
            type: "iOS Apps",
            title: "Habit Tracker & To-Do List",
            description: `Two productivity-focused iOS apps for managing goals and habits. 
                Built with modular architecture and Core Data persistence for scalability 
                and a seamless user experience.`,
            tech: ["Swift", "SwiftUI", "UIKit", "Core Data", "MVVM"],
            screenGradient: "linear-gradient(135deg, #ff9f0a 0%, #ff375f 100%)",
            previewBg: "linear-gradient(135deg, #2a2a1a 0%, #2e2e16 100%)",
            glowColor: "rgba(255, 159, 10, 0.3)",
            screenIcon: "\u2705",
            github: "https://github.com/mrhushabh/iOSapp_HabitTracker",
            demo: "",      // YouTube demo link
        },
    ],
};
