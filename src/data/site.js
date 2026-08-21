// ============================================================
// EDIT THIS FILE to update almost everything on the site.
// Name, bio, links, and projects all live here.
// See README.md for the exact field to change for each edit.
// ============================================================

export const profile = {
  title: "Projects, Code & Experiments",
  tagline: "A medical student learning to code",
  paragraphs: [
    "i'm ananya, a physiotherapy student building websites & web applications, exploring software, machine learning and AI.",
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
    name: "Bioinformatics CLI",
    oneLiner: "Parse FASTA files, analyze DNA sequences, and search for motifs.",
    description: [
      "A Python CLI for working with DNA sequences. I built the sequence search engine from scratch, implementing KMP and Aho Corasick rather than relying on existing pattern matching libraries.",
      "I also benchmarked both approaches as the number of motifs increased, comparing how their performance changed as the search problem grew.",
    ],
    tech: ["Python", "Algorithms", "KMP", "Aho Corasick", "Bioinformatics"],
    github: "https://github.com/aanwwya/bioinfo",
    demo: null,
  },
  {
    name: "Breast Cancer Detection",
    oneLiner: "Classify tumors as malignant or benign using machine learning.",
    description: [
      "A classification project built around the Breast Cancer Wisconsin dataset. I worked through the full machine learning workflow, from preparing the dataset and selecting features to training, evaluating, and testing a classification model.",
      "The project gave me a practical look at how a model behaves on real data, including evaluation metrics, predictions, and the gap between getting a model to run and understanding how well it actually performs.",
    ],
    tech: ["Python", "Machine Learning", "Classification", "scikit learn"],
    github: "https://github.com/aanwwya/breast-cancer-detection-ml",
    demo: null,
  },
  {
    name: "Seb's",
    oneLiner: "Type words. Create jazz.",
    description: [
      "A small browser experiment that turns typing into music. Every letter triggers a note, using Tone.js to turn ordinary keyboard input into a little improvised performance.",
      "I built it to explore what happens when text becomes sound, working with browser audio, keyboard events, note mapping, and interactive feedback. It started as a deliberately simple idea and became a way to experiment with how playful a browser can be.",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Tone.js", "Web Audio"],
    github: "https://github.com/aanwwya/seb-s",
    demo: "https://aanwwya.github.io/seb-s/",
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
  photos:
    "i take pictures of whatever catches my eye. fleeting details, strange corners, good light, passing moments i'd probably forget otherwise. there's no real method to it, i just like noticing things and keeping little pieces of them around.",
  photosLabel: "open the roll",
};

export const contact = {
  heading: "Get in touch with me",
  line: "Let's build something meaningful.",
  body: "feel free to reach out for collaborations and project ideas, to ask questions, offer advice, find a running partner, share and discuss music, or just say a friendly hello!",
  closer: ". kinda chic to start before you're ready .",
};
