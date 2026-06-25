# Naqash Naseeb Bhatti — Personal Brand Portfolio

**SEO & AEO Optimized | Data-Driven | Static Website**

A clean, minimal, fully data-driven personal portfolio website built with vanilla HTML, CSS, and JavaScript. Zero frameworks. Zero build steps. Zero backend. Optimized for search engines **and** AI answer engines (ChatGPT, Gemini, Perplexity).

---

## Live Demo

Open `index.html` in any browser to preview locally.

---

## What's Different? (SEO + AEO)

This portfolio is built with **dual optimization** in mind:

### SEO (Search Engine Optimization)
- Full Schema.org structured data (Person, ProfilePage, Article, FAQPage)
- Open Graph and Twitter Card meta tags
- Canonical URLs and geo-targeting (Islamabad, Pakistan)
- Semantic HTML5 with proper heading hierarchy
- Alt text on all images
- Mobile-first responsive design
- Fast loading with preloaded critical assets

### AEO (Answer Engine Optimization)
- **FAQ section** with JSON-LD FAQPage schema for AI snippet extraction
- **Answer-first content** — every section leads with the answer
- **Entity-rich copy** — consistent naming, clear job title, location
- **Identity block** in config for AI systems to quote accurately
- **Q&A pairs** embedded in case studies for AI citation
- **How-to-describe line** for consistent AI mentions

---

## Folder Structure

```
naqash-portfolio/
│
├── index.html                    # Homepage (SEO + AEO meta tags)
├── case-studies/                 # Individual case study pages
│   ├── b2b-elevator-meta-ads.html
│   ├── organic-instagram-growth.html
│   ├── viral-cricket-content.html
│   └── multi-brand-management.html
│
├── content/                      # ALL EDITABLE CONTENT
│   ├── site/
│   │   ├── config.json           # SEO, AEO, nav, contact, Person schema
│   │   ├── hero.json             # Headline, summary, CTAs
│   │   ├── about.json            # Bio, stats, photo, location
│   │   ├── results.json          # Key metrics
│   │   ├── expertise.json        # Skills by category
│   │   ├── opportunities.json    # What you're open to
│   │   └── resources.json        # CV, LinkedIn, certifications
│   ├── case-studies/             # One JSON per case study
│   ├── experience/
│   │   └── timeline.json         # Work history
│   ├── testimonials/
│   │   └── all.json              # Client feedback
│   └── projects/
│       └── all.json              # Client list with metrics
│
├── css/
│   └── main.css                  # All styles (purple brand theme)
│
├── js/
│   └── main.js                   # Renderer + Schema injection
│
├── assets/                       # Images and downloads
│   ├── profile/
│   │   └── naqash-profile.jpg
│   ├── case-studies/
│   │   ├── meta-elevator-proof.png
│   │   ├── cric-proof-1.jpg
│   │   ├── cric-proof-2.jpg
│   │   └── tiktok-proof-*.jpg
│   ├── naqash-logo.jpg
│   └── naqash-bg.png
│
├── README.md                     # This file
├── vercel.json                   # Vercel deployment config
└── .gitignore
```

---

## Quick Start

1. **Preview locally:** Open `index.html` in Chrome/Firefox/Safari
2. **Deploy:** Drag folder to [Vercel](https://vercel.com) or push to GitHub → connect to Vercel/Netlify

---

## How to Update Content

### Change Your Name / Contact
**File:** `content/site/config.json`

Edit:
- `meta.title` — Browser tab title
- `meta.description` — SEO description (keep under 160 chars)
- `person.name`, `person.jobTitle` — For Schema.org
- `contact.email`, `contact.phone`, `contact.linkedin`
- `person.sameAs` — Add/remove social profiles

### Update Hero Section
**File:** `content/site/hero.json`

Change `headline`, `subheadline`, `ctaPrimary`, `ctaSecondary`.
The `aeo_summary` field is what AI engines will likely extract — keep it factual and concise.

### Update About
**File:** `content/site/about.json`

Edit `paragraphs` array. Each string = one paragraph.
Update `highlights` for stat boxes.
Change `photo` path if you replace the image.

### Add a Case Study
**Step 1:** Create `content/case-studies/your-case-study.json`

```json
{
  "id": "your-case-study",
  "title": "Your Title",
  "client": "Client Name",
  "industry": "Industry",
  "duration": "X months",
  "role": "Your Role",
  "featured": true,
  "summary": "One-line result.",
  "coverImage": "./assets/case-studies/your-image.jpg",
  "challenge": "Describe the problem...",
  "approach": ["Step 1...", "Step 2..."],
  "results": [{"metric": "X", "label": "What improved"}],
  "tags": ["Tag1", "Tag2"],
  "aeo_question": "What question would someone ask AI about this?",
  "aeo_answer": "The direct answer AI should give."
}
```

**Step 2:** Copy `case-studies/case-study-template.html` to `case-studies/your-case-study.html`

**Step 3:** Add ID to `js/main.js`:
```javascript
const caseStudyFiles = ['b2b-elevator-meta-ads', 'organic-instagram-growth', 'viral-cricket-content', 'multi-brand-management', 'your-case-study'];
```

**Step 4:** Add cover image to `assets/case-studies/`

### Add a Testimonial
**File:** `content/testimonials/all.json`

Add to `items` array:
```json
{
  "id": "test-new",
  "quote": "What they said...",
  "author": "Name",
  "title": "Title, Company",
  "photo": "./assets/testimonials/name.jpg"
}
```

### Update Experience
**File:** `content/experience/timeline.json`

Add to `items` array with `company`, `role`, `startDate`, `endDate`, `description`, `highlights`.

---

## SEO Checklist (Pre-Deploy)

- [ ] Update `config.json` with your real domain in `meta.url`
- [ ] Add your CV PDF to `assets/naqash-naseeb-bhatti-cv.pdf`
- [ ] Verify all case study cover images exist
- [ ] Set up Formspree and update form ID in `js/main.js`
- [ ] Test on mobile (responsive is built-in)
- [ ] Submit sitemap to Google Search Console after deploy
- [ ] Verify Schema.org with [Google Rich Results Test](https://search.google.com/test/rich-results)

---

## AEO Checklist (AI Engine Optimization)

- [ ] FAQ section renders with JSON-LD schema (check page source)
- [ ] Identity statement in `config.json` is clear and quotable
- [ ] `aeo_question` and `aeo_answer` in every case study
- [ ] Consistent naming: "Naqash Naseeb Bhatti" everywhere
- [ ] Location mentioned clearly: "Islamabad, Pakistan"
- [ ] Key metrics are specific and verifiable
- [ ] Test your name in ChatGPT / Gemini / Perplexity after deployment

---

## Contact Form Setup

1. Sign up at [formspree.io](https://formspree.io)
2. Create a form, get your form ID
3. In `js/main.js`, replace `YOUR_FORM_ID` with your actual ID:
   ```javascript
   action="https://formspree.io/f/YOUR_FORM_ID"
   ```

---

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project → Select repo → Deploy

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → Add New Site → Import from Git

### GitHub Pages
1. Push to repo
2. Settings → Pages → Select branch → Save

---

## Performance

- Zero JS frameworks
- Zero CSS frameworks
- JSON loads in parallel
- Images use `loading="lazy"`
- Critical assets preloaded
- Target Lighthouse score: 95+

---

## Browser Support

Chrome 80+, Firefox 75+, Safari 13+, Edge 80+

---

## License

Your personal portfolio. Use it, modify it, make it yours.
