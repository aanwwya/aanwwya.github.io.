// ============================================================
// EDIT THIS FILE to update almost everything on the site.
// Name, bio, links, and projects all live here.
// See README.md for the exact field to change for each edit.
// ============================================================

export const profile = {
  title: "i care about the craft behind every build.",
  tagline:
    "hi, i'm ananya! i alchemize code while being relentless about the details.",
  paragraphs: [],
  links: {
    github: "https://github.com/aanwwya",
    linkedin: "https://www.linkedin.com/in/ananya-narayanan-47aa34323/",
    email: "mailto:ananya162005@gmail.com",
    instagram: "https://www.instagram.com/aanuniiaa/",
    twitter: "https://x.com/aanwwya",
    leetcode: "https://leetcode.com/u/aanwwya/",
    spotify: "https://open.spotify.com/user/31fqq2nmo4ifbxqz42d6l5grhl7e",
    pinterest: "https://pin.it/SKiFibSdQ",
  },
};

export const whyIBuild = {
  line: "i build things out of curiosity and problems i can't google my way out of.",
};

export const navMenu = {
  label: "menu",
  items: [
    { label: "projects", href: "#projects" },
    { label: "stack", href: "#tools" },
    { label: "beyond tech", href: "#tabs" },
    { label: "connect", href: "#contact" },
  ],
};

export const projects = [
  {
    name: "bioinformatics cli",
    description:
      "a python cli for dna sequence analysis and motif searching. built a sequence search engine from scratch, implementing kmp and aho-corasick algorithms, and benchmarked both to evaluate how their performance scales as the number of search motifs increases.",
    github: "https://github.com/aanwwya/bioinfo",
  },
  {
    name: "querycraft",
    description:
      "python based sql database engine featuring a hand written tokenizer, recursive descent parser and query planner. executes sql against json backed tables, with primary key indexing and execution plan visibility. paired with a fastapi backend and a react + monaco workbench.",
    github: "https://github.com/aanwwya/querycraft",
  },
  {
    name: "soundgraph",
    description:
      "an interactive music exploration platform mapping connections between genres, subgenres, artists and albums. uses a graph based data model and force directed layout to represent relationships between musical entities.",
    note: "best experienced on a pc",
    website: "https://soundgraph-seven.vercel.app/",
  },
];

export const tools = {
  heading: "a tool i reach for",
  rows: [
    { label: "languages", items: ["python", "typescript", "sql"] },
    { label: "frontend", items: ["react", "next.js", "tailwind"] },
    { label: "backend & apis", items: ["node.js", "express.js", "fastapi"] },
    { label: "databases", items: ["postgresql", "mongodb"] },
    { label: "dev tools", items: ["git", "github actions", "docker", "vercel", "render"] },
    { label: "ai & gen ai", items: ["llms", "rag", "langchain", "langgraph"] },
    { label: "agents", items: ["cursor", "claude", "opencode", "antigravity"] },
  ],
};

export const acrossRepos = {
  heading: "across my repos",
  intro: "all the bits of code that don't make it into the project showcase.",
  githubUsername: "aanwwya",
  profileUrl: "https://github.com/aanwwya",
};

export const tabs = {
  heading: "tabs i never close",
  music:
    "i'm a music nerd who loves digging through obscure tracks, forgotten live sets and hidden corners of the internet, usually while curating playlists.",
  spotifyLabel: "here's my spotify",
  photos:
    "i also take pictures of things that catch my eye. fleeting details, strange corners, good light, passing moments i'd probably forget otherwise.",
  photosLabel: "open the roll",
};

export const wordsAndWorkings = {
  heading: "words & workings",
  intro: "technical deep dives into things i find interesting",
  articles: [
    {
      title: "trying out agent skills .",
      url: "https://medium.com/@ananya162005/trying-out-agent-skills-c5836b1d0aec",
    },
    {
      title: "looking past the working code.",
      url: "https://medium.com/@ananya162005/looking-past-the-working-code-07bd91841f63",
    },
    {
      title: "a little about hashing.",
      url: "https://medium.com/@ananya162005/a-little-about-hashing-64724ed00079",
    },
  ],
};

export const contact = {
  heading: "get in touch with me",
  intro: "studying medicine while squeezing in time to build things with code.",
  line: "let's see what we can make happen.",
  body: "feel free to reach out about collaborations, project ideas, questions, advice, finding a running partner, sharing music or just saying hello!",
  closer: ". kinda chic to start before you're ready .",
};