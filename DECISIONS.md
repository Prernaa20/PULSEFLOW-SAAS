# Engineering Decisions — PulseFlow Landing Page

## 1. Design & Architecture Choice
Instead of building a generic template with floating abstract graphics or fake customer badges, I designed **PulseFlow** — an async focus and momentum tracker for engineering teams.
- **Showcase Over Claims:** Placed a realistic interactive dashboard preview directly below the hero section so users immediately see what the product actually looks like.
- **Restrained Motion:** Implemented a single interactive team focus calculator micro-interaction instead of cluttering the page with competing scroll animations.
- **Strict Honesty:** Zero fake testimonials, zero fake logo strips, zero fabricated user counts. Copy focuses strictly on core capabilities and privacy boundaries.

## 2. Trade-offs Under Time Limit & 1-Week Roadmap
- **Time-limit Trade-off:** Used client-side React state for the interactive dashboard tabs and calculator slider rather than building full OAuth backend authentication.
- **What I'd build with a real week:**
  1. Real GitHub & Linear GraphQL API integrations to populate live commit streams.
  2. Automated Slack morning digest webhooks.
  3. Customizable team focus block rules and calendar integration.

## 3. Use of AI Tools & What I Personally Verified
- **Where AI was used:** Used AI to speed up initial component scaffolding and suggest layout utility combinations.
- **What I personally verified and changed:**
  - Audited dark/light mode classes across every component to guarantee 100% theme parity and zero missing dark states.
  - Verified responsive layout at 390px mobile and 1440px desktop with zero horizontal scroll.
  - Fixed Lucide icon imports and props for a clean, warning-free Vite build output.
  - Implemented and verified the Konami code listener (`↑ ↑ ↓ ↓ ← → ← → B A`) and confetti trigger.
