# Azrael Security — design decisions

This is the decision record for the public site redesign. Accepted choices
come from Cr1ms0n's design clarification, relayed by Product Engineer. Open
questions remain open rather than being silently filled in by implementation.

## Accepted: hybrid site structure

**Decision — 2026-12-01:** The homepage becomes one long scroll with pinned
scenes, side-scrolling, and scroll-in/out zoom. Research reports and project
details keep their own pages and stable URLs.

Rejected alternatives: moving everything to one page with overlays, or
keeping only separate pages with extra motion.

Implementation constraints: preserve native vertical scrolling and normal
links to detail pages. Content must remain readable without animation; touch
and reduced-motion visitors must not depend on a pinned animation to reach
projects or research.

## Accepted: homepage scene order

**Decision — 2026-12-01:** Pinned crimson-globe hero → zoom dive through
application, network, operating system, and kernel layers → horizontal
NightForge, C4, and Lant3rn project strip → selected research reports →
three existing certificate cards → live terminal → contact in the footer.
Projects and reports retain their own pages. Rejected alternatives: research
before projects, or dropping the zoom dive.

The homepage presents only the existing completed AD-RTS, CAPT, and COSJ
certificates. The full list and auto-scrolling certificate presentation live
on About, with pause/manual controls and a reduced-motion static equivalent.
This replaces the earlier slim-badge-row option. Use existing verification
links where present; never invent credentials or verification destinations.

**Follow-up — 2026-12-01:** The owner supplied verification pages for all
three homepage credentials. Operation Cyberdyne — Capture the Flag (Rogue
Labs) is an additional event credential on About only, including the full
list and carousel. Its public issuer badge is stored locally. Keep exactly
the original three homepage cards.
The supplied COSJ issuer URL does not expose a credential to signed-out
visitors. Keep the owner's URL, explain that sign-in may be required, and
also offer the existing public certificate image in all three presentations.

## Accepted: retain the world background video

**Decision — 2026-12-01:** Restore main's original world footage behind the
homepage's crimson globe, with a crimson tint. This is the existing
`/videos/homepage.mp4` clip, separate from the intro's sunrise/sunset assets.
Keep text readable, provide a pause/play control, pause offscreen/in hidden
tabs, and use a static frame for reduced-motion and no-JavaScript visitors.
Background playback waits until the cinematic intro finishes or is skipped.

## Accepted: geometric Azrael wings mark

**Decision — 2026-12-01:** Replace the peak mark with a new geometric mark
drawn from Azrael's wings, animated on load.

Rejected alternatives: sharpening the current peak mark, or a wordmark-only
identity.

The mark will be original inline SVG, reusable at navigation and opening
scales, paired with the Azrael Security wordmark. Motion must have a static
reduced-motion equivalent.

## Accepted: five-second crimson cinematic intro

**Decision — 2026-12-01:** Retain main's cinematic sunrise / sunset intro,
recolor its purple particles crimson, and trim the configured sequence from
11.2 seconds to roughly five seconds. End with the new wings mark assembling
and settling into the header logo.

Preserve Skip, Escape, and repeat-visit skipping. Reduced-motion visitors
receive the static site without waiting through the sequence. Rejected
alternatives: keeping the old intro exactly as-is, or replacing it with a
terminal boot.

## Accepted: crimson-led brand token palette

**Decision — 2026-12-06:** The site palette is centralized as `brand` color
scales in `tailwind.config.js` with matching CSS custom properties in
`src/app/globals.css`. Crimson remains the primary identity color; purple is
the secondary interaction/accent color, forest green marks active/success
state, and platinum supplies borders and muted text. Legacy galaxy/sunrise
and sunset token names are compatibility aliases into those brand scales,
not a separate palette.

New styling should prefer `brand-*` Tailwind colors or the corresponding
`--crimson`, `--purple`, `--forest`, `--platinum`, `--line`, `--panel`, and
`--muted` variables over hard-coded hex values.

## Content truth

Project summaries and detail pages follow their current merged source
READMEs. Distinguish the shipping Lant3rn C baseline from the planned Lantern
Go rewrite; do not claim a dedicated c4 Sliver provider or implemented Mythic
destroy. NightForge's retired duplicate observability services are not part of
the current workstation stack. Selected research is published on the site in
both compiled-report and raw-Markdown forms; unmigrated source material remains
on GitHub, and the site is not a replacement for every repository artifact.
