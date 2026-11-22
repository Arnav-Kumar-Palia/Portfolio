# Arnav Kumar Palia — Portfolio

Personal portfolio built with React 19 and Vite. No UI libraries: plain CSS with a dark/light theme.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Edit the content

Everything shown on the page comes from **`src/data/resume.js`**: profile, links, about text,
experience, projects, skills, education and the scrolling tech strip. Change it there and the
sections update.

- Résumé download: replace `public/Arnav_Kumar_Palia_Resume.pdf`.
- Phone number: delete the `phone` field in `profile` to hide it.
- Project links: TA Allocation and Real Estate currently point to the GitHub profile. Swap in
  the repository URLs when you have them.

## Structure

```
src/
  data/resume.js        content
  hooks/hooks.js        theme, active-section, typewriter, spotlight helpers
  components/           one component (+ CSS) per section
  index.css             design tokens, theme, shared styles
```

## Deploy

`npm run build` outputs a static site in `dist/` that you can host on Netlify, Vercel,
GitHub Pages or any static host.
