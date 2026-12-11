/**
 * Main Renderer & Interactivity Engine
 * Reads all content from window.PROFILE_DATA (`data/profile.js`)
 */
(function initAcademicPage() {
  const DATA = window.PROFILE_DATA;
  if (!DATA) {
    console.error("PROFILE_DATA not found. Please check data/profile.js.");
    return;
  }

  /* --------------------------------------------------------------------------
     SVG Icon Library
     -------------------------------------------------------------------------- */
  const ICONS = {
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733-16z"/><path d="M4 20l6.768-6.768m2.46-2.46L20 4"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9v7"/><circle cx="9" cy="6.8" r="0.6" fill="currentColor"/><path d="M12.5 9h2.2a3.3 3.3 0 0 1 0 6.6h-2.2V9z"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    semantic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    huggingface: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.2 2 3.5 2 3.5-2 3.5-2"/><circle cx="9" cy="10" r="0.9" fill="currentColor"/><circle cx="15" cy="10" r="0.9" fill="currentColor"/></svg>`,
    link: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  };

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  // Reference to publication filter hook (set by renderPublications)
  let filterPublicationsByTopic = null;

  /* --------------------------------------------------------------------------
     1. Profile, Bio & Research Interests (Above the Fold)
     -------------------------------------------------------------------------- */
  function renderHeroAndAbout() {
    document.title = DATA.meta.siteTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", DATA.meta.description);
    document.getElementById("brandMonogramText").textContent = DATA.meta.monogram;

    const p = DATA.profile;

    document.getElementById("heroName").textContent = p.name;
    const nativeEl = document.getElementById("heroNativeName");
    if (p.nativeName) {
      nativeEl.textContent = p.nativeName;
    } else {
      nativeEl.hidden = true;
    }

    // Role & Affiliation
    const affLabel = `<strong>${escapeHtml(p.affiliation)}</strong>`;
    const affHtml = p.affiliationUrl
      ? `<a href="${escapeHtml(p.affiliationUrl)}" target="_blank" rel="noopener">${affLabel}</a>`
      : affLabel;
    const secondaryHtml = p.secondaryRole ? ` · <span>${escapeHtml(p.secondaryRole)}</span>` : "";
    document.getElementById("heroRoleLine").innerHTML = `<strong>${escapeHtml(p.role)}</strong> · ${affHtml}${secondaryHtml}`;

    // Click-to-copy Emails
    const emailsWrap = document.getElementById("heroEmails");
    const emails = p.emails || [];
    emailsWrap.innerHTML = emails
      .map((em, idx) => {
        const sep = idx > 0 ? `<span class="email-sep" aria-hidden="true">|</span>` : "";
        return `${sep}<button type="button" class="email-chip" data-copy-email="${escapeHtml(em.raw)}" title="Click to copy ${escapeHtml(em.raw)}">${ICONS.email}<span>${escapeHtml(em.display)}</span></button>`;
      })
      .join("");

    emailsWrap.querySelectorAll("[data-copy-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const email = btn.getAttribute("data-copy-email");
        copyToClipboard(email, `✓ Copied email: ${email}`);
      });
    });

    // Academic & Social Links
    const linksWrap = document.getElementById("heroLinks");
    linksWrap.innerHTML = (p.links || [])
      .map((item) => {
        const iconSvg = ICONS[item.icon] || ICONS.link;
        const primaryCls = item.primary ? " primary" : "";
        const rawUrl = (item.url || "").trim();
        const isMailto = rawUrl.startsWith("mailto:") || (item.icon === "email" && rawUrl.includes("@") && !rawUrl.startsWith("http"));
        const href = isMailto && !rawUrl.startsWith("mailto:") ? `mailto:${rawUrl}` : rawUrl;
        const targetAttrs = isMailto ? "" : ` target="_blank" rel="noopener"`;
        return `
          <a class="social-pill${primaryCls}" href="${escapeHtml(href)}"${targetAttrs}>
            ${iconSvg}
            <span>${escapeHtml(item.label)}</span>
          </a>
        `;
      })
      .join("");

    // Bio Paragraphs
    const bioEl = document.getElementById("heroBio");
    bioEl.innerHTML = (p.bioParagraphs || []).map((para) => `<p>${para}</p>`).join("");

    // Optional Job Market / Collaboration Callout
    if (p.callout && p.callout.text) {
      const banner = document.getElementById("heroCallout");
      banner.hidden = false;
      document.getElementById("calloutBadge").textContent = p.callout.badge || "NOTICE";
      document.getElementById("calloutText").innerHTML = p.callout.text;
    }

    // Portrait & Quote
    const avatarEl = document.getElementById("heroAvatar");
    avatarEl.src = p.avatar;
    avatarEl.alt = p.avatarAlt || p.name;
    document.getElementById("portraitLocation").textContent = p.location || "";
    const affShortEl = document.getElementById("portraitAffiliation");
    if (p.affiliationShort) {
      affShortEl.textContent = p.affiliationShort;
    } else {
      affShortEl.previousElementSibling.style.display = "none";
      affShortEl.style.display = "none";
    }

    // Research Interests Grid (interactive jump-to-filter!)
    const interests = DATA.researchInterests || [];
    const interestsBlock = document.getElementById("interestsBlock");
    if (!interests.length) {
      interestsBlock.hidden = true;
      return;
    }

    const grid = document.getElementById("researchInterests");
    grid.innerHTML = interests
      .map(
        (item) => `
        <button type="button" class="interest-card" data-filter-topic="${escapeHtml(item.filterTopic || "ALL")}">
          <div class="interest-top">
            <span>AREA // ${escapeHtml(item.index)}</span>
            <span aria-hidden="true">→</span>
          </div>
          <h3 class="interest-title">${escapeHtml(item.title)}</h3>
          <ul class="interest-points">
            ${(item.points || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
          </ul>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".interest-card").forEach((card) => {
      card.addEventListener("click", () => {
        const topic = card.getAttribute("data-filter-topic");
        if (filterPublicationsByTopic) {
          filterPublicationsByTopic(topic);
        }
        const pubSection = document.getElementById("publications");
        if (pubSection) {
          pubSection.scrollIntoView({ behavior: "smooth" });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     2. News
     -------------------------------------------------------------------------- */
  function renderNews() {
    const NEWS_PREVIEW_COUNT = 5;
    const listEl = document.getElementById("newsList");
    const footerEl = document.getElementById("newsFooter");
    const toggleBtn = document.getElementById("newsToggleBtn");

    let expanded = false;
    const items = DATA.news || [];

    listEl.innerHTML = items
      .map((item, idx) => {
        const catSlug = (item.category || "paper").toLowerCase();
        const hiddenCls = idx >= NEWS_PREVIEW_COUNT ? " news-hidden" : "";
        return `
          <li class="news-item${hiddenCls}">
            <span class="news-date">
              ${item.highlight ? '<span class="news-hot-dot" aria-hidden="true"></span>' : ""}
              ${escapeHtml(item.date)}
            </span>
            <span class="news-badge" data-cat="${escapeHtml(catSlug)}">${escapeHtml(item.category)}</span>
            <span class="news-text">${item.content}</span>
          </li>
        `;
      })
      .join("");

    if (items.length > NEWS_PREVIEW_COUNT) {
      footerEl.hidden = false;
      toggleBtn.textContent = `Earlier news (+${items.length - NEWS_PREVIEW_COUNT})`;
      toggleBtn.addEventListener("click", () => {
        expanded = !expanded;
        listEl.querySelectorAll(".news-item").forEach((li, idx) => {
          if (idx >= NEWS_PREVIEW_COUNT) {
            li.classList.toggle("news-hidden", !expanded);
          }
        });
        toggleBtn.textContent = expanded
          ? "Show fewer updates"
          : `Earlier news (+${items.length - NEWS_PREVIEW_COUNT})`;
      });
    }
  }

  /* --------------------------------------------------------------------------
     3. Foundation Models (Optional)
     -------------------------------------------------------------------------- */
  function renderFoundationModels() {
    const models = DATA.foundationModels || [];
    const section = document.getElementById("models");
    const navModels = document.getElementById("navModels");
    const mobileNavModels = document.getElementById("mobileNavModels");

    if (!models.length) {
      section.hidden = true;
      if (navModels) navModels.style.display = "none";
      if (mobileNavModels) mobileNavModels.style.display = "none";
      // Renumber subsequent section indices cleanly
      document.getElementById("pubSectionIndex").textContent = "03 // PUBLICATIONS";
      document.getElementById("expSectionIndex").textContent = "04 // EXPERIENCE";
      document.getElementById("svcSectionIndex").textContent = "05 // SERVICE";
      document.getElementById("awdSectionIndex").textContent = "06 // HONORS";
      return;
    }

    section.hidden = false;
    document.getElementById("modelsGrid").innerHTML = models
      .map(
        (m) => `
        <article class="model-card">
          <div class="model-meta-top">
            <span class="model-org">${escapeHtml(m.org)} · ${escapeHtml(m.year)}</span>
            ${m.highlight ? `<span class="model-highlight">${escapeHtml(m.highlight)}</span>` : ""}
          </div>
          <div class="model-title-row">
            <h3 class="model-name">${escapeHtml(m.name)}</h3>
            ${m.role ? `<span class="model-role">${escapeHtml(m.role)}</span>` : ""}
          </div>
          <p class="model-summary">${escapeHtml(m.summary)}</p>
          ${
            m.contributions
              ? `<p class="model-contrib"><strong>Focus:</strong>${escapeHtml(m.contributions)}</p>`
              : ""
          }
          <div class="pub-actions">
            ${(m.links || [])
              .map(
                (l) =>
                  `<a class="pub-btn" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`
              )
              .join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     4. Publications (Selected / First-Author / All + Topic + Search + BibTeX)
     -------------------------------------------------------------------------- */
  function renderPublications() {
    const pubs = DATA.publications || [];
    const selfName = DATA.selfAuthorMatch || "";

    let currentTopic = "ALL";
    let searchQuery = "";

    const footnoteEl = document.getElementById("pubFootnote");
    const scholarLink = DATA.scholarUrl
      ? `<a href="${escapeHtml(DATA.scholarUrl)}" target="_blank" rel="noopener">All Publications ↗</a>`
      : "";
    footnoteEl.innerHTML = `<span class="pub-equal-note">* Equal contribution.</span>${scholarLink ? `<span class="pub-footnote-scholar">${scholarLink}</span>` : ""}`;

    const topicOrder = ["Multimodal", "Omni", "Agents", "Evaluation", "Medical AI"];
    const topics = ["ALL", ...topicOrder];

    const topicBar = document.getElementById("pubTopics");
    topicBar.innerHTML = topics
      .map(
        (topic) => `
        <button type="button" class="topic-chip${topic === "ALL" ? " active" : ""}" data-topic="${escapeHtml(topic)}">
          ${topic === "ALL" ? "All Topics" : escapeHtml(topic)}
        </button>
      `
      )
      .join("");

    function formatAuthors(authors) {
      return authors
        .map((a) => {
          const safe = escapeHtml(a);
          if (selfName && a.includes(selfName)) {
            return `<span class="author-self">${safe}</span>`;
          }
          return safe;
        })
        .join(", ");
    }

    function renderLinkButtons(links, pubId) {
      const mapping = [
        ["paper", "Paper"],
        ["arxiv", "arXiv"],
        ["project", "Project"],
        ["github", "GitHub"],
        ["huggingface", "HuggingFace"],
        ["code", "Code"],
        ["video", "Video"],
        ["demo", "Demo"],
        ["model", "Model"],
      ];
      const linkValue = (key) => {
        if (!links) return "";
        if (links[key]) return links[key];
        const matched = Object.keys(links).find((name) => name.toLowerCase() === key);
        return matched ? links[matched] : "";
      };
      const buttons = [];
      mapping.forEach(([key, label]) => {
        const href = linkValue(key);
        if (href) {
          buttons.push(
            `<a class="pub-btn" href="${escapeHtml(href)}" target="_blank" rel="noopener">${label} ↗</a>`
          );
        }
      });
      buttons.push(
        `<button type="button" class="pub-btn bibtex-toggle" data-bib-btn="${escapeHtml(pubId)}" aria-expanded="false">BibTeX</button>`
      );
      return buttons.join("");
    }

    function syncFilterControls() {
      topicBar.querySelectorAll(".topic-chip").forEach((c) => {
        c.classList.toggle("active", c.getAttribute("data-topic") === currentTopic);
      });
    }

    function updatePubList() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = pubs.filter((p) => {
        if (currentTopic !== "ALL" && !(p.topics || []).includes(currentTopic)) return false;
        if (q) {
          const hay = [
            p.title,
            p.venue,
            p.badge,
            String(p.year),
            ...(p.authors || []),
            ...(p.topics || []),
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const listEl = document.getElementById("pubList");
      const emptyEl = document.getElementById("pubEmpty");

      if (filtered.length === 0) {
        listEl.innerHTML = "";
        emptyEl.hidden = false;
        return;
      }

      emptyEl.hidden = true;
      listEl.innerHTML = filtered
        .map((pub) => {
          const badgeHtml = pub.badge
            ? `<span class="pub-distinction">${escapeHtml(pub.badge)}</span>`
            : "";
          return `
            <article class="pub-card">
              <div class="pub-teaser-wrap">
                <img src="${escapeHtml(pub.teaser)}" alt="${escapeHtml(pub.title)} teaser" loading="lazy" />
              </div>
              <div class="pub-body">
                <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
                <p class="pub-authors">${formatAuthors(pub.authors || [])}</p>
                <div class="pub-venue-line">
                  <span class="pub-venue-name">${escapeHtml(pub.venue)}, ${escapeHtml(pub.year)}</span>
                  ${badgeHtml}
                </div>
                ${pub.summary ? `<p class="pub-tldr">${escapeHtml(pub.summary)}</p>` : ""}
                <div class="pub-actions">
                  ${renderLinkButtons(pub.links, pub.id)}
                </div>
                <div class="bibtex-drawer" id="bib-${escapeHtml(pub.id)}" hidden>
                  <button type="button" class="bibtex-copy-btn" data-copy-bib="${escapeHtml(pub.id)}">Copy</button>
                  <pre class="bibtex-code">${escapeHtml(pub.bibtex || "")}</pre>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      listEl.querySelectorAll("[data-bib-btn]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-bib-btn");
          const drawer = document.getElementById(`bib-${id}`);
          if (!drawer) return;
          const isOpening = drawer.hidden;
          drawer.hidden = !isOpening;
          btn.classList.toggle("open", isOpening);
          btn.setAttribute("aria-expanded", String(isOpening));
        });
      });

      listEl.querySelectorAll("[data-copy-bib]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-copy-bib");
          const pub = pubs.find((item) => item.id === id);
          if (pub && pub.bibtex) {
            copyToClipboard(pub.bibtex, "✓ BibTeX copied to clipboard");
          }
        });
      });
    }

    // Expose hook for Research Interest cards
    filterPublicationsByTopic = (topic) => {
      currentTopic = topicOrder.includes(topic) ? topic : "ALL";
      syncFilterControls();
      updatePubList();
      if (currentTopic !== "ALL") {
        showToast(`Filtered publications: ${currentTopic}`);
      }
    };

    topicBar.querySelectorAll(".topic-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentTopic = chip.getAttribute("data-topic");
        syncFilterControls();
        updatePubList();
      });
    });

    const searchInput = document.getElementById("pubSearch");
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      updatePubList();
    });

    document.getElementById("pubResetBtn").addEventListener("click", () => {
      currentTopic = "ALL";
      searchQuery = "";
      searchInput.value = "";
      syncFilterControls();
      updatePubList();
    });

    updatePubList();
  }

  /* --------------------------------------------------------------------------
     5. Experience & Education
     -------------------------------------------------------------------------- */
  function renderOrgChip(item) {
    const name = item.organization || item.institution || "";
    const url = item.url || "";
    const tag = (item.orgTag || name || "ORG").slice(0, 4);
    const mark = item.logo
      ? `<img class="org-logo" src="${escapeHtml(item.logo)}" alt="" />`
      : `<span class="org-mark" aria-hidden="true">${escapeHtml(tag)}</span>`;
    const label = `<span class="org-name">${escapeHtml(name)}</span>`;
    if (!url) return `${mark}${label}`;
    return `<a class="org-chip" href="${escapeHtml(url)}" target="_blank" rel="noopener">${mark}${label}</a>`;
  }

  function renderNote(item) {
    if (!item.note) return "";
    let html = escapeHtml(item.note);
    (item.noteLinks || []).forEach((link) => {
      const text = escapeHtml(link.text || "");
      if (!text || !html.includes(text)) return;
      const anchor = `<a class="cv-inline-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener">${text}</a>`;
      html = html.replace(text, anchor);
    });
    return `<span class="cv-note">${html}</span>`;
  }

  function renderCvItem(item) {
    const role = item.role || item.degree || "";
    const group = item.group
      ? item.groupUrl
        ? `<a class="cv-inline-link" href="${escapeHtml(item.groupUrl)}" target="_blank" rel="noopener">${escapeHtml(item.group)}</a> — `
        : `${escapeHtml(item.group)} — `
      : "";
    const remote = item.remote ? `<span class="org-remote">(Remote)</span>` : "";
    const current = item.current
      ? `<span class="now-tag">Current</span>`
      : "";
    const note = renderNote(item);
    return `
      <li class="cv-item${item.current ? " is-current" : ""}">
        <em class="cv-period">${escapeHtml(item.period || "")}</em>,
        ${escapeHtml(role)}${group || item.organization || item.institution ? "," : ""}
        ${group}${renderOrgChip(item)}${remote}
        ${current}
        ${note}
      </li>
    `;
  }

  function renderExperience() {
    document.getElementById("educationList").innerHTML = (DATA.education || [])
      .map(renderCvItem)
      .join("");
    document.getElementById("experienceList").innerHTML = (DATA.experience || [])
      .map(renderCvItem)
      .join("");
  }

  /* --------------------------------------------------------------------------
     6. Academic Service
     -------------------------------------------------------------------------- */
  function renderService() {
    const s = DATA.service;
    const grid = document.getElementById("serviceGrid");
    if (!s || !grid) return;

    const names = (list) =>
      (list || [])
        .map((name) => `<span class="venue-name">${escapeHtml(name)}</span>`)
        .join("");

    grid.innerHTML = `
      <div class="service-panel">
        <div class="service-line">
          <span class="service-kind">Conference Reviewer</span>
          <div class="venue-names">${names(s.conferences)}</div>
        </div>
        <div class="service-line">
          <span class="service-kind">Journal Reviewer</span>
          <div class="venue-names">${names(s.journals)}</div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     7. Awards
     -------------------------------------------------------------------------- */
  function renderAwards() {
    const listEl = document.getElementById("awardsList");
    listEl.innerHTML = (DATA.awards || [])
      .map(
        (aw) => `
        <div class="award-row">
          <span class="award-year">${escapeHtml(aw.year)}</span>
          <div class="award-main">
            <span class="award-title">
              ${escapeHtml(aw.title)}
              ${aw.highlight ? '<span class="award-star">HONOR</span>' : ""}
            </span>
            <span class="award-issuer">${escapeHtml(aw.issuer)}</span>
          </div>
          <span class="award-note">${escapeHtml(aw.note || "")}</span>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     8. Footer
     -------------------------------------------------------------------------- */
  function renderFooter() {
    const footerQuote = DATA.footer.quote || "";
    document.getElementById("footerQuote").textContent = footerQuote ? `“${footerQuote}”` : "";
    const footerAuthor = document.getElementById("footerQuoteAuthor");
    if (DATA.footer.quoteAuthor) {
      footerAuthor.hidden = false;
      footerAuthor.textContent = `— ${DATA.footer.quoteAuthor}`;
    } else {
      footerAuthor.hidden = true;
      footerAuthor.textContent = "";
    }
    document.getElementById("footerCoords").textContent = `LOC // ${DATA.meta.coordinates}`;
    document.getElementById("footerUpdated").textContent = `UPDATED // ${DATA.meta.lastUpdated}`;
  }

  /* --------------------------------------------------------------------------
     9. Theme Toggle, Mobile Menu, Scroll Progress & ScrollSpy
     -------------------------------------------------------------------------- */
  function initInteractions() {
    const savedTheme = localStorage.getItem("academic-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      document.documentElement.setAttribute("data-theme", savedTheme);
    }

    document.getElementById("themeToggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("academic-theme", next);
      showToast(`Switched to ${next === "dark" ? "Cyber-Atelier (Dark)" : "Editorial Gallery (Light)"} mode`);
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const mobileNav = document.getElementById("mobileNav");
    mobileBtn.addEventListener("click", () => {
      const nextOpen = mobileNav.hidden;
      mobileNav.hidden = !nextOpen;
      mobileBtn.setAttribute("aria-expanded", String(nextOpen));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    const progressEl = document.getElementById("scrollProgress");
    function updateScrollProgress() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressEl.style.width = `${pct}%`;
    }
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    updateScrollProgress();

    const sections = document.querySelectorAll("section[id]");
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    document.querySelectorAll(".content-section").forEach((sec) => revealObs.observe(sec));

    const navLinks = document.querySelectorAll(".site-nav .nav-link");
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("data-section") === id);
            });
          }
        });
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((sec) => spyObs.observe(sec));
  }

  // Boot all modules
  renderPublications();
  renderHeroAndAbout();
  renderNews();
  renderFoundationModels();
  renderExperience();
  renderService();
  renderAwards();
  renderFooter();
  initInteractions();
})();
