# Aman — Premium Portfolio (React + Vite + Tailwind + Framer Motion)

A premium, 2026-level portfolio for **Aman**, a Full-Stack AI-Powered Developer based in Delhi.
Built to feel like a blend of a modern SaaS company, AI consultancy, and premium digital agency.

## ✨ What's inside

- **React 18 + Vite 5** — fast dev, optimized prod build
- **Tailwind CSS** — design tokens, dark/light mode (class strategy)
- **Framer Motion** — premium animations, magnetic buttons, scroll reveals
- **Lucide React** — clean, consistent iconography
- **react-helmet-async** — runtime SEO meta
- **Component-based architecture** — clean folder structure
- **Accessible** — semantic HTML, skip link, reduced-motion support
- **SEO optimized** — meta, OpenGraph, Twitter, JSON-LD Person schema
- **Responsive** — mobile, tablet, laptop, desktop

## 📁 Structure

```
src/
├─ components/
│  ├─ sections/        # Hero, About, Skills, Projects, Services, WhyMe, Process, Testimonials, Blog, Contact
│  ├─ ui/              # Section, MagneticButton, AnimatedBackground
│  ├─ Navbar.jsx
│  ├─ Footer.jsx
│  ├─ Loader.jsx
│  └─ FloatingWhatsApp.jsx
├─ data/               # skills, projects, services, process, blog
├─ hooks/              # useTheme, useScrollProgress
├─ lib/config.js       # 🔑 Edit your personal details HERE
├─ styles/index.css    # Tailwind layers + design tokens
├─ App.jsx
└─ main.jsx
```

## 🔑 Edit your details

Open **`src/lib/config.js`** and replace:

```js
email: 'aman@example.com',
whatsappNumber: '91XXXXXXXXXX', // country code + number, no +/spaces
calendlyUrl: 'https://calendly.com/your-handle/discovery-call',
socials: {
  linkedin:  'https://www.linkedin.com/in/your-handle/',
  github:    'https://github.com/your-handle',
  instagram: 'https://instagram.com/your-handle',
}
```

That's it — every CTA across the site (WhatsApp, Email, LinkedIn, GitHub, Instagram, Book a Call) auto-updates.

## 🚀 Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in /dist
npm run preview  # preview the production build
```

## 🧠 Where to update content

| Section          | File                          |
| ---------------- | ----------------------------- |
| Skills           | `src/data/skills.js`          |
| Projects         | `src/data/projects.js`        |
| Services         | `src/data/services.js`        |
| Process steps    | `src/data/process.js`         |
| Blog posts       | `src/data/blog.js`            |
| Personal details | `src/lib/config.js`           |
| SEO meta         | `index.html` + `App.jsx`      |

## 🎨 Design system

- **Fonts**: Inter (body) + Space Grotesk (display) + JetBrains Mono (code)
- **Brand**: blue → violet → cyan gradient
- **Theme**: dark by default, light supported, persisted in localStorage
- **Glass**: `.glass`, `.glass-card`
- **Buttons**: `.btn-primary`, `.btn-ghost`, `.btn-whatsapp`

## 📈 SEO & Performance

- JSON-LD `Person` schema in `index.html`
- OG + Twitter tags
- `robots.txt` ready (update sitemap URL)
- Code-split: `framer-motion` and `lucide-react` chunked separately
- Lazy mount-friendly structure if you want to add `React.lazy` per section

## 📞 Conversion paths

The site nudges visitors toward three high-intent actions:
1. **Book a Discovery Call** → Calendly URL
2. **Chat on WhatsApp** → wa.me with prefilled message
3. **Send via WhatsApp** form → opens WhatsApp with form details prefilled

Plus a **floating WhatsApp button** is always visible.

---

Made for shipping. Replace the placeholders, run `npm install && npm run dev`, and you’re live.
