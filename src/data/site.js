// ============================================================
// EDIT THIS FILE to update almost everything on the site.
// Name, bio, links, and projects all live here.
// See README.md for the exact field to change for each edit.
// ============================================================

export const profile = {
  title: "Projects, Code & Experiments",
  tagline: "A medical student learning to code",
  paragraphs: [
    "I'm Ananya, a physiotherapy student building websites & web applications, exploring software, machine learning and AI.",
    "At the moment, my goal is simple: to keep learning, build meaningful projects, and explore different fields to develop a strong and a versatile skillset.",
  ],
  links: {
    github: "https://github.com/aanwwya",
    linkedin: "https://www.linkedin.com/in/ananya-narayanan-47aa34323/",
    email: "mailto:ananya162005@gmail.com",
    instagram: "https://www.instagram.com/aanuniiaa/",
    twitter: "https://x.com/aanwwya",
    spotify: "https://open.spotify.com/user/31fqq2nmo4ifbxqz42d6l5grhl7e",
  },
};

export const whyIBuild = {
  heading: "why i build",
  paragraphs: [
    "i make things out of curiosity and my own problem statement. if i'm not curious about a problem, no amount of \"it'd look good on my resume\" gets me to finish it. the projects that i've built till now all started as a question i couldn't google my way out of.",
  ],
};

export const projects = [
  {
    name: "Bioinformatics CLI",
    oneLiner: "Parse FASTA files, look at DNA, and search for motifs.",
    description:
      "A Python CLI for sequence work. I wrote KMP and Aho-Corasick myself instead of using an existing matcher, then benchmarked them as the motif count increased.",
    tech: ["Python", "Algorithms", "KMP", "Aho-Corasick", "Bioinformatics"],
    github: "https://github.com/aanwwya/bioinfo",
    demo: null,
  },
  {
    name: "Breast Cancer Detection",
    oneLiner:
      "A machine learning classification project using the Breast Cancer Wisconsin dataset to predict whether a tumor is malignant or benign.",
    description:
      "The project explores the basic machine learning workflow, from loading and preparing a real-world dataset to training a classification model, evaluating its performance, and making predictions.",
    tech: ["Python", "Machine Learning", "Classification", "scikit-learn"],
    github: "https://github.com/aanwwya/breast-cancer-detection-ml",
    demo: null,
  },
];

export const aimingFor = {
  heading: "what i'm aiming for",
  intro:
    "i want to build things that are useful, interesting, and a little hard to figure out. i'm looking for problems that make me curious, give me room to experiment, and leave me with something real at the end.",
  items: [
    {
      title: "problems that pull me in",
      body: "things that don't have an obvious answer. problems where there's something to figure out rather than just something to implement.",
    },
    {
      title: "things i want to understand",
      body: "algorithms, systems, data, and the parts of software that make me curious about what's actually happening underneath.",
    },
    {
      title: "tools that remove friction",
      body: "small ideas that take something annoying, repetitive, or unnecessarily complicated and make it simpler.",
    },
    {
      title: "software with a point of view",
      body: "products that feel deliberate. interfaces that don't need to shout for attention, features that exist for a reason, and technology that respects the person using it.",
    },
  ],
};

export const rabbitHole = {
  heading: "my rabbit hole has no bottom",
  paragraphs: [
    "i'm a massive music nerd. give me one interesting song at midnight and i'll probably still be digging through obscure forums, forgotten live sets, bootlegs, demos, tiny soundcloud uploads, and some artist's 2014 side project at 4am usually while curating playlists. i love finding hidden scenes and the weird little corners of music that somehow never make it to the surface.",
  ],
  spotifyLabel: "here's my spotify",
};

export const contact = {
  heading: "Get in touch with me",
  line: "Let's build something meaningful.",
  body: "feel free to reach out for collaborations and project ideas, to ask questions, offer advice, find a running partner, share and discuss music, or just say a friendly hello!",
};
