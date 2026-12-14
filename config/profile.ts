export const SITE_URL = "https://meumar.btb.ind.in";

export type Language = {
  name: string;
  image: string;
};

export type Experience = {
  company_name: string;
  start_data: string;
  end_date: string;
  role: string;
  summary: string[];
};

export type Project = {
  name: string;
  link?: string;
  image?: string;
  git?: string;
  description: string;
  technologies: string[];
};

export type Profile = {
  name: string;
  alternateName: string;
  role: string;
  email: string;
  skills: string[];
  summary: string;
  interests: string[];
  closing: string;
  tagline: string;
  image: string;
  languages: Language[];
  links: {
    resume: string;
    github: string;
    linkedin: string;
    discord: string;
  };
  experience: Experience[];
  projects: Project[];
  knowsAbout: string[];
};

export const profile: Profile = {
  name: "Umar Sheik",
  alternateName: "meumar",
  role: "Software Engineer",
  email: "meumarsheik@gmail.com",
  image: "https://github.com/meumar.png",
  skills: [
    "Solana",
    "Anchor",
    "Rust",
    "Vue.js",
    "Nuxt.js",
    "React",
    "Next.js",
    "Node.js",
    "Hono",
    "React Native",
  ],
  summary:
    "I started out building websites, got curious about blockchain, and somewhere along the way, Rust became my favorite language. These days, I spend most of my time building developer tools, exploring security, and figuring out how things work and how they break.",
  interests: [
    "Rust and systems programming",
    "Fuzzing and security tooling",
    "Blockchain infrastructure",
    "Automating things I'd rather not do twice",
  ],
  closing:
    "Outside of work, I build things out of curiosity. Some become useful tools, some remain experiments. Either way, I learn something.",
  tagline: "Always curious. Occasionally breaking things.",
  knowsAbout: [
    "Rust",
    "Systems Programming",
    "Blockchain",
    "Solana",
    "Fuzzing",
    "Software Security",
    "Developer Tooling",
  ],
  languages: [
    {
      name: "Solana",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/solana.png",
    },
    {
      name: "Rust",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/rust.png",
    },
    {
      name: "Anchor",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/anchor.png",
    },
    {
      name: "Vue",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/vue.png",
    },
    {
      name: "Nuxt",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/nuxt.png",
    },
    {
      name: "React",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/react.png",
    },
    {
      name: "Next",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/next.png",
    },
    {
      name: "Node",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/node.png",
    },
    {
      name: "Hono",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/hono.svg",
    },
    {
      name: "MongoDB",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/images/mongodb.png",
    },
    {
      name: "Sui",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/refs/heads/main/images/sui.png",
    },
    {
      name: "Go",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/refs/heads/main/images/golang.png",
    },
  ],
  links: {
    resume:
      "https://drive.google.com/file/d/1zywaLZLmLyNfHYuLRVz5rv54oN_UIKNO/view?usp=sharing",
    github: "https://github.com/meumar",
    linkedin: "https://www.linkedin.com/in/meumarsheik",
    discord: "https://discord.com/users/846244276639105044",
  },
  experience: [
    {
      company_name: "Ottersec",
      start_data: "Nov 2024",
      end_date: "Present",
      role: "BLOCKCHAIN DEVELOPER",
      summary: [
        "Developing tools for token verification and creation on the Sui blockchain, ensuring compliance and security.",
        "Conducting formal verification of Solana programs to enhance reliability and prevent vulnerabilities.",
        "Implementing RUST based internal tools for efficient team operations and project management.",
      ],
    },
    {
      company_name: "Hallmark Global Technologies",
      start_data: "Jun 2021",
      end_date: "Oct 2024",
      role: "SOFTWARE ENGINEER",
      summary: [
        "Spearheaded the creation of an e-signature application, boosting user adoption by 20% and reducing customer support inquiries by 15%.",
        "Engineered in-app PDF editing tools, cutting processing time by 30% and enhancing user efficiency.",
        "Architected a dynamic data management system, accommodating a 50% increase in data volume without performance degradation.",
        "Strengthened API security, leading to a 40% reduction in vulnerabilities and improving data protection.",
        "Designed and implemented custom UI components, raising user satisfaction scores by 15%.",
      ],
    },
    {
      company_name: "Orotron",
      start_data: "Nov 2020",
      end_date: "Jan 2021",
      role: "FRONTEND INTERN",
      summary: [
        "Contributed to live web development projects, achieving a 10% improvement in project turnaround time.",
        "Acquired expertise in RESTful API integration, browser debugging, and GitLab version control, leading to more efficient coding practices.",
        "Assumed regular employee responsibilities, consistently delivering high-quality work and meeting tight deadlines.",
      ],
    },
  ],
  projects: [
    {
      name: "BTB-Watcher",
      link: "https://www.btb-watcher.com",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/btb-watcher.png",
      git: "https://github.com/meumar/btb-watcher-extension",
      description:
        "A secure, privacy-focused VS Code extension that intelligently monitors coding activity and provides comprehensive productivity analytics. Features real-time tracking of file-level insights, line position monitoring, terminal activity, and development patterns analysis. Users can selectively track projects, view productivity heatmaps, and share their productivity data with others.",
      technologies: [
        "VS Code Extension",
        "React",
        "Hono",
        "Tailwind",
        "Typescript",
      ],
    },
    {
      name: "Sol-Bank",
      link: "https://sol-bank.vercel.app",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/sol-bank.png",
      git: "https://github.com/meumar/sol-bank",
      description:
        "Developed a decentralized web application on the Solana blockchain where users can supply and borrow SPL tokens. Integrated dynamic interest calculations based on liquidity pool usage. Built with Next.js for the front end and Anchor for smart contracts, ensuring fully decentralized data storage on the blockchain.",
      technologies: ["React", "Next.js", "Rust", "Anchor", "Tailwind"],
    },
    {
      name: "Mutli-Signature Wallet",
      link: "https://multi-sign.vercel.app",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/multi-sign.png",
      git: "https://github.com/meumar/multi-sign",
      description:
        "This is a multi-signature wallet application built on the Solana blockchain using the Anchor framework. The application allows users to create wallets with multiple members, set a transaction approval threshold, send SOL to the wallet, and transfer SOL from the wallet to other addresses with the required approval from members. Users can also view the transaction history of the wallet.",
      technologies: ["React", "Next.js", "Rust", "Anchor", "Tailwind"],
    },
    {
      name: "GOT NFT Marketplace",
      link: "https://got-nft.vercel.app",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/nft-marketplace.png",
      git: "https://github.com/meumar/got-nft",
      description:
        "This application enables users to create and trade NFTs of anything related to the Game of Thrones universe. Users can mint their own NFTs by uploading images, set their desired prices, and engage in buying and selling within the marketplace.",
      technologies: ["React", "Next.js", "Rust", "Anchor", "Tailwind"],
    },
    {
      name: "Profit swap",
      link: "https://sol-profit.vercel.app",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/profit-sol.png",
      git: "https://github.com/meumar/sol-profit",
      description:
        "This is a application to display real-time token prices across DEXs on Solana for profit calculation for better swap price using React.js. Integrated Jupitor, Orca, and Raydium for the proof of concept.",
      technologies: ["React", "Tailwind "],
    },
    {
      name: "Tik-Tac-Sol",
      link: "https://tik-tac-sol.vercel.app",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/tic-tak-sol.png",
      git: "https://github.com/meumar/tik-tac-sol",
      description:
        "This project implements a simple game on the Solana blockchain using the Anchor framework for the smart contract and Next.js for the user interface (UI). The game allows users to connect their wallets, create or join a game, and bet SPL tokens. The game is designed for two players, and the winner takes the total bet amount. If the game ends in a draw, the bet amount is returned to each player.",
      technologies: ["React", "Next.js", "Rust", "Anchor", "Tailwind"],
    },
    {
      name: "uAuth(Backend service)",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/refs/heads/main/images/banner.jpg",
      git: "https://github.com/meumar/uAuth",
      description:
        "This is the backend service that is used as an IdP (Identity provider), where users can create collections(basically users). These collections act as users in your applications, so your application doesn't need to have users' collections, you can simply integrate our APIs for complete authentication and user management.",
      technologies: ["Node.js", "Hono"],
    },
    {
      name: "Kodefast",
      link: "https://kodefast.com",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/kodefast.jpeg",
      description:
        "Kodefast is a dynamic no-code platform that enables both non-technical users and professionals to quickly create custom applications using generative AI. It simplifies app development, offering a user-friendly interface with drag-and-drop functionality and AI enhancements.",
      technologies: ["Vue", "Node", "MongoDb"],
    },
    {
      name: "eSigns",
      link: "https://esigns.io",
      image:
        "https://raw.githubusercontent.com/meumar/my-files/main/projects/eSigns.jpeg",
      description:
        "eSigns is a electronic signature platform. Its comprehensive document and data management solutions are powerful engines to accelerate growth by reaching customers with lightning speed.",
      technologies: ["Vue", "Node", "MongoDb"],
    },
  ],
};

/** Payload returned by /api/details (keeps the previous API shape). */
export function getDetailsResponse() {
  return {
    name: profile.name,
    role: profile.role,
    email: profile.email,
    skills: profile.skills,
    summary: profile.summary,
    interests: profile.interests,
    closing: profile.closing,
    tagline: profile.tagline,
    languages: profile.languages,
    links: profile.links,
    experience: profile.experience,
    projects: profile.projects,
  };
}
