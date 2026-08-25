// ============================================================
// EDIT THIS FILE to update almost everything on the site.
// Name, bio, links, and projects all live here.
// See README.md for the exact field to change for each edit.
// ============================================================

export const profile = {
  title: "Projects, Code & Experiments",
  tagline: "a medical student learning to code",
  paragraphs: [
    "i'm ananya, a physiotherapy student building websites & web applications, exploring software, machine learning and ai.",
    "i didn't take the conventional route into tech, so i'm building my way in.",
    "at the moment, my goal is simple: to keep learning, build meaningful projects, and explore different fields to develop a strong and a versatile skillset.",
  ],
  links: {
    github: "https://github.com/aanwwya",
    linkedin: "https://www.linkedin.com/in/ananya-narayanan-47aa34323/",
    email: "mailto:ananya162005@gmail.com",
    instagram: "https://www.instagram.com/aanuniiaa/",
    twitter: "https://x.com/aanwwya",
    spotify: "https://open.spotify.com/user/31fqq2nmo4ifbxqz42d6l5grhl7e",
    pinterest: "https://pin.it/SKiFibSdQ",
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
    name: "bioinformatics cli",
    oneLiner: "parse fasta files, analyze dna sequences, and search for motifs.",
    description: [
      "a python cli for working with dna sequences. i built the sequence search engine from scratch, implementing kmp and aho corasick rather than relying on existing pattern matching libraries.",
      "i also benchmarked both approaches as the number of motifs increased, comparing how their performance changed as the search problem grew.",
    ],
    tech: ["python", "algorithms", "kmp", "aho corasick", "bioinformatics"],
    github: "https://github.com/aanwwya/bioinfo",
    demo: null,
  },
  {
    name: "breast cancer detection",
    oneLiner: "classify tumors as malignant or benign using machine learning.",
    description: [
      "a classification project built around the breast cancer wisconsin dataset. i worked through the full machine learning workflow, from preparing the dataset and selecting features to training, evaluating, and testing a classification model.",
      "the project gave me a practical look at how a model behaves on real data, including evaluation metrics, predictions, and the gap between getting a model to run and understanding how well it actually performs.",
    ],
    tech: ["python", "machine learning", "classification", "scikit learn"],
    github: "https://github.com/aanwwya/breast-cancer-detection-ml",
    demo: null,
  },
];

export const experiments = {
  heading: "little experiments",
  intro:
    "this section is for smaller, more playful websites and experiments i've built outside my main backend projects.",
  desktopNote: "these are best experienced on a pc.",
  items: [
    {
      name: "rewind",
      description:
        "a digital mixtape for sending songs, messages, and memories, packaged as a little cassette or vinyl player.",
      tech: ["javascript", "html", "css", "canvas", "github pages"],
      website: "https://aanwwya.github.io/rewind-digital-cassette/",
    },
    {
      name: "soundgraph",
      description:
        "a way of looking at music as a graph rather than a flat list, connecting genres, artists, albums, and the relationships between them.",
      tech: ["react", "javascript", "react flow", "graph visualization", "vercel"],
      website: "https://soundgraph-seven.vercel.app/",
    },
    {
      name: "seb's",
      description: "a tiny jazz experiment where you throw in some words and see what happens.",
      tech: ["html", "css", "javascript", "web audio", "github pages"],
      website: "https://aanwwya.github.io/seb-s/",
    },
  ],
};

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
  photos:
    "i take pictures of whatever catches my eye. fleeting details, strange corners, good light, passing moments i'd probably forget otherwise. there's no real method to it, i just like noticing things and keeping little pieces of them around.",
  photosLabel: "open the roll",
};

export const contact = {
  heading: "get in touch with me",
  line: "let's build something meaningful.",
  body: "feel free to reach out for collaborations and project ideas, to ask questions, offer advice, find a running partner, share and discuss music, or just say a friendly hello!",
  closer: ". kinda chic to start before you're ready .",
};
