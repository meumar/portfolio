import { SITE_URL, profile } from "@/config/profile";

export type SiteConfig = typeof siteConfig;

export const siteConfig = {
  name: "Umar Sheik | Software Engineer",
  shortName: "Umar Sheik",
  description:
    "Umar Sheik (meumar) is a software engineer working with Rust, blockchain infrastructure, fuzzing, security tooling and developer automation.",
  url: SITE_URL,
  author: profile.name,
  locale: "en_US",
  ogImage: profile.image,
  navItems: [
    {
      label: "Home",
      href: "/",
    },
  ],
  navMenuItems: [
    {
      label: "Home",
      href: "/",
    },
  ],
  links: {
    github: profile.links.github,
    linkedin: profile.links.linkedin,
    discord: profile.links.discord,
    resume: profile.links.resume,
  },
};

/** Kept for any legacy imports; experience/projects live in config/profile.ts. */
export const experienceData = [
  {
    year: "Nov 2020 - Jan 2021",
    title: "Frontend Intern",
    company: "Orotron",
    summary:
      "Gained web development skills (REST concepts, debugging, GitLab) through hands-on projects at a startup.",
  },
  {
    year: "Jun 2021 - Nov 2023",
    title: "Software Engineer",
    company: "Halmark Global Technologies",
    summary:
      "Built core functionalities for e-signature app using Vue.js, Node.js, and MongoDB (PDF editing, data management, secure APIs, custom UI). Now migrating to a low-code platform for efficiency.",
  },
  {
    year: "Dec 2023 - Present",
    title: "Technical Lead",
    company: "Halmark Global Technologies",
    summary:
      "Promoted for leadership, leading development teams to deliver exceptional results.",
  },
];

export const projects = [
  {
    title: "Electronic signature",
    content:
      "Digital signature platform with reusable templates, quick send with contacts, filled data storage, etc. Developed most of the core part. ",
    languages: [
      {
        title: "Vue JS",
        rating: 4,
      },
      {
        title: "Node JS",
        rating: 6,
      },
      {
        title: "MongoDB",
        rating: 4,
      },
    ],
    link: "https://esigns.io",
  },
  {
    title: "Low code platform",
    content:
      "Low code platform that use to create web applications without writing a single line of code. ",
    languages: [
      {
        title: "Vue JS",
        rating: 4,
      },
      {
        title: "Node JS",
        rating: 6,
      },
      {
        title: "MongoDB",
        rating: 4,
      },
    ],
    link: "https://kodefast.com",
  },
];
