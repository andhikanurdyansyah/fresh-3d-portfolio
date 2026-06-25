# Premium Portfolio Admin Implementation Plan

## Objective
Build a premium admin studio for the 3D portfolio so the owner can modify/add all currently hardcoded content without editing React component files.

## Current hardcoded content map
- Landing: greeting, first name, last name, role prefix, kinetic role words.
- Navbar/SocialIcons: logo initials, LinkedIn display URL, nav labels, resume path, social URLs.
- About: section title and biography paragraph.
- WhatIDo: 2 service cards with title, subtitle, description, tag arrays.
- Career: section heading and multiple career entries: role, org, period, description.
- Work: project carousel array: title, category, tools, image, link.
- Contact: contact label/link, education entries, social links, footer credit/year.
- TechStack/images/PDF remain asset-based but should be referenceable from admin via path fields.

## Architecture
1. Introduce `src/data/portfolioContent.ts` as the canonical editable content object.
2. Introduce `src/context/PortfolioContentProvider.tsx`:
   - Loads default content from `portfolioContent.ts`.
   - Applies overrides from `localStorage` key `portfolio-content-v1`.
   - Exposes content, updateContent, resetContent, exportContent, importContent.
   - This is client-side persistence for the prototype/admin studio.
3. Refactor public components to consume content through `usePortfolioContent()` instead of hardcoded literals.
4. Add admin route via hash routing, no extra dependency:
   - `/#/admin` opens premium admin studio.
   - Normal portfolio route remains `/` / `/#`.
5. Build `src/admin/AdminStudio.tsx` + `src/admin/AdminStudio.css`:
   - Premium "Content Command Studio" not CRUD.
   - Left rail sections: Identity, About, Services, Career, Projects, Links, Publish.
   - Right live preview summary / completeness / export-import.
   - Editing patterns: command cards, glass panels, inline fields, repeatable list cards, pill tag editor.
   - Use native inputs/buttons with accessible labels.
   - Add save/reset/export/import actions.
6. Keep homepage smooth/3D intact. Do not touch Character logic unless build requires it.

## UX direction
- Dark cinematic studio matching portfolio: black/near-black, glassmorphism, teal/cyan glow, white typography, subtle grid/noise.
- Avoid CRUD/table look. Use content capsules, bento grids, section tabs, live completeness indicators.
- Mobile responsive with horizontal section chips and single-column editor.
- Micro-interactions: hover glow, 150–300ms transitions, no blocking animation.

## Verification
- `npm run build` must pass.
- Browser QA: `/` still loads portfolio, no obvious content regression.
- Browser QA: `/#/admin` opens admin studio and can modify content in localStorage.
- Test edit via browser console/localStorage or DOM input if practical.

## Swarm tasks
1. Data model + provider + public component refactor.
2. Premium admin UI + CSS.
3. Integration QA + build fixes + browser verification.
