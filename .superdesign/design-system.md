# Amitabh Portfolio Design System

## Product

A scroll-driven personal portfolio for Amitabh Dey, an AI, full-stack, and blockchain builder. The page should feel like a living technical notebook: expressive, precise, playful, and credible.

## Architecture

- One long-form page with fixed navigation
- Hero with identity, availability, primary actions, and a compact music player
- About section with a short profile and proof points
- Skills section grouped by capability
- Exactly five selected GitHub projects
- Certificates and milestones
- Three project-derived writing cards
- Contact form and social links
- Custom loading, not-found, and runtime-error states

## Typography

- Display and body: Space Grotesk with system sans-serif fallback
- Labels and metadata: DM Mono with system monospace fallback
- Display headings use `clamp()` and remain large on mobile
- Body copy never drops below 16px
- Metadata never drops below 11px
- Line length stays around 45 to 65 characters

## Color

- Ink: `#101014`
- Paper: `#f5f1e9`
- Milk: `#fffaf0`
- Pink: `#ff5f7a`
- Amber: `#f5b84b`
- Cyan: `#5dd7ff`
- Green: `#9be15d`
- Violet: `#6f46ff`

Use ink and paper for the main contrast. Signal colors communicate categories and motion accents. Do not add colors outside this palette.

## Layout

- Desktop page gutters: `8vw`
- Fixed header gutters: `4vw`
- Section top spacing: 130 to 150px
- Use two-column editorial headers above dense content
- Projects use a balanced five-card grid
- Skills use responsive grouped cards with consistent icon and heading alignment
- All elements align to shared section edges and baselines
- Touch targets are at least 44px tall

## Components

- Buttons: uppercase mono text, compact square corners, strong contrast
- Cards: 1px borders, 4px radius, translucent dark surfaces or clean paper surfaces
- Icons: simple inline outline icons inside 36 to 44px signal-colored holders
- Tags: compact mono pills with subtle borders
- Forms: visible labels, underline inputs, high-contrast focus states
- Social links: icon plus label with a clear hover state

## Motion

- Scroll reveals use opacity and small vertical translation
- Decorative geometry may float or rotate slowly
- Card hover uses a small lift and border-color change
- The music control reflects play and pause state
- Respect `prefers-reduced-motion`

## Responsive Rules

- Collapse multi-column layouts below 900px
- Keep section headings visually dominant on phones
- Prevent decorative art from covering content
- Stack project, skill, and blog grids without horizontal overflow
- Keep the status control concise in the fixed header
- Keep icon labels readable and contact actions easy to tap

## Content Voice

- Clear, technically specific, lightly witty
- Lead with outcomes and real system details
- Avoid inflated claims
- Use evidence from Amitabh's public repositories

## Project Content

- WasteLens: React, Vite, FastAPI, PyTorch CNN, image classification
- Bija-5M: PyTorch, decoder-only Transformer, custom tokenizer, evaluation, reproducible training
- SkillChain AI: React, TypeScript, FastAPI, PostgreSQL, Gemini, GitHub evidence, Stellar credentials
- Nebula Pool: React, TypeScript, Rust, Soroban, Stellar RPC, Freighter, CI/CD
- Semantic Search Engine: Python, sentence-transformers, FAISS, retrieval, Mini RAG

## Skills Content

- AI and ML: PyTorch, Transformers, CNNs, tokenization, evaluation, embeddings, FAISS, RAG
- Full-stack: Next.js, React, TypeScript, FastAPI, PostgreSQL, SQLAlchemy, Alembic
- Web3: Stellar, Soroban, Rust, Freighter, smart contracts, RPC events
- Product engineering: REST APIs, responsive interfaces, testing, CI/CD, GitHub integration
