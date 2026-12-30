# Maintenance

- Edit profile, project, skill and experience content in `src/data.ts`.
- Edit landing-page narrative in `src/App.tsx`, theme tokens and layout in `src/styles.css`.
- Keep public resume, search metadata, canonical URL, sitemap and documentation consistent.
- Add only projects the owner authorizes for public use. Label demonstrations explicitly and do not publish private source, screenshots, customer information or secrets.
- To add a project, provide a unique ID, valid category, stack, problem, approach, evidence limitations, public URL and illustrative flow.
- Run `npm test` and `npm run build` before pushing.
- For a different hosting path, change `base` in vite.config.ts and update the public URLs in metadata and sitemap.
- Dark/light preference is stored locally on the visitor's device. The contact links use the visitor's email client or open public websites. No data collection backend is present.
