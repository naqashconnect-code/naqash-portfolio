/**
 * ============================================================
 * NAQASH NASEEB BHATTI — PERSONAL PORTFOLIO
 * SEO & AEO Optimized Data-Driven Renderer
 * 
 * This file loads JSON content and renders all sections.
 * Includes Schema.org structured data injection for SEO & AEO.
 * ============================================================
 */

// ─── UTILITIES ───

async function loadJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}: ${response.status}`);
  return response.json();
}

function createEl(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([key, val]) => {
    if (key === 'text') el.textContent = val;
    else if (key === 'html') el.innerHTML = val;
    else el.setAttribute(key, val);
  });
  children.forEach(child => {
    if (typeof child === 'string') el.appendChild(document.createTextNode(child));
    else el.appendChild(child);
  });
  return el;
}

function getIcon(name) {
  const icons = {
    'file-text': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    'linkedin': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    'award': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
    'check-circle': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
    'mail': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    'phone': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    'arrow-right': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    'arrow-left': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
    'external': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    'map-pin': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    'globe': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`
  };
  return icons[name] || '';
}

// ─── SCHEMA INJECTION (SEO & AEO) ───

function injectSchema(config) {
  const person = config.person;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${config.meta.url}/#person`,
        "name": person.name,
        "jobTitle": person.jobTitle,
        "description": person.description,
        "image": person.image,
        "url": person.url,
        "sameAs": person.sameAs,
        "knowsAbout": person.knowsAbout,
        "worksFor": {
          "@type": "Organization",
          "name": person.worksFor.name,
          "url": person.worksFor.url
        },
        "address": {
          "@type": "PostalAddress",
          "addressLocality": person.address.addressLocality,
          "addressCountry": person.address.addressCountry
        },
        "alumniOf": {
          "@type": "EducationalOrganization",
          "name": "Istanbul Ticaret University"
        },
        "hasCredential": [
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Certificate",
            "name": "HubSpot Digital Marketing Certification"
          },
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Certificate",
            "name": "Google My Business Certification"
          },
          {
            "@type": "EducationalOccupationalCredential",
            "credentialCategory": "Certificate",
            "name": "Google Offline Sales Certification"
          }
        ]
      },
      {
        "@type": "ProfilePage",
        "@id": config.meta.url,
        "url": config.meta.url,
        "name": config.meta.title,
        "description": config.meta.description,
        "isPartOf": {
          "@type": "WebSite",
          "name": `${person.name} Portfolio`,
          "url": config.meta.url
        },
        "mainEntity": {
          "@id": `${config.meta.url}/#person`
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": config.aeo.faq.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.answer
          }
        }))
      }
    ]
  };

  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(schema);
  document.head.appendChild(script);
}

// ─── SECTION RENDERERS ───

function renderNav(config) {
  const nav = document.getElementById('nav');
  if (!nav) return;
  nav.innerHTML = `
    <div class="container nav-inner">
      <a href="/" class="nav-logo">${config.person.name}</a>
      <nav class="nav-links">
        ${config.navigation.map(item => `<a href="${item.href}" class="nav-link">${item.label}</a>`).join('')}
      </nav>
      <a href="${config.contact.cvFile}" class="btn btn-primary btn-sm nav-cta" download>${config.contact.cvLabel}</a>
      <button class="nav-toggle" id="navToggle" aria-label="Toggle menu"><span></span><span></span><span></span></button>
    </div>
    <div class="nav-mobile" id="navMobile">
      <div class="container nav-mobile-links">
        ${config.navigation.map(item => `<a href="${item.href}" class="nav-mobile-link">${item.label}</a>`).join('')}
        <a href="${config.contact.cvFile}" class="btn btn-primary" download>${config.contact.cvLabel}</a>
      </div>
    </div>
  `;

  const toggle = document.getElementById('navToggle');
  const mobile = document.getElementById('navMobile');
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobile.classList.toggle('active');
  });
  mobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => { toggle.classList.remove('active'); mobile.classList.remove('active'); });
  });
}

function renderHero(hero) {
  const el = document.getElementById('hero');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="hero-inner">
        ${hero.availability ? `
          <div class="hero-badge"><span class="hero-badge-dot"></span>${hero.availability.status}</div>
        ` : ''}
        <h1 class="hero-headline">${hero.headline}</h1>
        <p class="hero-subheadline">${hero.subheadline}</p>
        <div class="hero-actions">
          <a href="${hero.ctaPrimary.href}" class="btn btn-primary btn-lg">${hero.ctaPrimary.label}</a>
          <a href="${hero.ctaSecondary.href}" class="btn btn-secondary btn-lg">${hero.ctaSecondary.label}</a>
        </div>
        ${hero.aeo_summary ? `<div class="hero-aeo-summary"><strong>Quick summary:</strong> ${hero.aeo_summary}</div>` : ''}
      </div>
    </div>
  `;
}

function renderAbout(about) {
  const el = document.getElementById('about');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="about-grid">
        <div class="about-text">
          <div class="section-header">
            <h2 class="section-title">${about.title}</h2>
          </div>
          ${about.paragraphs.map(p => `<p>${p}</p>`).join('')}
          <div class="about-highlights">
            ${about.highlights.map(h => `
              <div>
                <div class="about-highlight-number">${h.number}</div>
                <div class="about-highlight-label">${h.label}</div>
              </div>
            `).join('')}
          </div>
          <div class="about-meta">
            ${about.location ? `<span class="about-meta-item">${getIcon('map-pin')} ${about.location}</span>` : ''}
            ${about.languages ? `<span class="about-meta-item">${getIcon('globe')} ${about.languages.join(' · ')}</span>` : ''}
          </div>
        </div>
        <div class="about-photo">
          <img src="${about.photo}" alt="${about.title}" loading="lazy" />
        </div>
      </div>
    </div>
  `;
}

function renderResults(results) {
  const el = document.getElementById('results');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${results.title}</h2>
        <p class="section-subtitle">${results.subtitle}</p>
      </div>
      <div class="results-grid">
        ${results.items.map(item => `
          <div class="result-card">
            <div class="result-metric">${item.metric}</div>
            <div class="result-label">${item.label}</div>
            <div class="result-context">${item.context}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCaseStudies(caseStudies) {
  const el = document.getElementById('case-studies');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Case Studies</h2>
        <p class="section-subtitle">Deep dives into campaigns and strategies I've led — with real numbers from live accounts.</p>
      </div>
      <div class="case-studies-grid">
        ${caseStudies.map(cs => `
          <a href="./case-studies/${cs.id}.html" class="card-link case-study-card">
            <div class="case-study-card-image">
              <img src="${cs.coverImage}" alt="${cs.title}" loading="lazy" />
            </div>
            <div class="case-study-card-body">
              <div class="case-study-card-meta">
                <span class="tag">${cs.client}</span>
                <span class="tag">${cs.industry}</span>
              </div>
              <h3 class="case-study-card-title">${cs.title}</h3>
              <p class="case-study-card-summary">${cs.summary}</p>
              <div class="case-study-card-tags">
                ${cs.tags.map(tag => `<span class="tag tag-accent">${tag}</span>`).join('')}
              </div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

function renderProjects(projects) {
  const el = document.getElementById('projects');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${projects.title}</h2>
        <p class="section-subtitle">${projects.subtitle}</p>
      </div>
      <div class="projects-grid">
        ${projects.items.map(proj => `
          <div class="project-card">
            <div class="project-card-header">
              <div>
                <div class="project-card-title">${proj.title}</div>
                <div class="project-card-client">${proj.client}</div>
              </div>
            </div>
            <p class="project-card-description">${proj.description}</p>
            <div class="project-card-tags">
              ${proj.tags.map(tag => `<span class="tag tag-accent">${tag}</span>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderExperience(experience) {
  const el = document.getElementById('experience');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${experience.title}</h2>
        <p class="section-subtitle">${experience.subtitle}</p>
      </div>
      <div class="timeline">
        ${experience.items.map(item => `
          <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-header">
              <div class="timeline-role">${item.role}</div>
              <div class="timeline-company">${item.company}</div>
            </div>
            <div class="timeline-meta">
              <span class="timeline-date">${item.startDate} — ${item.endDate}</span>
              <span class="timeline-location">${item.location}</span>
            </div>
            <p class="timeline-description">${item.description}</p>
            <div class="timeline-highlights">
              ${item.highlights.map(h => `<div class="timeline-highlight">${h}</div>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderExpertise(expertise) {
  const el = document.getElementById('expertise');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${expertise.title}</h2>
        <p class="section-subtitle">${expertise.subtitle}</p>
      </div>
      <div class="expertise-grid">
        ${expertise.categories.map(cat => `
          <div class="expertise-card">
            <h3 class="expertise-card-title">${cat.name}</h3>
            <div class="expertise-skills">
              ${cat.skills.map(skill => `<div class="expertise-skill">${skill}</div>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderTestimonials(testimonials) {
  const el = document.getElementById('testimonials');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${testimonials.title}</h2>
        <p class="section-subtitle">${testimonials.subtitle}</p>
      </div>
      <div class="testimonials-grid">
        ${testimonials.items.map(t => `
          <div class="testimonial-card">
            <div class="testimonial-quote">${t.quote}</div>
            <div class="testimonial-author">
              <div class="testimonial-author-photo">
                <img src="${t.photo}" alt="${t.author}" loading="lazy" />
              </div>
              <div class="testimonial-author-info">
                <div class="testimonial-author-name">${t.author}</div>
                <div class="testimonial-author-title">${t.title}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderResources(resources) {
  const el = document.getElementById('resources');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${resources.title}</h2>
        <p class="section-subtitle">${resources.subtitle}</p>
      </div>
      <div class="resources-grid">
        ${resources.items.map(item => `
          <a href="${item.disabled ? '#' : item.file}" class="resource-card"
             ${item.external ? 'target="_blank" rel="noopener"' : ''}
             ${item.disabled ? 'style="opacity:0.5;pointer-events:none;"' : ''}>
            <div class="resource-icon">${getIcon(item.icon)}</div>
            <div class="resource-content">
              <div class="resource-title">${item.title}</div>
              <div class="resource-description">${item.description}</div>
              <span class="btn btn-sm btn-secondary">${item.label}${item.external ? getIcon('external') : ''}</span>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

function renderOpportunities(opportunities) {
  const el = document.getElementById('opportunities');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">${opportunities.title}</h2>
        <p class="section-subtitle">${opportunities.subtitle}</p>
      </div>
      <div class="opportunities-grid">
        ${opportunities.types.map(type => `
          <div class="opportunity-card">
            <h3 class="opportunity-card-title">${type.title}</h3>
            <p class="opportunity-card-description">${type.description}</p>
          </div>
        `).join('')}
      </div>
      <div class="text-center mt-12">
        <a href="${opportunities.cta.href}" class="btn btn-primary btn-lg">${opportunities.cta.label}</a>
      </div>
    </div>
  `;
}

function renderFAQ(aeo) {
  const el = document.getElementById('faq');
  if (!el || !aeo || !aeo.faq) return;
  el.innerHTML = `
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Frequently Asked Questions</h2>
        <p class="section-subtitle">Common questions about my work, expertise, and availability.</p>
      </div>
      <div class="faq-list">
        ${aeo.faq.map((item, i) => `
          <div class="faq-item" data-index="${i}">
            <button class="faq-question">${item.question}</button>
            <div class="faq-answer">
              <div class="faq-answer-inner">${item.answer}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // FAQ accordion
  el.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');
      el.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });
}

function renderContact(config) {
  const el = document.getElementById('contact');
  if (!el) return;
  el.innerHTML = `
    <div class="container">
      <div class="contact-grid">
        <div class="contact-info">
          <h2 class="contact-info-title">Let's Work Together</h2>
          <p class="contact-info-text">
            Have a project, role, or collaboration in mind? I'd love to hear from you.
            Fill out the form or reach out directly — I respond within 24 hours.
          </p>
          <div class="contact-links">
            <a href="mailto:${config.contact.email}" class="contact-link">${getIcon('mail')} ${config.contact.email}</a>
            <a href="tel:${config.contact.phone.replace(/\s/g, '')}" class="contact-link">${getIcon('phone')} ${config.contact.phone}</a>
            <a href="${config.contact.linkedin}" target="_blank" rel="noopener" class="contact-link">${getIcon('linkedin')} LinkedIn Profile</a>
            <a href="${config.contact.cvFile}" class="contact-link" download>${getIcon('file-text')} ${config.contact.cvLabel}</a>
          </div>
        </div>
        <form class="contact-form" id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
          <div class="form-group">
            <label class="form-label" for="name">Name</label>
            <input type="text" id="name" name="name" class="form-input" placeholder="Your name" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="email">Email</label>
            <input type="email" id="email" name="email" class="form-input" placeholder="you@company.com" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="subject">Subject</label>
            <input type="text" id="subject" name="subject" class="form-input" placeholder="What's this about?" />
          </div>
          <div class="form-group">
            <label class="form-label" for="message">Message</label>
            <textarea id="message" name="message" class="form-textarea" placeholder="Tell me about your project, role, or idea..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-lg" style="width:100%">Send Message</button>
          <p class="form-hint" style="margin-top:var(--space-4);text-align:center;">Powered by Formspree. No backend required.</p>
        </form>
      </div>
    </div>
  `;

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
  });
}

function renderFooter(config) {
  const el = document.getElementById('footer');
  if (!el) return;
  el.innerHTML = `
    <div class="container footer-inner">
      <p class="footer-copyright">${config.footer.copyright}</p>
      <p class="footer-note">${config.footer.note}</p>
    </div>
  `;
}

// ─── CASE STUDY PAGE RENDERER ───

async function renderCaseStudyPage(caseStudyId) {
  try {
    const caseStudy = await loadJSON(`../content/case-studies/${caseStudyId}.json`);
    const config = await loadJSON('../content/site/config.json');

    document.title = `${caseStudy.title} — ${config.meta.author}`;

    // Inject case study schema
    const caseStudySchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": caseStudy.title,
      "description": caseStudy.summary,
      "author": {
        "@type": "Person",
        "name": config.person.name,
        "url": config.meta.url
      },
      "publisher": {
        "@type": "Person",
        "name": config.person.name
      },
      "datePublished": "2026-01-01",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${config.meta.url}/case-studies/${caseStudyId}.html`
      }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(caseStudySchema);
    document.head.appendChild(script);

    renderNav(config);

    const hero = document.getElementById('caseStudyHero');
    if (hero) {
      hero.innerHTML = `
        <div class="container">
          <div class="case-study-hero-meta">
            <span class="tag">${caseStudy.client}</span>
            <span class="tag">${caseStudy.industry}</span>
            <span class="tag">${caseStudy.duration}</span>
            <span class="tag tag-accent">${caseStudy.role}</span>
          </div>
          <h1 class="case-study-hero-title">${caseStudy.title}</h1>
          <p class="case-study-hero-summary">${caseStudy.summary}</p>
        </div>
      `;
    }

    const body = document.getElementById('caseStudyBody');
    if (body) {
      body.innerHTML = `
        <div class="container">
          <div class="case-study-section">
            <h2 class="case-study-section-title">The Challenge</h2>
            <div class="case-study-text"><p>${caseStudy.challenge}</p></div>
          </div>
          <div class="case-study-section">
            <h2 class="case-study-section-title">My Approach</h2>
            <div class="case-study-list">
              ${caseStudy.approach.map(step => `<div class="case-study-list-item">${step}</div>`).join('')}
            </div>
          </div>
          <div class="case-study-section">
            <h2 class="case-study-section-title">Results</h2>
            <div class="case-study-results">
              ${caseStudy.results.map(r => `
                <div><div class="case-study-result-metric">${r.metric}</div><div class="case-study-result-label">${r.label}</div></div>
              `).join('')}
            </div>
          </div>
          <div class="case-study-section">
            <h2 class="case-study-section-title">Skills & Tools</h2>
            <div class="case-study-tags">
              ${caseStudy.tags.map(tag => `<span class="tag tag-accent">${tag}</span>`).join('')}
            </div>
          </div>
          ${caseStudy.aeo_question ? `
            <div class="case-study-section">
              <h2 class="case-study-section-title">Key Takeaway</h2>
              <div class="case-study-testimonial">
                <p style="font-weight:600;color:var(--color-text);margin-bottom:var(--space-3);">${caseStudy.aeo_question}</p>
                <p class="case-study-testimonial-quote">${caseStudy.aeo_answer}</p>
              </div>
            </div>
          ` : ''}
          ${caseStudy.testimonial ? `
            <div class="case-study-section">
              <h2 class="case-study-section-title">Client Feedback</h2>
              <div class="case-study-testimonial">
                <p class="case-study-testimonial-quote">"${caseStudy.testimonial.quote}"</p>
                <div class="case-study-testimonial-author">${caseStudy.testimonial.author}</div>
                <div class="case-study-testimonial-title">${caseStudy.testimonial.title}</div>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    renderFooter(config);

  } catch (error) {
    console.error('Failed to render case study:', error);
    document.body.innerHTML = `
      <div style="padding:4rem;text-align:center;">
        <h1>Case Study Not Found</h1>
        <p>The case study you're looking for doesn't exist.</p>
        <a href="/" class="btn btn-primary" style="margin-top:1rem;">Go Home</a>
      </div>
    `;
  }
}

// ─── MAIN INITIALIZATION ───

async function initHomepage() {
  try {
    const [
      config, hero, about, results, experience, expertise,
      testimonials, opportunities, resources, projects
    ] = await Promise.all([
      loadJSON('./content/site/config.json'),
      loadJSON('./content/site/hero.json'),
      loadJSON('./content/site/about.json'),
      loadJSON('./content/site/results.json'),
      loadJSON('./content/experience/timeline.json'),
      loadJSON('./content/site/expertise.json'),
      loadJSON('./content/testimonials/all.json'),
      loadJSON('./content/site/opportunities.json'),
      loadJSON('./content/site/resources.json'),
      loadJSON('./content/projects/all.json')
    ]);

    const caseStudyFiles = ['b2b-elevator-meta-ads', 'organic-instagram-growth', 'viral-cricket-content', 'multi-brand-management'];
    const caseStudies = await Promise.all(
      caseStudyFiles.map(id => loadJSON(`./content/case-studies/${id}.json`))
    );

    // Inject Schema.org structured data
    injectSchema(config);

    // Render all sections
    renderNav(config);
    renderHero(hero);
    renderAbout(about);
    renderResults(results);
    renderCaseStudies(caseStudies);
    renderProjects(projects);
    renderExperience(experience);
    renderExpertise(expertise);
    renderTestimonials(testimonials);
    renderOpportunities(opportunities);
    renderResources(resources);
    renderFAQ(config.aeo);
    renderContact(config);
    renderFooter(config);

    // Update meta tags
    document.title = config.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', config.meta.description);

  } catch (error) {
    console.error('Failed to initialize:', error);
    document.body.innerHTML = `
      <div style="padding:4rem;text-align:center;">
        <h1>Something went wrong</h1>
        <p>Unable to load content. Please check that all JSON files exist.</p>
        <pre style="margin-top:1rem;text-align:left;max-width:600px;margin-inline:auto;background:#f5f5f5;padding:1rem;border-radius:8px;font-size:0.85rem;">${error.message}</pre>
      </div>
    `;
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initHomepage);
} else {
  initHomepage();
}
