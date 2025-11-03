import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Logo, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Anabel",
  lastName: "Henshaw",
  name: `Anabel Henshaw`,
  role: "Marketing Strategist & CRM Leader",
  avatar: "/images/avatar.jpg",
  email: "anabelhenshaw@gmail.com",
  location: "Africa/Lagos", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English"], // optional: Leave the array empty if you don't want to display languages
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/anabelhenshaw/",
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@anabelhenshaw",
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:anabelhenshaw@gmail.com`,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio showcasing ${person.role} work and case studies`,
  headline: <>Marketing Strategist & CRM Leader — <br />Turning Insight into Impact</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Case Studies</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work",
  },
  subline: (
    <>
      Hi, I'm Anabel. I help brands build relationships that drive growth through storytelling, data, and empathy.
      <br /><br />
      Let's build better customer experiences together.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        Anabel is a marketing strategist and CRM leader focused on building customer relationships
        that drive growth. She blends storytelling, data, and empathy to create campaigns that
        reactivate, retain, and expand customer value across the lifecycle.
        <br /><br />
        Her work style is empathetic, data-informed, and strategy-driven. She believes that the
        best marketing comes from understanding not just what customers buy, but why they buy—and
        using that insight to build relationships that last. Whether it's reactivating dormant customers,
        launching new products, or building cross-brand ecosystems, Anabel approaches each challenge
        with a combination of analytical rigor and human understanding.
        <br /><br />
        What drives her? The belief that connecting people with purpose—through meaningful campaigns,
        thoughtful segmentation, and authentic storytelling—is how brands build lasting relationships
        and sustainable growth.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Jollof.com",
        timeframe: "2023 - 2024",
        role: "CRM Lead",
        achievements: [
          <>
            Reactivated 280+ customers with a lifecycle retention campaign; boosted repeat orders by 15%.
          </>,
          <>
            Designed cross-sell strategy across brands (Jollof + EBS + Afrofusion) to lift AOV by 24%.
          </>,
          <>
            Built comprehensive ecosystem marketing approach, increasing cross-brand purchases by 156%.
          </>,
          <>
          Designed and implemented a CRM system to streamline customer data management and improve operational efficiency.
          </>,
          <>
          Implemented a data-driven approach to customer segmentation, enabling targeted marketing campaigns that increased engagement by 30%.
          </>,
          <>
          Launched acquisition and retention campaign for Wallet & Pay4Me; achieved 42% user activation rate.
        </>,
        <>
          Built engagement programs with clear messaging and data-driven segmentation, improving retention by 18%.
        </>,
        <>
          Simplified payment flow communication, resulting in 35% improvement in completion rates.
        </>,
        ],
        images: [
          {
            src: "/images/projects/project-01/2149337291.jpg",
            alt: "Lifecycle campaign visuals",
            width: 16,
            height: 9, 
          },
        ],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "University of Calabar",
        description: <>BSc. Computer Science (2018 - 2022)</>,
      },
      {
        name: "Microverse",
        description: <>Full Stack Web Development (2025 - 2025)</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "CRM & Lifecycle",
        description: (
          <>Segmentation, automation, journeys, retention, win-back, cross-sell, A/B testing.</>
        ),
        tags: [
          { name: "HubSpot", icon: "hubspot" },
          { name: "Salesforce", icon: "salesforce" },
          { name: "Zoho", icon: "zoho" },
        ],
        images: [],
      },
      {
        title: "Data & Analytics",
        description: (
          <>Excel, GA, cohort analysis, dashboards, KPI frameworks for lifecycle health.</>
        ),
        tags: [
          { name: "Excel", icon: "excel" },
          { name: "Google Analytics", icon: "google" },
        ],
        images: [],
      },
      {
        title: "Content & Tools",
        description: (
          <>Copywriting, campaign ops; Canva, WordPress, Meta Business Suite.</>
        ),
        tags: [
          { name: "Canva", icon: "canva" },
          { name: "WordPress", icon: "wordpress" },
        ],
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Case Studies – ${person.name}`,
  description: `Marketing and CRM case studies by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
