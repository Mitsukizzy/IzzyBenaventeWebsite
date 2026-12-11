(function () {
  'use strict';

  const projects = window.PORTFOLIO_PROJECTS || [];
  const projectMap = new Map(projects.map((p) => [p.id, p]));

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     Render Works Grids & Footer 3x3 Latest Works
     ======================================================================== */
  function renderShippedGrid() {
    const grid = document.getElementById('shipped-grid');
    if (!grid) return;

    const shipped = projects.filter((p) => p.section === 'shipped');
    grid.innerHTML = shipped
      .map(
        (p) => `
      <article class="work-card" data-open-project="${p.id}">
        <div class="work-thumb is-shipped">
          <img
            src="${escapeHtml(p.coverImage)}"
            alt="${escapeHtml(p.title)}"
            ${p.coverPosition ? `style="object-position: ${escapeHtml(p.coverPosition)};"` : ''}
            ${p.fallbackImage ? `onerror="this.onerror=null;this.src='${escapeHtml(p.fallbackImage)}';"` : ''}
          />
          <span class="work-badge">${escapeHtml(p.badgeLabel || p.company)}</span>
          <div class="work-overlay" aria-hidden="true">
            <span class="btn-square btn-white-outline">View Project</span>
          </div>
        </div>
        <div class="work-meta">
          <h3 class="work-title">${escapeHtml(p.title)}</h3>
          <div class="work-role">${escapeHtml(p.role)}</div>
          <div class="work-tags">${escapeHtml(p.tagsLabel)}</div>
          ${p.shortBlurb ? `<p class="work-blurb">${escapeHtml(p.shortBlurb)}</p>` : ''}
        </div>
        <button
          type="button"
          class="work-card-cta"
          data-open-project="${p.id}"
          aria-label="View ${escapeHtml(p.title)} project details"
        >
          <span>View Project</span>
          <span class="work-card-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </article>
    `
      )
      .join('');
  }

  function renderEarlierGrid() {
    const grid = document.getElementById('earlier-grid');
    if (!grid) return;

    const earlier = projects.filter((p) => p.section === 'earlier');
    grid.innerHTML = earlier
      .map(
        (p) => `
      <article class="work-card" data-open-project="${p.id}" data-filters="${escapeHtml((p.filters || []).join(' '))}">
        <div class="work-thumb is-square">
          <img src="${escapeHtml(p.coverImage)}" alt="${escapeHtml(p.title)}" loading="lazy" />
          <span class="work-badge">${escapeHtml(p.badgeLabel || p.company)}</span>
          <div class="work-overlay" aria-hidden="true">
            <span class="btn-square btn-white-outline">View Project</span>
          </div>
        </div>
        <div class="work-meta">
          <h3 class="work-title">${escapeHtml(p.title)}</h3>
          <div class="work-role">${escapeHtml(p.role)}</div>
          <div class="work-tags is-earlier">${escapeHtml(p.tagsLabel)}</div>
        </div>
        <button
          type="button"
          class="work-card-cta"
          data-open-project="${p.id}"
          aria-label="View ${escapeHtml(p.title)} project details"
        >
          <span>View Project</span>
          <span class="work-card-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </article>
    `
      )
      .join('');
  }

  function renderFooterWorks() {
    const grid = document.getElementById('footer-works-grid');
    if (!grid) return;

    const latestIds = [
      'arkheron',
      'apex-legends',
      'sunset-overdrive',
      'cod-infinite-warfare',
      'elementerra',
      'skyshot',
      'psychic',
      'echo-chef',
      'slickdeals'
    ];

    grid.innerHTML = latestIds
      .map((id) => projectMap.get(id))
      .filter(Boolean)
      .map(
        (p) => `
      <button
        type="button"
        class="footer-work-thumb"
        data-open-project="${p.id}"
        title="${escapeHtml(p.title)}"
        aria-label="Open ${escapeHtml(p.title)} project"
      >
        <img
          src="${escapeHtml(p.thumbImage || p.coverImage)}"
          alt="${escapeHtml(p.title)}"
          loading="lazy"
          ${p.fallbackImage ? `onerror="this.onerror=null;this.src='${escapeHtml(p.fallbackImage)}';"` : ''}
        />
      </button>
    `
      )
      .join('');
  }

  /* ========================================================================
     Filter Bar on Works Page
     ======================================================================== */
  function bindFilters() {
    const buttons = document.querySelectorAll('.filter-btn');
    const grid = document.getElementById('earlier-grid');
    if (!buttons.length || !grid) return;

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));

        grid.querySelectorAll('.work-card').forEach((card) => {
          const tags = (card.getAttribute('data-filters') || '').split(/\s+/);
          const show = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ========================================================================
     Project Detail Modal
     ======================================================================== */
  const modalBackdrop = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalScroll = document.getElementById('modal-scroll');
  const modalCounter = document.getElementById('modal-counter');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalPrevBtn = document.getElementById('modal-prev');
  const modalNextBtn = document.getElementById('modal-next');

  let currentIdx = -1;
  let lastFocus = null;

  function renderMediaStage(item, title) {
    if (item.type === 'video') {
      return `<video src="${escapeHtml(item.src)}" controls playsinline preload="metadata"></video>`;
    }
    if (item.type === 'youtube') {
      const poster =
        item.poster || `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/maxresdefault.jpg`;
      const fallback = `https://i.ytimg.com/vi/${encodeURIComponent(item.id)}/hqdefault.jpg`;
      return `
        <button
          type="button"
          class="video-facade"
          data-play-youtube="${escapeHtml(item.id)}"
          data-video-title="${escapeHtml(title)} - ${escapeHtml(item.label || 'Video')}"
          aria-label="Play ${escapeHtml(title)} ${escapeHtml(item.label || 'video')}"
        >
          <img src="${poster}" alt="${escapeHtml(title)} - ${escapeHtml(item.label || 'Video')}" onload="if(this.naturalWidth<=120&&this.src!=='${fallback}'){this.onload=null;this.src='${fallback}';}" onerror="this.onerror=null;this.src='${fallback}';" />
          <span class="video-facade-overlay">
            <span class="video-play-circle" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
            </span>
            <span class="video-play-label">Play ${escapeHtml(item.label || 'Video')}</span>
          </span>
        </button>
      `;
    }
    return `<img src="${escapeHtml(item.src)}" alt="${escapeHtml(title)} - ${escapeHtml(item.label || 'Screenshot')}" />`;
  }

  function openModal(projectId, updateHash = true) {
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1 || !modalBackdrop || !modalBody) return;

    const p = projects[idx];
    currentIdx = idx;
    if (!modalBackdrop.classList.contains('is-open')) {
      lastFocus = document.activeElement;
    }

    modalCounter.textContent = `${idx + 1} of ${projects.length} · ${p.company}`;

    const hasMedia = Array.isArray(p.media) && p.media.length > 0;
    const mediaHtml = hasMedia
      ? `
        <div class="modal-stage" id="modal-stage">
          ${renderMediaStage(p.media[0], p.title)}
        </div>
        ${
          p.media.length > 1
            ? `<div class="modal-thumbs" role="group" aria-label="Project gallery">
                ${p.media
                  .map(
                    (m, i) => `
                  <button type="button" class="modal-thumb-btn ${i === 0 ? 'is-active' : ''}" data-media-idx="${i}">
                    <img src="${escapeHtml(m.thumb || m.src)}" alt="${escapeHtml(m.label || `Media ${i + 1}`)}" />
                    <span>${escapeHtml(m.label || `Item ${i + 1}`)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>`
            : '<div style="margin-bottom: 24px;"></div>'
        }
      `
      : '';

    const noteHtml = p.placeholderNote
      ? `<div class="modal-note">${escapeHtml(p.placeholderNote)}</div>`
      : '';

    const descParagraphs = Array.isArray(p.description) ? p.description : [p.description];
    const descriptionHtml = descParagraphs
      .filter(Boolean)
      .map((text) => `<p>${escapeHtml(text)}</p>`)
      .join('');

    let contributionBlocksHtml = '';
    if (Array.isArray(p.contributionSections)) {
      contributionBlocksHtml = p.contributionSections
        .map((sec) => {
          const parts = [];
          if (Array.isArray(sec.paragraphs) && sec.paragraphs.length) {
            parts.push(sec.paragraphs.map((t) => `<p>${escapeHtml(t)}</p>`).join(''));
          }
          if (Array.isArray(sec.bullets) && sec.bullets.length) {
            parts.push(
              `<ul class="modal-list">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
            );
          }
          if (sec.note) {
            parts.push(`<p class="modal-block-note">${escapeHtml(sec.note)}</p>`);
          }
          return `
            <div class="modal-block">
              <h3>Contribution:${sec.role ? ` <span>${escapeHtml(sec.role)}</span>` : ''}</h3>
              ${parts.join('')}
            </div>
          `;
        })
        .join('');
    } else if (Array.isArray(p.contributions) && p.contributions.length) {
      const inner =
        p.contributions.length > 1
          ? `<ul class="modal-list">${p.contributions.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>`
          : `<p>${escapeHtml(p.contributions[0])}</p>`;
      contributionBlocksHtml = `
        <div class="modal-block">
          <h3>Contribution: <span>${escapeHtml(p.role)}</span></h3>
          ${inner}
        </div>
      `;
    }

    const awardsHtml =
      p.awards && p.awards.length
        ? `
          <div class="modal-block">
            <h3>${escapeHtml(p.awardsTitle || 'Awards')}</h3>
            <ul class="modal-list">${p.awards.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
          </div>
        `
        : '';

    const detailRows =
      Array.isArray(p.details) && p.details.length
        ? p.details
        : [
            { label: 'Company', value: p.company },
            { label: 'When', value: p.when },
            { label: 'Made With', value: p.tech },
            { label: 'Platforms', value: p.platforms }
          ].filter((d) => d.value);

    const detailsListHtml = detailRows
      .map((d) => `<li><strong>${escapeHtml(d.label)}</strong><span>${escapeHtml(d.value)}</span></li>`)
      .join('');

    const linksHtml =
      p.links && p.links.length
        ? `<div class="modal-ext-links">
            ${p.links
              .map(
                (l) =>
                  `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="btn-square btn-dark-outline">${escapeHtml(l.label)}</a>`
              )
              .join('')}
          </div>`
        : '';

    const relatedItems = (p.related || []).map((id) => projectMap.get(id)).filter(Boolean);
    const relatedHtml = relatedItems.length
      ? `
        <div class="modal-related">
          <h3>Related Projects</h3>
          <div class="modal-related-grid">
            ${relatedItems
              .map(
                (r) => `
              <button type="button" class="related-card" data-open-project="${r.id}">
                <img src="${escapeHtml(r.thumbImage || r.coverImage)}" alt="${escapeHtml(r.title)}" />
                <span>${escapeHtml(r.title)}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `
      : '';

    modalBody.innerHTML = `
      <div class="modal-title-wrap">
        <h2 id="modal-title">${escapeHtml(p.title)}</h2>
        ${p.subtitle ? `<p>${escapeHtml(p.subtitle)}</p>` : ''}
      </div>
      ${mediaHtml}
      ${noteHtml}
      <div class="modal-columns">
        <div>
          <div class="modal-block">
            <h3>Project Description</h3>
            ${descriptionHtml}
          </div>
          ${contributionBlocksHtml}
          ${awardsHtml}
        </div>
        <aside>
          <div class="modal-block">
            <h3>Project Details</h3>
            <ul class="modal-details-list">
              ${detailsListHtml}
            </ul>
            ${linksHtml}
          </div>
        </aside>
      </div>
      ${relatedHtml}
    `;

    modalBody.querySelectorAll('.modal-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mIdx = Number(btn.getAttribute('data-media-idx'));
        const stage = modalBody.querySelector('#modal-stage');
        if (stage && p.media[mIdx]) {
          stage.innerHTML = renderMediaStage(p.media[mIdx], p.title);
          modalBody.querySelectorAll('.modal-thumb-btn').forEach((b, i) => {
            b.classList.toggle('is-active', i === mIdx);
          });
        }
      });
    });

    if (modalScroll) modalScroll.scrollTop = 0;
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();

    if (updateHash && window.location.hash !== `#project=${p.id}`) {
      history.replaceState(null, '', `#project=${p.id}`);
    }
  }

  function closeModal() {
    if (!modalBackdrop.classList.contains('is-open')) return;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalBody.innerHTML = '';

    if (window.location.hash.startsWith('#project=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  function stepModal(delta) {
    if (currentIdx < 0 || !projects.length) return;
    const next = (currentIdx + delta + projects.length) % projects.length;
    openModal(projects[next].id, true);
  }

  /* ========================================================================
     Lightweight Photo Lightbox (for Outside of Work gallery)
     ======================================================================== */
  let activeLightbox = null;

  function closeLightbox() {
    if (!activeLightbox) return;
    activeLightbox.remove();
    activeLightbox = null;
    if (!modalBackdrop || !modalBackdrop.classList.contains('is-open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function openLightbox(src, caption) {
    closeLightbox();
    const el = document.createElement('div');
    el.className = 'lightbox-backdrop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', caption || 'Enlarged image');
    el.innerHTML = `
      <button type="button" class="modal-ctrl-btn lightbox-close" aria-label="Close image">&times;</button>
      <img src="${escapeHtml(src)}" alt="${escapeHtml(caption || '')}" />
      ${caption ? `<div class="lightbox-caption">${escapeHtml(caption)}</div>` : ''}
    `;
    el.addEventListener('click', (e) => {
      if (e.target === el || e.target.closest('.lightbox-close')) {
        closeLightbox();
      }
    });
    document.body.appendChild(el);
    document.body.classList.add('modal-open');
    activeLightbox = el;
  }

  /* ========================================================================
     Global Events & Mobile Nav
     ======================================================================== */
  function bindEvents() {
    document.addEventListener('click', (e) => {
      const zoomBtn = e.target.closest('[data-zoom-image]');
      if (zoomBtn) {
        openLightbox(
          zoomBtn.getAttribute('data-zoom-image'),
          zoomBtn.getAttribute('data-zoom-caption') || ''
        );
        return;
      }

      const videoBtn = e.target.closest('[data-play-youtube]');
      if (videoBtn) {
        const id = videoBtn.getAttribute('data-play-youtube');
        const title = videoBtn.getAttribute('data-video-title') || 'Video';
        const stage = modalBody.querySelector('#modal-stage');
        if (stage && id) {
          stage.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?rel=0&autoplay=1" title="${escapeHtml(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        }
        return;
      }

      const trigger = e.target.closest('[data-open-project]');
      if (trigger) {
        // Allow normal middle-click / Ctrl-click on <a> links to open in new tab
        if (trigger.tagName === 'A' && (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1)) {
          return;
        }
        e.preventDefault();
        openModal(trigger.getAttribute('data-open-project'), true);
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement) {
        const trigger = document.activeElement.closest('[data-open-project]');
        if (trigger && trigger.tagName !== 'BUTTON' && trigger.tagName !== 'A') {
          e.preventDefault();
          openModal(trigger.getAttribute('data-open-project'), true);
          return;
        }
      }

      if (activeLightbox && e.key === 'Escape') {
        closeLightbox();
        return;
      }

      if (modalBackdrop && modalBackdrop.classList.contains('is-open')) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') stepModal(-1);
        if (e.key === 'ArrowRight') stepModal(1);
      }
    });

    modalCloseBtn?.addEventListener('click', closeModal);
    modalPrevBtn?.addEventListener('click', () => stepModal(-1));
    modalNextBtn?.addEventListener('click', () => stepModal(1));

    // Mobile Nav Drawer
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const closeMobileNav = () => {
      navToggle?.setAttribute('aria-expanded', 'false');
      mobileNav?.classList.remove('is-open');
    };

    navToggle?.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMobileNav));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 820) closeMobileNav();
    });

    // Hackathon Expand Toggle on Works page
    const hackToggle = document.getElementById('hack-more-toggle');
    const hackList = document.getElementById('hack-all-list');
    hackToggle?.addEventListener('click', () => {
      const expanded = hackToggle.getAttribute('aria-expanded') === 'true';
      hackToggle.setAttribute('aria-expanded', String(!expanded));
      hackList.hidden = expanded;
      hackToggle.textContent = expanded
        ? 'Show 6 More Hackathon Builds'
        : 'Hide Additional Hackathon Builds';
    });

    // Deep-link on page load (#project=arkheron)
    if (window.location.hash.startsWith('#project=')) {
      const targetId = window.location.hash.replace('#project=', '').trim();
      if (projectMap.has(targetId)) {
        openModal(targetId, false);
      }
    }
  }

  renderShippedGrid();
  renderEarlierGrid();
  renderFooterWorks();
  bindFilters();
  bindEvents();
})();

// Secret Tunnel entrance in the footer. It's a button rather than a link so the
// browser doesn't show a URL preview or tooltip that would give the secret away.
document.querySelectorAll('.tunnel-door').forEach((door) => {
  door.addEventListener('click', (event) => {
    // Ignore clicks in the hover zone around the icon (.tunnel-door::before). Keyboard
    // presses have detail 0 and no pointer position, so they always count.
    if (event.detail !== 0) {
      const box = door.getBoundingClientRect();
      const inside = event.clientX >= box.left && event.clientX <= box.right &&
        event.clientY >= box.top && event.clientY <= box.bottom;
      if (!inside) return;
    }
    window.location.href = 'secret-tunnel/';
  });
});
