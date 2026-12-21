# KAFMATHS ACADEMY

A responsive KAFMATHS ACADEMY tutoring website built with React, Vite and Tailwind CSS. It includes a general maths and physics playground, a progressive diagnostic check, and sample practice for GCSE, A-level, IB, SAT and AP curricula.

The diagnostic has ten blocks of ten questions per subject. Scoring at least 8 out of 10 unlocks the block's level (10 through 100); otherwise the check ends with the highest previously unlocked level and a suggested practice stage. It is not a formal assessment or school-grade placement. Progress is kept only while the page is open.

Students can also prepare a flexible lesson request with their preferred days, lesson length and local timezone. Requests are sent to KAFMATHS ACADEMY on WhatsApp and must be confirmed; the site does not provide live availability or confirmed bookings. Curriculum-specific playground questions are original samples, not official exam questions or full syllabus coverage.

## Run locally

```sh
npm install
npm run dev
```

## Build for production

```sh
npm run build
npm run preview
```

## SEO domain configuration

Canonical, Open Graph, structured data, robots and sitemap URLs use `https://kafmaths.netlify.app/`. Update them together if the public domain changes.
