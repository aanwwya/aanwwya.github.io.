# Ananya — personal site

A small portfolio. Black background, handwritten section titles, regular type for everything else.

## Run it

```bash
npm install
npm run dev
```

Open **http://localhost:5173/**

To build a static site:

```bash
npm run build
```

The output is in `dist/`. Preview it with `npm run preview`.

---

## Where to edit things

Almost all text and links live in **`src/data/site.js`**. Change that file first.

### 1. Title (currently “Projects, Code & Experiments”)

Open `src/data/site.js` and edit `profile.title`.

The browser tab title is in `index.html` (`<title>`).

### 2. Intro / about text

Open `src/data/site.js`:

- `profile.tagline` — the line under the title
- `profile.paragraphs` — each string is one paragraph under that

### 3. “Why I Build” section

Open `src/data/site.js` and edit `whyIBuild.paragraphs`.

The section title is `whyIBuild.heading`.

### 4. Add a new project

Open `src/data/site.js` and add another object to the `projects` array:

```js
{
  name: "Project name",
  oneLiner: "One sentence.",
  description: "A slightly longer description.",
  tech: ["Python", "Machine Learning"],
  github: "https://github.com/your-username/repo",
  demo: null, // or "https://your-demo-url.com"
},
```

### 5. Change a project’s GitHub link

Open `src/data/site.js`, find that project, and change its `github` field.

### 6. Add a live demo link

Set that project’s `demo` to a URL. If `demo` is `null`, the live demo link is hidden.

### 7. Social links (top icons + contact)

Open `src/data/site.js` and edit `profile.links`:

- `github`
- `linkedin`
- `email` — keep the `mailto:` prefix
- `instagram`
- `twitter`
- `spotify`

The top icons, contact links, and Spotify line all read from here.

### 8. Rabbit hole + aiming for

- Rabbit hole copy: `rabbitHole.paragraphs` and `rabbitHole.heading`
- Rabbit hole Spotify label: `rabbitHole.spotifyLabel`
- Spotify URL: `profile.links.spotify`
- Aiming for intro: `aimingFor.intro`
- Aiming for items: `aimingFor.items` (`title` + `body`)

### 9. Fonts

1. Load the font in `index.html` (Google Fonts `<link>` in `<head>`).
2. Use it in `src/index.css`: `--font-heading` (section titles) and `--font-body` (subheads + paragraphs).

### 11. Colors

Open `src/index.css`:

- `--bg` — page background
- `--text` — main text
- `--muted` — quieter lines
- `--line` — dividers
- `--frame` — the thin box around the page

### 12. “Get in touch” section

Open `src/data/site.js` and edit `contact.heading`, `contact.line`, and `contact.body`.

Links come from `profile.links` (email, Twitter, GitHub, LinkedIn, Instagram).

### 13. Add another section later

1. Add the text to `src/data/site.js`.
2. Create a component in `src/components/`.
3. Import it in `src/App.jsx` and place it inside `<main>`.

---

## File map

```
src/data/site.js                 ← title, copy, links, projects, music, contact
src/index.css                    ← colors, fonts, layout
src/App.jsx                      ← section order
src/components/SocialIcons.jsx
src/components/Hero.jsx
src/components/WhyIBuild.jsx
src/components/Projects.jsx
src/components/AimingFor.jsx
src/components/OnRepeat.jsx
src/components/RabbitHole.jsx
src/components/GetInTouch.jsx
```
