# HexNotch — Website design direction

## Objective

Build a distinctive, product-led landing page for HexNotch, a Windows desktop notch. The site should make the product's value and interaction model obvious, turn the real app into the visual identity, and make downloading straightforward. Treat this as a redesign, not a restyle of the current gallery.

## Visual direction

- Premium desktop utility: precise, restrained, technical, approachable. Dark neutral surfaces are a starting direction, not a requirement. Choose a coherent palette based on the actual product and footage.
- Use Raycast for product presentation, Linear for hierarchy and restraint, and NotchNook for desktop context. Do not copy their layouts, branding, or copy.
- Use editorial typography, generous but intentional spacing, a consistent grid, one dominant visual per section, and a few memorable compositions rather than repeated cards.
- Avoid generic SaaS templates, excessive pills, glowing gradient blobs, gratuitous glassmorphism, decorative dashboards, stock imagery, fake metrics, and unsupported claims.
- Spell the product name HexNotch in marketing copy; preserve real repository names and URLs.

## Content architecture

1. Hero: product name, one clear benefit, download CTA, source link, and large real desktop footage showing the notch in context. Make the introductory video discoverable with a play control; do not autoplay a long video by default.
2. Feature story: organize existing demos by user goals, not implementation details. Suggested groups: Search, File Shelf, Media, Productivity (notifications, Pomodoro, prayer times), Personalization. Confirm actual features from the repository and available assets; revise groups if warranted.
3. Give the most important features their own spacious compositions. Smaller interactions belong in accessible tabs or selectable subfeatures within the relevant group. Avoid hiding all major features behind a single gallery.
4. Download and installation: preserve verified platform requirements, release links and installation steps. Disclose unsigned executable status accurately if applicable. Do not invent versions, compatibility, licensing, or download statistics.
5. Footer: source repository and relevant existing links.

## Video and interaction

- Discover existing intro, feature clips, posters and manifests before implementation. Reuse authentic recordings rather than recreating the UI or generating fake screenshots. Preserve original assets and native animation timing.
- Prefer WebM with MP4 fallback where both exist; use posters, appropriate preload, responsive dimensions and stable aspect ratios. Lazy-load below-fold media and pause hidden/offscreen clips. Autoplay only short, muted, inline demos when appropriate; provide a pause control. Respect reduced-motion preferences, including autoplay.
- Use motion to communicate how HexNotch behaves: a restrained hero entrance, purposeful section reveal, and smooth transitions between selected demos. Prefer transform/opacity and the existing stack's animation facilities; add dependencies only when justified. Avoid scroll hijacking, constant parallax, fake cursors, and unnecessary delays.
- Ensure keyboard operation, visible focus, meaningful accessible names, legible contrast, and reliable touch interaction. No hover-only essential content.

## Workflow and acceptance

- Inspect the actual website repository, routes, stack, existing assets and download flow. Preserve current functionality and deployment configuration unless a change is justified.
- Before coding, articulate a visual thesis, a content plan and two or three purposeful motion ideas. Produce two or three meaningfully distinct visual concepts where tools support it, choose the strongest against the brief, and record why. Do not merely vary accent colors.
- Implement the complete page using the existing stack. Verify with real browser screenshots at approximately 1440, 1024, 768 and 390 CSS pixels; check layout, copy, media, keyboard navigation, reduced motion, responsiveness and broken links. Review the rendered page and refine it at least once after the initial implementation.
- Run relevant build and lint checks. Report what changed, assets reused, checks run, any limitations, and remaining issues. Do not publish or deploy without explicit permission.
