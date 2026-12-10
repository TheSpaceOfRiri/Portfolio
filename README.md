# Portfolio — Refined

Refined version of Rubida Islam Oishe's personal portfolio. The original site in
`../source/` was **not modified** — this is a rebuilt, improved copy.

## What changed

- **Landing page preserved.** Signature, huge PORTFOLIO heading, illustrated
  character and palette are unchanged in layout. The only hero change is the
  layout of the block below the character: it is now a two-column row —
  availability badge, tagline and buttons on the **left** (left-aligned),
  social icon buttons on the **right** under a "Find me on" label. The site
  has two distinct themes — Watercolour Wash (light, default) and Retro
  Dreamscape (dark) — see "Update — 2026-12-09" below.
- **Navigation.** Same pill style. Desktop links: Home, About, Skills,
  Experience, Projects, Research, Writing, Hire Me. A hamburger menu (≤1024px)
  opens a dropdown with all links, including Achievements, Art Gallery,
  Art Gallery and Contact. Scroll-spy covers every section; a "skip to content"
  link was added.
- **Sections (single page, in order):** Home, About, Skills, Experience,
  Projects, Research, Achievements & Certifications, Writing, Creative
  (Art Gallery), Hire/Contact — plus footer.
- **Projects rebuilt as rich cards** (12 selected repos from
  github.com/TheSpaceOfRiri): visible title, honest 1–2 sentence description,
  tech tags, GitHub link, and a Live Demo button **only** where a working
  deployment was verified. Projects without screenshots use a styled gradient
  cover with an icon — never a fake screenshot. Filters: All, Web, Mobile,
  Desktop, AI, Graphics (cards can belong to more than one category).
- **Research** — real PostVac paper card, a clearly-marked "coming soon" Final
  Year Design Project card, and a research-interests chip card.
- **Achievements, Writing (poetry/stories/reflections), Art Gallery and
  Art Gallery** is an attractive dashed empty state, ready to be populated —
  nothing invented.
- **Skills** keeps the original 3 cards and adds a "Languages & Tools" chip
  area (no invented percentages).
- **Experience** keeps both timeline columns verbatim, except the SSC
  description, which wrongly duplicated the HSC text in the original and now
  reads correctly.
- **Hire form** now does something honest without a backend: submitting opens
  the visitor's mail client with a prefilled email to rubidaoishe@gmail.com
  and shows an "Opening your email app…" note. Contact cards for Email,
  LinkedIn and GitHub were added.
- **Fixed from the original:** unclosed/broken divs in the projects section,
  invalid `display: center` in the writing CSS, cramped writing-card sizing,
  the missing `.available-badge` / `.dot` styles, and the broken
  `clamp(15rem, 15vw, 13rem)` heading size (min > max) that prevented the
  PORTFOLIO heading from scaling.
- **Two themes, not an inversion.** Light mode is a watercolour journal
  (ivory paper, blue/lavender washes, paper grain, botanical sprigs); dark
  mode is a retro dreamscape poster (black + purple glows, starfield,
  Bungee gradient heading, diagonal ribbons, framed dark-hero illustration).
  The toggle persists the choice in localStorage and also updates the
  browser `theme-color`.
- **Responsive** at 1024 / 768 / 480px breakpoints: hamburger nav, hero
  bottom row stacks vertically, PORTFOLIO heading and character scale down,
  all grids collapse to one column, no horizontal scrolling at 360px.
- **Accessibility & SEO:** semantic header/nav/main/section/footer, single
  `h1`, `h2` section headings, meta description + Open Graph tags,
  `theme-color`, alt text, aria-labels on icon-only buttons, focus-visible
  styles, `prefers-reduced-motion` respected, lazy loading on below-fold
  images.
- **JavaScript** moved out of the HTML into `script.js`; all original
  behaviour kept (scroll-spy, See My Work → #projects, down-arrow → #about,
  dark-mode toggle persisted in localStorage, project filters, about/writing
  image-upload previews), plus the mobile menu and the mailto contact form.

## Files

- `index.html` — the whole site (single page)
- `style.css` — all styles, including responsive rules
- `script.js` — all behaviour (deferred)
- `images/` — copied unchanged from `../source/images/`
- `README.md` — this file

## How to preview

Open `index.html` in a browser, or serve the folder, e.g.:

```bash
cd refined && python3 -m http.server 8000
```

then visit http://localhost:8000

## Placeholders to replace with real URLs

- Hero social buttons **X (Twitter)** and **Facebook**: `href="#"`,
  class `social-placeholder`, title "Add your profile URL here". Replace the
  `#` with the real profile URLs and remove the `social-placeholder` class.
- **Achievements & Certifications:** 3 placeholder cards — replace with real
  awards/certificates when available.
- **Writing:** Poetry, Stories and Personal Reflections cards are empty states.
- **Art Gallery:** 3 dashed placeholder slots.
- **Research:** Final Year Design Project card says "Details coming soon".

## GitHub verification

Projects were selected from https://github.com/TheSpaceOfRiri and checked on
2026-12-08 (all repo and live-demo links returned HTTP 200 at that time).
Live demos shown: MediTrack (frontend only — backend not deployed),
Haven Estates, Veloura, AeriVelle, Portfolio. **Excluded:** Rohit-Portfolio —
it is another person's portfolio, not hers. No repository was modified.

## Update — 2026-12-08: soft blue & ivory theme
- Whole site recoloured from cream/brown to soft blue & ivory (ivory #FAF7F0, deep slate-blue text #2F4858, soft-blue accent #A9C6DE, deep-navy nav pill #22364A), including the landing page; layout and composition unchanged. Dark mode is now deep navy.
- About Me rebuilt as a 4-card showcase row (image on top, title + text below), like the reference screenshot: Who I Am uses the portrait photo (Change Photo still works), What I Study / What I Love / Goals use matching illustrations in the new palette (`images/about-study.jpg`, `about-love.jpg`, `about-goals.jpg`).
- Photography section removed entirely (nav link, section block and README mentions).

## Update — 2026-12-09: Watercolour light / Retro Dreamscape dark
Two distinct visual identities for the same brand — not a colour inversion.

**Light mode — Watercolour Wash (default).**
- Palette: background #F8F7F2, watercolour blue #B9C9DF, lavender #D8D0E9,
  primary text #263653, secondary text #536A89, accent #879BC1.
- Real background treatment: layered soft radial watercolour washes (top-right
  blue, bottom-left lavender, plus smaller mid-page washes), a subtle
  feTurbulence paper-grain overlay, and a faint blue 50px grid.
- Two delicate inline-SVG botanical sprigs (hero, About heading) in accent
  blue at low opacity; hidden in dark mode and on small screens.
- Cards are white with thin blue borders and soft shadows.

**Dark mode — Creative Retro Dreamscape.**
- Palette: background #080711, purple gradient #32105C, deep violet #54258B,
  neon lavender #B69AFF, soft pink #F18BCB, main text #F3ECFF, secondary
  text #C7B8E5, mint highlights #A7E7DD (used sparingly, e.g. the
  availability dot).
- Background: deep black with large soft purple glows, a subtle two-layer
  starfield and faint grain — a different treatment from light mode, never
  the watercolour background darkened.
- Hero: PORTFOLIO heading switches to Bungee with a lavender-to-pink
  gradient fill (signature stays Mr De Haviland); two diagonal corner
  ribbons ("Software Developer", "Code • Art • Research", hero only, hidden
  on small screens); two poster-sticker pills on the poster frame
  ("Open for 2026", "Dhaka • Bangladesh"); violet-gradient nav pill with a
  pink Hire Me button.
- Hero illustration swap: in dark mode `images/Me.png` is hidden and
  `images/dark-hero.png` shows instead — a framed poster (rounded corners,
  violet glow, lavender border) of the same person standing with a laptop
  beside an easel with a colourful painting. In light mode the original
  Me.png cutout is unchanged. Both images load eagerly.
- All other sections follow the active theme through CSS variables (ivory /
  blue / lavender in light; black / purple / violet in dark), keeping their
  existing layouts. Theme persists in localStorage (`theme` key) and the
  browser theme-color updates with it.

## Fix — 2026-12-09: dark hero recomposition + real watercolour texture
- Dark hero rebuilt as a vertical poster stack (signature, full PORTFOLIO heading, subtitle, poster, intro row) after the first version let the poster cover the middle letters of PORTFOLIO and clipped both ribbons. Dark Bungee heading reduced so the whole word fits on one line; ribbons widened and repositioned so their text sits fully on-screen.
- Light mode now uses the real watercolour texture from Rubida's reference image (`images/watercolour-wash.jpg`, feathered into the ivory) instead of CSS radial-gradient blobs.

## Update — 2026-12-09: Original theme restored + section backgrounds
- Retro poster concept fully removed: Bungee font, diagonal ribbons, hero pills, the dark-hero image swap and the stacked dark hero are gone, and images/dark-hero.png was deleted. Dark mode uses the same hero composition as light mode (signature, Antonio PORTFOLIO heading, Me.png character, left intro / right socials) — only colours change.
- New dark mode — Dreamy Night Sky: midnight navy #101A35, #172442, deep indigo #202B50, moonlit ivory text #F5F0E8, muted lavender-grey secondary #C4C9DF, accents #9CB5DF / #B9A8DE. Sparse faint stars, one soft lavender cloud glow, a whisper of moonlight. No neon, no glow text, no pink/purple gradients.
- Light mode unchanged: Watercolour Wash with the real watercolour texture, ivory #F8F7F2, powder blue #B9C9DF, lavender #D8D0E9, navy text #263653.
- Per-section backgrounds (light / dark): About #FCFBF6 / #172442; Education #EFEDF5 / #131E3A; Skills #EAF0F7 / #202B50; Experience #E6EDF5 / #101A35; Projects #E9EEF5 / #182542; Research #F2EFF8 / #1B2A4E; Achievements #F8F7F2 / #101A35; Writing #EAF0F7 / #172442; Creative #F1EFF7 / #141F3D; Hire gradient ivory-blue / indigo. Each section is separated by a hairline border and generous spacing.
- About Me rebuilt as an editorial layout: portrait left with caption, large lede, and two groups ("The person", "The professional") with the original four texts verbatim. New dedicated Education section with its own ring-marker timeline (BSc 2021–2025, Higher Secondary 2019–2021, SSC 2017–2018); Experience is now a work-only single timeline. Education added to desktop + mobile nav.

## Update — 2026-12-09: About back to 4-card showcase + starry dark mode
- About Me restored to the 4-card showcase row (image on top, title + text below) from Rubida's screenshot: Who I Am, What I Study, What I Love, Goals. The editorial layout was removed.
- "Who I Am" now uses Rubida's new portrait (black shawl, blue feather dress, glasses); the previous market photo is kept as images/about-me-old.jpeg. Change Photo upload still works on the Who I Am image.
- Dark mode is now properly starry like space: denser, brighter starfield (several dot layers), a faint grid, a soft lavender nebula glow, and the section backgrounds are semi-transparent so the stars show through every section.

## Update — 2026-12-09: Two independent design systems (light editorial / dark structured)
- Light mode stays editorial watercolour (ivory, powder blue, lavender, real wash texture as an accent only). New magazine rhythm: About and Education headings left-aligned with a small accent rule, other sections centred. Projects became an asymmetric gallery — MediTrack is a featured 2-column horizontal card, Haven Estates and AI Order Automation Assistant are wide 2-column horizontal cards. Research became a magazine feature — the PostVac paper is a large horizontal feature with the other two cards below. Achievements are a more spacious, airy gallery.
- Dark mode was rebuilt as a completely separate professional design system, new palette: main #0B1224, secondary #111D35, surfaces #192744, elevated #202F4F, text #F4F5FA, secondary #B8C3D8, accents #91ACD5 / #AFA3D5. The starfield, faint grid and semi-transparent section backgrounds were removed entirely; the body is a subtle vertical gradient with one very soft indigo glow. Sections alternate solid #0B1224 / #111D35 / #192744 surfaces.
- Theme-specific layouts on the same HTML (no duplicated content): About is a structured profile grid in dark (tall Who I Am portrait panel left, three horizontal panels right); Education is a compact grid timeline with a distinct year/title panel; Skills are flat technical panels with a percentage+name header row and rectangular chips; Experience is structured panels with a left accent border and header row; Projects are a uniform 3-column showcase with bordered tech chips and a bottom action row; Research is an academic two-column presentation (publication + interests, FYDP full-width below); Achievements are numbered 01/02/03 panels; Contact is a split panel (elevated info panel + elevated form panel).
- Responsive per theme: ≤1024px dark About stacks (portrait on top), dark Projects 2-col, dark Contact stacked, light featured/wide projects go full-width vertical; ≤768px dark Education and Research stack, dark Projects 1-col, light research feature stacks; ≤560px everything single column.
- script.js: only the theme-color meta sync changed (#101A35 → #0B1224); the localStorage key and all behaviour are unchanged.

## Update — 2026-12-09: Cinematic dark hero + organic light redesign
- DARK HERO rebuilt as a full-screen cinematic poster: images/cinematic-hero.jpg (girl with long dark hair and glasses standing at a desk with a laptop, easel with a colourful painting beside her, night sky, moon, mountains, city lights) is the full-bleed background; her name is the main typography on the left (Mr De Haviland), PORTFOLIO steps back to a small letterspaced label, "Software Developer" + tagline + availability badge beneath; navigation becomes a fixed vertical column on the right edge on desktop (top bar + hamburger return on tablet/mobile); the explore arrow sits bottom centre with a bounce and an "Explore my work" label and scrolls to #projects (both themes now); socials are a minimal row at bottom-right. Me.png is hidden in dark mode. On mobile (<=768px) the dark hero is a dedicated composition: name on top, the illustration as a rounded poster panel below (dark-hero-mobile-img), arrow at the bottom.
- LIGHT MODE is softer and more organic: the fixed full-site watercolour wash is removed (the texture now appears only as an accent behind the hero character area); every section has its own organic wash blob (irregular border-radius shapes in powder blue / lavender / muted blue at different positions) plus varied radial washes; light section dividers and hard card borders are removed in favour of soft shadows and tinted surfaces; the hero is full-screen (100svh) in both themes.
- DARK SECTIONS keep their structured layouts and palette, with one very soft indigo/violet glow per section at a different position. No stars or grids anywhere.

## Update — 2026-12-09: dark landing matched to Rubida's reference poster
- Dark hero artwork replaced with Rubida's own close-up illustration (images/cinematic-hero.jpg, 1800px): girl with glasses and bow under a moonlit mountain sky. The earlier wide standing-desk illustration is kept as images/cinematic-hero-wide.jpg; the seated variant is images/cinematic-hero-seated.jpg.
- Name restyled to match the reference: script "Rubida" over a Playfair Display serif "Islam Oishe", overlapping; PORTFOLIO label + bold "Software Developer" beneath. Availability badge and tagline are hidden in the dark hero (the reference carries neither).
- Dark vertical navigation restyled as translucent pill buttons (Hire Me is a solid light-blue pill), matching the reference; theme toggle stays as the circular button below them.
- Hero background repositioned (62% 28%) so the moon and her face stay in frame; left scrim strengthened for name readability. Mobile poster panel keeps her face with object-position 60% center.

## Update — 2026-12-09: dark hero name bigger + badge/tagline restored
- Dark-mode name enlarged ~15% (script clamp up to 7rem, Playfair serif up to 5rem; tablet/mobile scaled up too).
- "Available for 2026" badge and the tagline are back in the dark hero under PORTFOLIO / Software Developer, as in Rubida's screenshot: translucent dark pill with an accent-blue dot, tagline in ivory below it.

## Fix — 2026-12-09: light hero vertical centring
- The light hero was top-aligned inside its 100svh frame (padding 200px/230px), so on a laptop viewport the whole bottom third of the screen was empty grid. The hero content is now vertically centred (justify-content: center, padding 150px/130px) so the composition fills the screen instead of clustering at the top. The character standing in the middle of PORTFOLIO is the original design, unchanged.

## Update — 2026-12-09: smooth theme transition
- Switching themes now crossfades instead of jumping: the page dims over ~0.28s, the whole design system (colours, backgrounds, layouts) swaps while hidden, then fades back in; colours, borders and shadows also ease over 0.6s during the change. Double-clicks mid-fade are ignored, and reduced-motion users get an instant swap.

## Update — 2026-12-09: theme switch is a soft flip, not a dim
- The dim/fade is gone. Switching themes now flips the page like a card: it turns away in 3D, the whole design system swaps while the page is edge-on, then the new theme swings back in (~0.7s total). Colours, borders and shadows still ease over 0.6s during the change. Double-clicks mid-flip are ignored; reduced-motion users get an instant swap.

## Update — 2026-12-09: theme switch is a fade (flip removed)
- The 3D flip is gone. Switching themes now fades: a full-screen veil in the new theme's own background colour fades in over the old theme, the design system swaps underneath, then the veil fades out to reveal the new theme (~0.7s total). No dimming to black, no white flash. Colours, borders and shadows still ease over 0.6s. Double-clicks mid-fade are ignored; reduced-motion users get an instant swap.

## Update — 2026-12-09: galaxy foundations for dark inner pages
- The galaxy image Rubida sent (images/galaxy.jpg, 1468x704) is now the visual foundation of the dark-mode inner pages. The cinematic landing hero is untouched — still the moonlit-mountain poster.
- Each of the 10 inner sections + footer gets its own crop (different background-position) with a dark navy overlay gradient (0.68–0.86, lighter where the nebula should breathe, stronger where text is dense) and a faint indigo/violet glow for atmospheric light. The solid navy base colour stays underneath, so contrast never depends on the image alone.
- Dark cards are now frosted glass: --card-bg / --elevated are translucent rgba with a 10px backdrop blur, so the nebula shows through instead of solid rectangles. Hero controls, nav, form inputs and the light theme are unchanged.
- Housekeeping: the preview builder and jsdom test suite now live in the workspace (build_preview.py, domtest/test3.js) after /tmp was cleared by a VM restart; the suite gained galaxy checks (image behind all 10 sections, crops differ, hero still cinematic, cards translucent).

## Update — 2026-12-09: pastel-sky foundations for light inner pages
- The sky image Rubida sent (images/pastel-sky.jpg, 1493x640) is now the foundation of the light-mode inner pages. The light landing hero is untouched — still its original watercolour composition. Dark mode is untouched (galaxy stays).
- Each of the 10 inner sections gets its own crop (different background-position) with a translucent ivory/lavender/blush overlay gradient (0.62–0.84, lighter where the sky should breathe) over the section's own ivory tint as the base. The organic wash blobs stay as a second soft layer.
- Light cards are now layered glass: --card-bg is translucent white (0.62) with a 10px backdrop blur, so clouds show through instead of solid rectangles.
- Light layout loosened: inner sections get roomier vertical rhythm (120px), About keeps its four-card row but the 2nd/4th cards sit 28px lower with softly irregular edges, the middle Skills card drifts lower, and project/research/skill cards get a softer 24px radius. No heading, content or dark-mode rule was changed.

## Update — 2026-12-09: Education + Experience share one page
- Education and Experience are now one section (id="education") in both themes: the Education timeline first, then the Experience roles below it as #experience with 110px of breathing room, on the same sky (light) / galaxy (dark) chapter instead of two separate ones. The standalone Experience section is gone (11 sections -> 10).
- The nav keeps both links, now ordered Education, Experience, Skills to match the page; the footer gained an Experience link. Scroll-spy tracks the nested Experience anchor too (it now measures positions with getBoundingClientRect instead of offsetTop).
- Removed the now-dead #experience sky/galaxy backgrounds and blob; the combined page keeps the Education crop in both themes. All content, headings and timeline styling are unchanged.

## Update — 2026-12-09: Education + Experience side by side
- The merged page is now two columns, like Rubida's reference: one big centred "Experience" heading, then Education (graduation-cap icon) on the left and Experience (briefcase icon) on the right, each with its own timeline line and dots. Columns stack vertically on phones.
- The combined sub reads "My academic background and the work I've done along the way." All six timeline cards are unchanged. The page heading is centred with a centred accent bar (was left-aligned).
- Scroll-spy is back to tracking sections only, since both columns share one top. The .experience-part 110px stack gap is gone.

## Update — 2026-12-09: uniform project grid, both modes
- The Projects section is now one uniform 3-column grid in both modes, like Rubida's reference: every card is the same vertical card — big image on top (220px, both modes), title, description, tags and links below. The light asymmetric gallery is gone (no more 2-column featured/wide spans or horizontal cards); the dark overrides that reset them are gone too.
- Grid: 3 columns on desktop, 2 at tablet, 1 on phones, in both modes. Card radius is 15px in both modes (light leaves the 24px organic group; dark 10px override removed). The MediTrack "Featured" badge stays on its image. Projects without screenshots still use the honest gradient/icon cover — no fake screenshots.

## Update — 2026-12-09: real posters for the 5 cover-only projects
- Rubida supplied poster images for the five projects that had only gradient/icon covers, and each is now that project's card image (1100px wide, JPEG): MediTrack (doctor + AI healthcare tools), Haven Estates (luxury house at sunset, 14 properties), Veloura (boutique, trench-coat model), Crumb & Co. (artisan bakery), AeriVelle (girl reading a glowing book in a moonlit castle). All 12 project cards now show a real image; no gradient covers remain in the HTML.

## Update — 2026-12-09: wider desktop layout + compact mobile project cards
- Desktop: every section container widened from 1200/1280px to 1440px (About row, Skills, Education/Experience, Projects, Research, Achievements, Writing, Creative, Hire, footer), so on a wide screen the content uses the page instead of sitting in the middle with big empty sides. Both themes.
- Mobile (<=768px): project cards are now compact horizontal rows — a 118px thumbnail on the left, title + links on the right — instead of tall full-width cards. Descriptions and tag lists are hidden on phones only (they stay on desktop/tablet). On very small phones (<=480px) the thumbnail shrinks to 96px. The Featured badge is hidden on mobile.
- Mobile: section top/bottom padding reduced from 100/120px to 72px, so there is less empty space between sections on phones.
- Note: /tmp was cleared by a VM restart during this turn; the jsdom harness had to be reinstalled before testing.

## Update — 2026-12-09: real mobile/tablet navigation bar + rebuilt mobile hero
- Navigation (<=1024px, both modes): the small floating pill is gone. There is now a real full-width top bar — "Rubida" brand on the left, hamburger + theme toggle on the right — with the link panel dropping down just under it (64px). Desktop pill and dark vertical nav are unchanged.
- Light hero on tablet and phone (<=1024px): the desktop composition was absolute-positioned and collapsed into overlaps on narrow screens (signature over PORTFOLIO, character over the heading, bottom row hanging 300px below). It is now a clean stacked flow: signature, PORTFOLIO on one line (spacer hidden), subtitle, character, then badge / tagline / buttons / socials, all centred, nothing overlapping.
- Socials on phones (<=768px, both modes): buttons shrunk to 38px with 8px gaps and centred, so all seven fit one row on most phones and wrap neatly centred on the narrowest ones.
- Cards on phones (<=768px, both modes): About images 210px -> 150px with tighter body padding, Skills cards 40px -> 26px padding, research images 200px -> 150px with tighter body padding.

## Update — 2026-12-09: light-mode phone project grid fixed
- Root cause: the 2-column project grid rule sat in a <=1024px block, where it overrode the phone 1-column rule in light mode. Dark mode had its own later 1-column override, which is why dark looked perfect and light broke into two squeezed columns with truncated titles, clipped buttons and horizontal overflow. The 2-column rule is now tablet-only (769-1024px); phones get 1 column in both modes.
- Also hardened the compact phone card row with min-width: 0 on the card body so long titles shrink instead of pushing the card wider than the screen.

## Update — 2026-12-09: mobile light hero rebuilt as photo + navy card
- Layout idea from Rubida's reference (phone hero: big name over a full-bleed photo, dark rounded card overlapping the bottom with role, quote, buttons and a footer). Her own photo from WhatsApp (white outfit, warm sunlight, bookshelf) is the visual, saved as images/hero-photo.jpg (1080x1440).
- Phones only (<=768px, light mode): the hero is a full-bleed photo (58svh) with her name in white script + serif over it, then a navy #263653 card overlapping the photo's bottom edge — role line "I'm a Software Developer", tagline as a Playfair quote, "See my work" (white) + "Hire Me" (outline) buttons, and a footer with "Available for 2026" and "Contact me". The socials sit below the card on the ivory background. The illustration, PORTFOLIO heading, subtitle, badge and scroll arrow are hidden here.
- No invented content: the reference's star rating and customer count were left out (no verified figure). Desktop and tablet light hero, and all of dark mode, are untouched.

## Update — 2026-12-09: dark hero gets the same photo + card layout; name bigger on mobile/tablet
- Dark (<=1024px, phones + tablets): the landing page now uses the same photo + card layout as light mobile — the cinematic illustration (cinematic-hero.jpg) full-bleed on top with her name over it, then a dark frosted-glass card (rgba(25,39,68,0.78) + blur) overlapping the photo's bottom edge, with the same role / quote / buttons / footer and the socials below. The dark poster image element moved into the shared .hero-photo panel. The dark desktop poster hero is untouched.
- Name bigger (mobile + tablet only, both modes): signature script 2.9rem/13vw -> 3.4rem/15vw (max 5rem), serif 1.9rem/8.5vw -> 2.2rem/10vw (max 3.2rem); tablet light signature 2.4rem/10vw -> 2.8rem/11vw (max 5rem). Desktop names unchanged.
- Housekeeping: the photo panel was renamed .light-hero-photo -> .hero-photo (and the light image .hero-photo-light) since it now serves both modes.

## Update — 2026-12-09: light phone hero rebuilt to Rubida's reference design
- Light (<=768px phones only): the landing page now follows the reference she sent — transparent top bar with the "Rubida" script logo on the left and a single translucent pill holding the hamburger + theme toggle on the right; an "Available for 2026" pill; her name in big blue script over navy serif; "SOFTWARE DEVELOPER" and "CODE · DESIGN · CREATE" lines; her photo as a background-removed PNG cutout (images/hero-photo-cutout.png, 640x672, made with rembg/u2net from her original images/hero-photo.jpg — face intact, background removed) blending into the pastel sky; a white glass card with the star badge on its top edge, the quote "I design and code beautifully simple things and i love what i do." (simple/love in italic blue), five stars + "12+ projects" (her real count, not the reference's "0+"), navy "See my work" + outline "Hire Me" buttons, and the "Available for 2026 / Contact me" footer; five real social icons below (the X/Facebook placeholders are hidden here). The original photo (hero-photo.jpg) is kept as the cutout's source. Tablet light, desktop and all of dark are untouched.

## Update — 2026-12-09: light phone hero uses her photo as the background
- Light (<=768px phones only): the hero background is now her photo exactly as she sent it (images/hero-bg.jpg, 903x1599 — window light, leaves, flowers), full-bleed with no veil and no alteration to her face; the reference layout sits on top of it — transparent top bar with the "Rubida" script logo and the translucent pill nav, "Available for 2026" pill, big blue-script name over navy serif, "SOFTWARE DEVELOPER" and "CODE · DESIGN · CREATE", the white glass card (quote, five stars + "12+ projects", buttons, footer) and the five social icons. The background is positioned 65% 18% so her face stays in frame on narrow phones. The PNG cutout (hero-photo-cutout.png) is no longer used on the page and the file is kept as a spare; the original photo (hero-photo.jpg) is also kept. Tablet light, desktop and all of dark are untouched.

## Fix — 2026-12-09: light phone hero was showing the old navy-card design (block-order bug)
- Rubida's screenshot showed the light phone hero mixing designs: the old navy card, a white "See my work" button, the dark illustration on top and her photo behind it. Cause: the superseded "photo + navy card" block sat LATER in style.css than the new reference-design block, so at equal specificity it won every conflicting rule (photo panel, navy card, white button, name over the photo, hidden subtitle) — and its `.hero-photo img { display: block }` even showed the dark illustration inside the panel in light mode. Fix: deleted the whole superseded block (228 lines) and moved the flow rules it provided (center-stage, character-wrapper, hiding PORTFOLIO/character/old badge/arrow) into the reference-design block.
- While verifying with a real headless browser, also found and fixed: dark phones/tablets hid "See my work" (the desktop dark rule hides it for the explore arrow, and the mobile dark block never re-showed it) — it now shows in light blue on dark phones/tablets. The reference block also now explicitly shows the "Hire Me" button and the card footer, which the deleted block used to provide.
- Verified with a real Chromium render at 390px in both modes (screenshots checked by eye): light shows her photo as the background with the white card, quote, stars, 12+ projects, both buttons and the footer; dark shows the illustration, the tagline, both buttons and the footer.

## Fix — 2026-12-09: her face was hidden behind the card on phones
- Rubida's screenshot showed the white card covering most of her face. Cause: with the photo as a full-height background, cover scaling put her face at ~55% of the hero height — right where the card sits. Fix: the photo is now a 58svh panel behind the top of the hero (`.hero-photo`, background-position 50% 55%), so her face sits in the panel's upper half, clear of the card that overlaps the panel's lower part; the text sits above the panel (center-stage z-index 1) and the area below the panel is ivory. Verified with a real Chromium render at 390px: her face is fully visible above the card in light mode; dark mode is unchanged.

## Fix — 2026-12-09: fading card + left-aligned text on light phones
- Rubida marked the card area and sent two references. The card is now a fading frosted panel like the second reference: a vertical white gradient (0.78 at the top fading to 0.05 at the bottom), stronger blur, no border, soft shadow, so the photo shows through the lower half; the quote, stars and buttons stay centred inside it. The footer lost its top rule and is grouped on the left with a divider, sitting in the card's faded zone so it reads as on the photo.
- The badge, name and role lines are now left-aligned like the third reference (center-stage text-align left, overriding the tablet centring), and the script/serif name parts are each on their own line, so "Islam Oishe" no longer runs across her hair. The card contents and socials stay centred. Verified with a real Chromium render at 390px in both modes; dark mode untouched.

## Fix — 2026-12-09: card is a soft veil, not a rigid panel
- Rubida said the fading card still read as a rigid white background. The white is much lighter now (gradient 0.50 at the top fading to 0.06 at the bottom), the shadow is gone, and the blur is stronger (16px), so the frosting itself — not a white panel — is what you see: the photo shows right through the card and it dissolves at the bottom with no hard edge anywhere. The quote, stars and buttons stay fully opaque and readable. Verified with a real Chromium render at 390px; dark mode untouched.

## Fix — 2026-12-09: photo is the whole background, card on top
- Rubida corrected me: she never wanted the card faded — she wanted her photo as the whole background with a card on top, like her reference. So the photo is the full #home background again (cover, positioned so her face sits right), and the card is a real card on top of it: frosted white (0.78 to 0.62 gradient), soft shadow, clearly a card. Her face stays clear because the card starts well down the hero (380px top margin), in the gap where her face is — the 58svh panel is gone. Verified with a real Chromium render at 390px, full page: face fully visible above the card, photo behind the card, footer and socials too; dark mode untouched.

## Revert — 2026-12-09: kept the soft-veil version, dropped the full-background one
- Rubida said the full-background + solid-card version (Fix 5) ruined it and to keep the earlier version (the soft veil card with the 58svh photo panel). Reverted exactly that: photo back to the 58svh panel behind the top of the hero, card back to the light fading veil (0.50 to 0.06, no shadow, 16px blur), 28px top margin. The left-aligned name, grouped footer and dark mode are unchanged. Verified with a real Chromium render at 390px; all tests pass.

## Change — 2026-12-09: new posters for all five featured projects
- Rubida sent new posters for MediTrack, Haven Estates, Veloura, Crumb & Co. and AeriVelle and asked to change the images for all versions. Replaced all five files in images/ (project-meditrack.jpg, project-haven.jpg, project-veloura.jpg, project-crumb.jpg, project-aerivelle.jpg), resized to the same 1100x618 JPEG as before, same filenames so every reference updates — light and dark, desktop and phone. Verified with a real Chromium render of the Projects grid: all five new posters show. (The /tmp test setup was wiped and reinstalled with jsdom before this run; all tests pass.)

## Push — 2026-12-09: refined portfolio pushed to GitHub (redesign branch)
- Pushed to TheSpaceOfRiri/Portfolio, branch `redesign` (from main at 1034ed7). Text files went up via the GitHub connector (commit 6835bbc: index.html, style.css, script.js, README.md). The 22 images went up via the GitHub website upload (commit b4c2d03: all images the site references; paper1.jpeg was already there and identical, so it was left untouched). Verified: the redesign branch images folder lists all 23 referenced images. Nothing was merged to main — the live site at thespaceofriri.github.io/Portfolio/ is unchanged until the branch is merged. The branch is ready to review and merge on GitHub.

## Merge — 2026-12-09: redesign merged to main (live site)
- Rubida saw the GitHub Pages link still showed the old design because the refined files were only on the `redesign` branch. Created PR #1 (redesign -> main) and merged it (merge commit deaefd8). Verified main now has the refined index.html/style.css/script.js/README.md and all 23 referenced images. GitHub Pages redeploys from main, so the live site at thespaceofriri.github.io/Portfolio/ picks up the new design (allow a couple of minutes + a hard refresh).

## Cleanup — 2026-12-09: redesign branch removed
- After the merge, Rubida asked to remove the `redesign` branch. Deleted via the GitHub website (no delete-branch tool in the connector); verified only `main` remains. All merged content is in main.

## Poetry — 2026-12-09: AllPoetry poems featured in Writing
- Rubida has an AllPoetry account as Inizio (https://allpoetry.com/Inizio). She chose to feature poems on the page rather than just link out. The 3 most recent poems were read live from the public profile and added as poem cards in the Writing section, replacing the empty Poetry card: "The Odd Silence" (Oct 8, 2025), "The Claws of Guilt" (Oct 26, 2024) and "Own" (Apr 24, 2024), each with title, date, full poem text in italic Playfair and a "Read on AllPoetry" link to the poem page. A line below the grid links to her AllPoetry profile and names the other 3 poems on it ("Lost Innocence of The older Self", "Whisper of the Lonely Heart", "Vanishing Echoes"). `.writing-cards` now uses `align-items: start` so the tall poem cards do not stretch the PostVac card. All DOM tests pass.

## Poetry — 2026-12-09 (part 2): uniform cards + click-to-read modal, 2 more poems
- Rubida asked for all poem cards to be the same length as the research card, with the full poem shown on click, and added two more poems. All 5 poem cards are now fixed at 436px (the measured PostVac card height) with the poem preview fading out at the bottom; each card has a "Read full poem" button and an AllPoetry link. Clicking a card (or the button, or Enter/Space on it) opens a modal with the full poem, its date and an AllPoetry link; it closes via the X, the backdrop, or Escape, and restores focus. The two new poems use the exact text Rubida pasted: "Whisper of the Lonely Heart" (Apr 15, 2024, allpoetry.com/poem/17754956) and "Vanishing Echoes" (Apr 14, 2024, allpoetry.com/poem/17751999). The "More poems" line now names only the one remaining unfeatured poem, "Lost Innocence of The older Self". Fixed a flex min-height issue that had pushed the card footers out of view on the longer poems. Verified: all 5 cards 436px, modal opens with the full 20-line Vanishing Echoes and closes with Escape; all DOM tests pass.

## Removal — 2026-12-10: Achievements section and empty Writing cards removed
- Rubida asked to remove, for both themes, the Achievements & Certifications section (all placeholders) and the empty Stories / Personal Reflections cards from Writing. Removed the whole Achievements section, its mobile-nav link, and the two empty Writing cards, plus all achievements CSS (section backgrounds, wash blob, component styles, light/dark theme blocks). The Writing section now holds only the PostVac card and the 5 poem cards; the Art Gallery (Creative) section is untouched. Updated the DOM test counts (8 inner sections, 14 x 1440px containers, 8 pastel-sky / 9 galaxy refs). All DOM tests pass.

## Research — 2026-12-10: FYDP details added from the report; Lost Innocence line removed
- Rubida sent her Final Year Design Project I report (CSE 460, Southeast University) and asked to remove the Lost Innocence writing line and add the FYDP details. Removed the "One more poem — Lost Innocence of The older Self" line from Writing (no more unfeatured-poem pointer; the AllPoetry profile is still linked from each poem card). Replaced the "Details coming soon" FYDP placeholder in Research with the real project from the PDF: "Beyond Sentiment: Detecting Emotional Distress and Support-Seeking Behavior in Bangla Social Media Using Multi-Task Learning" (CSE 460 · Southeast University), with an abstract-based description (multi-task learning, shared encoder + task-specific heads, XLM-RoBERTa vs BanglaBERT, text-only research prototype, not a clinical tool), the team (Sanjida Akter, Ruhid Ghosh, Mst. Khairun Nessa Mim, supervised by Muhaimen Khan) and keyword chips (Bangla NLP, Multi-Task Learning, XLM-RoBERTa, BanglaBERT). Verified in light and dark mode; all DOM tests pass.

## Writing — 2026-12-10: PostVac card removed from Writing; AllPoetry line restored
- Rubida pointed out the PostVac card was still in the Writing section and asked to keep the AllPoetry profile line. Removed the PostVac card from Writing (it stays in Research, where it belongs; the Research card no longer links to Writing). The Writing subheading is now just "Poetry." and the line below the poems is back as "More poems — and everything else — on my AllPoetry profile", with no Lost Innocence mention. Writing now holds only the 5 poem cards. Verified; all DOM tests pass.

## Writing — 2026-12-10: Whisper poem removed
- Rubida asked to remove the "Whisper of the Lonely Heart" poem card from Writing. Removed the card; Writing now holds 4 poem cards (The Odd Silence, The Claws of Guilt, Own, Vanishing Echoes) plus the AllPoetry profile line. All DOM tests pass.

## Theme — 2026-12-10: preview now opens in light mode
- Rubida said the preview opened in dark mode by default and she wants light. The code already defaulted to light for a fresh visitor; her browser had a saved dark theme from earlier dark-mode viewing. Added a ?theme=light / ?theme=dark link override: opening a preview link with ?theme=light forces light mode and saves it, so the next plain open stays light too. The toggle still works and still remembers the choice. Verified: stored dark + ?theme=light opens light and saves light; reopening plain stays light; all DOM tests pass.

## Art Gallery — 2026-12-10: first 3 artworks added
- Rubida sent 3 artworks for the Art Gallery and asked to keep the card widths the same. Replaced the 3 empty "Your artwork goes here" slots with the pieces, resized to 1200x675 JPEG (quality 82): art-bokeh-girl.jpg (digital illustration, silver hair + teal beret, bokeh background), art-perfectly-imperfect.jpg (oil painting, woman with round glasses + white beret, "perfectly imperfect"), art-sketch.jpg (pencil sketch, girl with glasses and crown holding a round face). New .creative-artwork cards sit in the same 3-column grid (equal widths) with a uniform 16:9 frame matching the source images, so nothing is cropped; the section subheading now reads "The personal side — art, made just for joy." Verified: 3 artworks, 0 empty slots, all cards exactly 397.3 x 223.5 px at desktop width in both themes; all DOM tests pass.

## Social links — 2026-12-10: X and Facebook added, all links live
- Rubida gave her 4 social links and asked to add them. X (https://x.com/Ruby62609542) and Facebook (https://www.facebook.com/oishy478/) replaced the two dashed "Add your profile URL here" placeholders in the hero; both were checked live (HTTP 200). LinkedIn was updated to her exact URL (https://www.linkedin.com/in/rubida-oishe-a7ab94378/) in the hero, Hire section and footer. Instagram keeps the clean URL (https://www.instagram.com/fuzzy.fatty.wuzzy) — the ?fqnt= tracking parameter from her pasted link was dropped, same profile. X and Facebook were also added to the footer socials. No placeholder socials remain; the now-unused .social-placeholder CSS was removed. All DOM tests pass.

## Research Interests — 2026-12-10: redesigned from reference, no more empty card
- Rubida said the Research Interests card looked too empty and sent a reference design. Rebuilt it to match: lightbulb icon + "RESEARCH INTERESTS" label on one row, "What I'm curious about ✦" heading, and a 2x2 grid of interest cards, each with a soft-blue icon circle, title, one-line description from the reference, and an arrow circle (heart-pulse for Healthcare AI, users for Human–Computer Interaction, database for Reliable ML / Data Quality, layer-group for Full-stack Systems). The interest cards are uniform (586x90px at desktop) with a hover lift and arrow nudge. The old chips were stretching into tall empty boxes because the chip list had flex-grow: 1 with default stretch — fixed with align-items/align-content: flex-start, so the FYDP keyword chips are compact pills again (36px). To give the 2x2 grid the same room as the reference, the Research section is now three full-width stacked rows (PostVac, FYDP, Interests) in both themes; dark PostVac is a full-width banner image (280px, 200px on phones). On phones the interest cards stack in one column. Verified in light and dark desktop and phone; all DOM tests pass.

## Dark-mode Research layout — 2026-12-10: kept the 2-column academic layout
- Rubida asked to keep dark mode like her screenshot (PostVac + Research Interests side by side, FYDP full-width below). Reverted the dark-mode Research grid to that layout: PostVac col 1 row 1 (180px image), Interests col 2 row 1, FYDP full-width row 2. The new 2x2 interest cards stay inside the Interests card (uniform 268x189px in the half-width card, icon/title/description/arrow vertically centred). Light mode stays as three full-width stacked rows. Verified: dark grid is 2 columns (605px + 605px), PostVac and Interests share the same top, FYDP sits below; light mode unchanged; all DOM tests pass.
