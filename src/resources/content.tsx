import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Vishal",
  lastName: "Singh",
  name: "Vishal Singh",
  role: "Product Designer & Product Builder",
  avatar: "/images/avatar.png",
  email: "vvishal5297@gmail.com",
  location: "Asia/Kolkata",
  languages: ["English", "Hindi"],
  locale: "en",
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>Notes on product design, UI/UX systems, and rapid prototyping</>,
};

const backToTop: BackToTop = {
  label: "Back to top",
};

const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  {
    name: "Resume / CV",
    icon: "document",
    link: "/Vishal_Singh_CV.pdf",
    essential: true,
  },
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/letentvish",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/visualux",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal",
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name} — Portfolio`,
  description: `Portfolio of ${person.name}, ${person.role}`,
  headline: <>Taking products from problem statement to live application</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">AstroDash</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured case study
        </Text>
      </Row>
    ),
    href: "/work/astrodash-vedic-life-navigation",
  },
  subline: (
    <>
      I'm {person.firstName}, a Product Designer &amp; Product Builder. I design agentic
      applications that give users clear control over agent outcomes, taking products from a single
      problem statement and solution all the way to live, working applications.
    </>
  ),
  availability: "Open to Product Design & UI/UX roles",
  ticker: [
    "Design systems",
    "Interface design",
    "Prototyping",
    "Front-end engineering",
    "Motion",
    "Agentic frameworks",
    "Decision frameworks",
  ],
  contact: {
    title: "Have a project or role in mind?",
    description: "I'm open to product design, UI/UX, and rapid prototyping collaborations.",
    links: ["Email", "LinkedIn", "Resume / CV"],
  },
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in India`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Maths (Hons) graduate and self-taught designer with 4+ years in UI/UX and 1+ year designing
        agentic applications. I design the human side of AI: what people put in, what they get back,
        and the control they have over agent outcomes, taking products from a single problem
        statement and solution to live, working applications.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "MultipliersKraft",
        timeframe: "Jan 2026 - Present",
        role: "Product Designer",
        achievements: [
          <>
            Collaborated directly with the founder as sole product designer to turn initial product
            vision into production-ready software experiences.
          </>,
          <>
            Conducted end-to-end user research, mapped multi-role user flows, and designed complex
            interaction architectures for multi-tenant SaaS tools.
          </>,
          <>
            Built high-fidelity interactive prototypes in Next.js, TypeScript, and Tailwind CSS,
            eliminating handoff ambiguity and accelerating release velocity.
          </>,
        ],
        images: [],
      },
      {
        company: "Independent",
        timeframe: "2024 - Present",
        role: "UI/UX Designer & Rapid Prototyper",
        achievements: [
          <>
            Designed and prototyped 4 end-to-end AI-powered products, from wireframes and design
            tokens to live, testable web applications.
          </>,
          <>
            Focused on human-centered AI UX: transparent recommendation cards, progressive
            disclosure, and clear decision-making interfaces.
          </>,
          <>
            Created modular component libraries and responsive layouts across desktop and mobile
            viewports.
          </>,
        ],
        images: [
          {
            src: "/images/projects/astrodash/astrodash_app_showcase_1797236213295.jpg",
            alt: "AstroDash App Showcase",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/watchmatch/watchmatch-ai-scout.jpg",
            alt: "WatchMatch AI Scout Interface",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Bachelor of Science (B.Sc. Hons) in Mathematics",
        description: (
          <>
            Grounded in quantitative logic, analytical problem-solving, and structured systems
            thinking.
          </>
        ),
      },
    ],
  },
  technical: {
    display: true,
    title: "Core Skills",
    skills: [
      {
        title: "UI/UX Design & Design Systems",
        description: (
          <>
            0-to-1 product strategy, user journey mapping, information architecture, Figma design
            tokens, and high-fidelity visual systems.
          </>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        images: [
          {
            src: "/images/projects/watchmatch/watchmatch-taste-passport.jpg",
            alt: "WatchMatch CineTaste Passport UI",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/shaktivibe/shaktivibe-showcase.jpg",
            alt: "ShaktiVibe Wellness App Showcase",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Rapid Prototyping & 2D Animation",
        description: (
          <>
            Translating design concepts directly into interactive prototypes and fluid 2D motion
            sequences with Figma, Framer Motion, Next.js, and TypeScript.
          </>
        ),
        tags: [
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "TypeScript",
            icon: "javascript",
          },
        ],
        images: [
          {
            src: "/images/projects/astrodash/astrodash_voice_agent_v2_1797236703053.jpg",
            alt: "AstroDash Voice Agent UI",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Agentic UX & AI Workflows",
        description: (
          <>
            Where the agent acts, where the human decides, and what the interface shows in between:
            agent topology, human-in-the-loop flows, failure states, and trust patterns.
          </>
        ),
        tags: [
          {
            name: "Agentic UX",
            icon: "sparkle",
          },
        ],
        images: [
          {
            src: "/images/projects/watchmatch/watchmatch-ai-scout.jpg",
            alt: "WatchMatch AI Scout Interface",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Frameworks & Decision Models",
        description: (
          <>
            Turning vague questions into structured models with dimensions, weights, and rules a
            system can compute and explain clearly: psychometric frameworks, scoring models, and
            explainability.
          </>
        ),
        tags: [
          {
            name: "Decision Models",
            icon: "grid",
          },
        ],
        images: [
          {
            src: "/images/projects/potentialpath/dashboard.jpg",
            alt: "PotentialPath Decision Framework",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and prototyping...",
  description: `Read what ${person.name} has been designing recently`,
  mobileToc: {
    title: "On this page",
  },
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `UI/UX design and rapid prototyping case studies by ${person.name}`,
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `Visuals by ${person.name}`,
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  viewer: {
    display: true,
    deepLink: true,
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  images: [],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
