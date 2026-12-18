# KPCCREATIVE.CO — Portfolio 2027 / 2.5

Redesigned static portfolio. No dependencies needed. Original gallery assets, photo/design metadata, brand marks, contact details, three original YouTube IDs and Cloudflare build setup retained.

## Preview locally
Run `npm run dev` from this folder, then open http://127.0.0.1:4173. Alternatively open index.html directly (YouTube embeds may require HTTP or HTTPS). Stop the server with Ctrl+C.

## Fill in placeholders
Primary content is centralized in `content.js`:
- `showreel.youtube`: configured with https://youtu.be/JXviUEOtZB8; ensure embedding is enabled.
- `impact.video` / `impact.poster`: the supplied montage is now the dimmed, muted looping background in Beyond the frame. The optimized MP4 and fallback still are included; motion pauses offscreen, can be paused manually, and respects reduced motion.
- `showreel.poster`: optional still image; retains the original production photo as a static cover.
- `long` and `shorts`: paste YouTube watch/shorts/share links, update titles, roles, descriptions and views; optional custom `poster` paths. YouTube thumbnails are used automatically when a link is supplied. Shorts prefer native portrait images (oar2/oar3/oardefault), and full-length videos prefer maxresdefault/hq720. Lower-resolution fallbacks are used if necessary; missing tiny placeholder images are rejected. For guaranteed sharpness, set a local `poster` for any video (1080×1920 Shorts / 1920×1080 films). The two selected films are now in the main gallery; the remaining older embed stays under Previous video work (`legacy`).
- `resume`: supplied PDF is included and linked.
- `roles`, `bio`, `toolkit`, `stats`: review provisional wording, figures, dates, tools and responsibilities. Set role `image` paths to actual photos if desired.
- `grades`: two real before/after pairs and their published Unsplash URLs. The CR3 original uses its embedded full-resolution camera JPEG preview, not a sensor-RAW development. Originals were registered to the published crops for a stable slider.
- Replace the two process images/captions in `index.html` when actual workflow material is ready.
- Review title, education, contact details, copyright and availability before publishing.

Photo and design entries are in `gallery-data.js`; initial featured photo selection is in `script.js`. Complete photo categories remain available. All nine new selections and the résumé are linked. Video titles are neutral numbered labels pending verified titles; view counts are not invented. The showreel and portfolio are both presented as the 2027 edition; the underlying YouTube video is unchanged. Review résumé/website title and education discrepancies before publishing.

## 2.5 experience refinements
- Consistent CSS-drawn navigation icons and separated mobile disciplines.
- Active section highlighting and a subtle reading-progress indicator.
- Sticky portfolio tabs, a more compact desktop Shorts grid, and media viewer navigation between projects.
- Scroll and hover motion respects reduced-motion preferences. Existing high-quality poster fallbacks remain in place.

## Cloudflare deployment
Existing configuration retained: build command `npm run build`, output directory `dist`, project root blank unless nested. No separate deploy command for Cloudflare Pages. Existing Workers configuration points to `dist`.

Do not deploy over the live website until you have reviewed the draft and supplied final media/copy. Test real embeds on HTTPS after adding links; autoplay, quality and ads depend on YouTube/browser policies.
