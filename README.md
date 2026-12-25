# Preface Digital Solutions: Agency Website

## Stack
Next.js 16.5 (App Router, Turbopack), TypeScript, three.js, GSAP + ScrollTrigger, plain CSS.
Font: Plus Jakarta Sans.
Install: `npm i three gsap` and `npm i -D @types/three`

## Design rules
- Colors: black #07090c, white #ffffff, cyan #00e5ff, red #ff2e43 (halka use)
- Border radius sirf 1px (kuch purane round buttons chhod kar)
- Professional, naya, animated design. Basic ya repeat design nahi
- Har section me alag button animation
- Code halka rahe, loading fast ho

## Pages aur components (components/)
- Layout: Navbar/Navbar (curtain menu), Footer/Footer (Home par hidden, `YEAR` constant)
- Home: Home/H-bannar (sirf video, thought line, Explore More -> /about)
- About: About/About, About-3d (3D laptop), Story (5-step build process), Why (horizontal scroll)
- Services: Services/ServiceBanner (shader slider), ServiceDetails, ServiceFaq
- Portfolio: Portfolio/WorkBanner (3D drag wall), CaseStudy (Lookbook expanding panels)
- Contact: Contact/Contact (3-step form, WhatsApp), ContactGlobe (3D globe)
- Blog: Blog/BlogBanner (3D page flip), BlogList (filter + side drawer)

Har component ki CSS usi folder me hai. Routes `app/<page>/page.tsx` me hain.

## Baaki kaam
- [ ] Sample images aur video badalna
- [ ] Asli projects, links aur blog articles daalna
- [ ] WhatsApp, email, phone, social links (Footer, Contact)
- [ ] Footer me Contact page par CTA block hide hua ya nahi, check karna
- [ ] Unused files delete: Home-ani.tsx, ContactWave.tsx
- [ ] Mobile testing aur `npm run build`

## Mere sath kaam kaise karein
- Hinglish me reply
- Ek baar me ek section, file par NEW ya REPLACE likho
- Code seedha chat me do, download file nahi