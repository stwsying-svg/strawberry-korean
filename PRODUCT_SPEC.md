# Strawberry Korean — Phase 1 Product Spec

## Product
A mobile-first Korean-learning PWA for iPhone/iPad. Daily target: 15 minutes. Learning balance: 50% practical communication, 50% TOPIK preparation. Curriculum planning references Yonsei Korean progression from beginner through TOPIK level 4; all lesson text, audio, examples, and exercises must be original or properly licensed.

## Visual direction
- Strawberry pink, cream, soft blush, gingham-inspired surfaces, journal stickers.
- Original mascot/sticker artwork only; Ganadi is a style reference, not an asset to copy.
- Rounded cards, gentle shadows, compact mobile navigation, responsive iPad layout.
- Avoid overly childish UI; maintain legible Korean typography.

## Main navigation
1. Home / daily 15-minute quest
2. Courses / level map
3. Review / FSRS queue and mistake notebook
4. My / stats, settings, sync

## Learning modules
Vocabulary, grammar, listening, situational dialogue, reading, writing, etymology, sentence parsing. MP3 audio and shadowing are planned features.

## Daily session
A flexible 15-minute mix of new learning and due reviews. Practical and exam content should remain approximately 50/50 over a rolling learning period.

## Review logic
Use a maintained FSRS implementation (planned: ts-fsrs). Map learner responses to Again/Hard/Good/Easy; schedule every reviewable item across modules. Wrong answers increase retrievability pressure through FSRS ratings and lapse handling, not a simplistic fixed multiplier.

## Architecture target
- Next.js + TypeScript, responsive PWA
- Supabase Auth + PostgreSQL for accounts and cross-device data
- IndexedDB for local lesson cache and offline queue
- Server-side AI proxy; never expose provider API keys in the browser
- Vercel hosting for public web deployment
- Tailscale only for private admin/service access, never required for public learners

## Phase 1 acceptance criteria
- Home page renders well on iPhone and iPad widths
- Daily quest, course map, progress, and bottom navigation are visible
- Tappable quest items show prototype feedback
- Visual system is consistent and accessible
- README explains current prototype limitations and next steps

## Current prototype limitations
Static HTML/CSS/JS only. No real lesson engine, user accounts, FSRS, audio, AI, persistent stats, or cloud sync yet.
