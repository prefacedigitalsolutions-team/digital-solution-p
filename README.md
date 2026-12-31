# Preface Digital Solutions: Agency Website

Delhi ki web design agency ki website. Ye README chat me diye gaye code ke hisaab se hai.

## 1. Tech stack
- Next.js 16.5 (App Router, Turbopack), TypeScript
- three.js (3D), GSAP + ScrollTrigger (scroll animation)
- Plain CSS, har component ki alag CSS file
- Font: Plus Jakarta Sans (next/font, variable --font-main)
- Install: npm i three gsap  |  npm i -D @types/three

## 2. Colors (app/globals.css)
| Variable | Code | Use |
|---|---|---|
| --black | #07090c | Main background |
| --white | #ffffff | Text, light sections |
| --cyan  | #00e5ff | Main highlight |
| --red   | #ff2e43 | Halka accent |

## 3. Design rules
- Professional, animated, naya design. Basic ya repeat design nahi
- Border radius sirf 1px (round: Home pause button, Portfolio "View" cursor)
- Har jagah alag button animation
- Animation smooth ho aur loading fast rahe

## 4. Common components

### Navbar (components/Navbar/Navbar.tsx + .css)
- Full screen curtain menu: red, cyan, black parde upar se aate hain
- Active page highlight (cyan + side line), baki pages dhundhle
- Hover par focus us link par, link thoda aage khisakta hai
- Patla font (weight 300)
- "Start a Project": letters ek-ek karke upar roll
- Menu/Close text slide, icon cross banta hai
- Logo hover par "P" ghoomta hai

### Footer (components/Footer/Footer.tsx + .css)
- Home par hidden. Year YEAR constant se aata hai
  (new Date() server render me error deta tha)
- CTA button: blinds fill
- Links: underline animation, columns scroll par upar aate hain
- Bada "PREFACE": mouse spotlight
- Delhi live time, Back to top
- Contact page par CTA block hide karna tha (check karo)

## 5. Pages

### Home: app/page.tsx
Components: Home/H-bannar.tsx + .css
- Sirf full screen video, navbar ke saath
- Opening: 6 shutters, video zoom aur frame reveal
- Left thought: "Ideas se websites tak."
- "Explore More": corner brackets + arrow drop, click par cyan wipe, /about
- Play/Pause button
- Video abhi sample hai (VIDEO constant)

### About: app/about/page.tsx
Components: About/About.tsx, About.css
- About-3d.tsx: 3D laptop, load par ghoomkar entry, scroll par khulta hai,
  screen par image website (shader reveal, andar scroll).
  Performance ke liye optimized, section height 240vh
- Story.tsx + Story.css: dark background, 5 steps
  (Discover, Wireframe, Design, Develop, Launch), pinned scroll,
  cyan scan line se mockup badalta hai
- Why.tsx + Why.css: horizontal scroll cards, image parallax,
  grayscale se color, progress bar

### Services: app/services/page.tsx
Components: Services/
- ServiceBanner: three.js shader image slider (strip + wave),
  5 tabs with auto progress, "Get a Quote" line stretch button
- ServiceDetails: sticky image diagonal wipe, "Discuss This" 3D flip button
- ServiceFaq: white background, accordion, letter scramble button
- Services: Web Design, Development, UI/UX, SEO, Support

### Portfolio: app/portfolio/page.tsx
Components: Portfolio/
- WorkBanner: infinite 3D curved wall, drag, hover color,
  click par image bada view, skew sweep button
- CaseStudy: "Lookbook" expanding panels (before/after hata diya),
  hover par full page screenshot scroll, bracket button

### Blog: app/blog/page.tsx
Components: Blog/
- BlogBanner: 3D magazine page flip, corner fold button
- BlogList: category filter, mouse ke saath tairti image,
  article side drawer (id="articles")

### Contact: app/contact/page.tsx
Components: Contact/
- Contact.tsx + .css: left globe, right white 3-step form,
  WhatsApp par message, circle fill button
- ContactGlobe.tsx: dotted world map globe, Delhi red pulse, drag

## 6. Baaki kaam
- [ ] Apni video aur images lagana (abhi picsum sample hain)
- [ ] Asli projects, live links, blog articles
- [ ] WhatsApp, email, phone, social links (Footer, Contact)
- [ ] Unused files delete: Home-ani.tsx, ContactWave.tsx
- [ ] Mobile testing, npm run build

## 7. Mere saath kaam kaise karein
- Reply mere language me
- Ek baar me ek file/section, NEW ya REPLACE likho
- Batao aur kahan change karna hai
- Code seedha chat me do, download file nahi



