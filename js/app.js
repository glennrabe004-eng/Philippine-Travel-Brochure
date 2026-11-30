/**
 * Philippines Digital Travel Brochure — Frontend Interactivity (ES6+)
 * Purely read-only visual showcase:
 * - Category, Island Group, Keyword Search & Local Saved Shortlist
 * - Interactive Philippines SVG Map (16 Destinations)
 * - Curated Sample Routes, Gastronomy Folio, Festivals & Phrasebook
 * - Magazine Reader Modal with Shareable Deep Links & Bookmarking
 * - Cinematic Highlight Reel with Optional Web Audio Ocean Soundscape
 * - Editorial Print / Save PDF support
 */

(() => {
  'use strict';

  const {
    destinations,
    sampleRoutes,
    gastronomy,
    festivals,
    phrases,
    reelScenes
  } = window.PHILIPPINES_BROCHURE;

  const pad2 = (num) => String(num).padStart(2, '0');
  const STORAGE_KEY = 'ph_brochure_saved_v1';

  // DOM Elements
  const header = document.getElementById('site-header');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const filterContainer = document.getElementById('destination-filters');
  const islandFilterContainer = document.getElementById('island-filters');
  const searchInput = document.getElementById('destination-search');
  const savedCountBadge = document.getElementById('saved-count-badge');
  const gridContainer = document.getElementById('destination-grid');
  const paginationContainer = document.getElementById('destination-pagination');
  const directoryContainer = document.getElementById('all-destinations-directory');
  const countLabel = document.getElementById('destination-count');
  const printBtn = document.getElementById('print-brochure-btn');

  // Map Elements
  const mapPinsLayer = document.getElementById('map-pins-layer');
  const mapActiveLabelLayer = document.getElementById('map-active-label-layer');
  const mapDestinationSelect = document.getElementById('map-destination-select');
  const mapPreviewImg = document.getElementById('map-preview-img');
  const mapPreviewIsland = document.getElementById('map-preview-island');
  const mapPreviewCoords = document.getElementById('map-preview-coords');
  const mapPreviewTitle = document.getElementById('map-preview-title');
  const mapPreviewSubtitle = document.getElementById('map-preview-subtitle');
  const mapPreviewExcerpt = document.getElementById('map-preview-excerpt');
  const mapPreviewSeason = document.getElementById('map-preview-season');
  const mapPreviewHighlights = document.getElementById('map-preview-highlights');
  const mapOpenFeatureBtn = document.getElementById('map-open-feature-btn');

  // Editorial Grids
  const routesGrid = document.getElementById('routes-grid');
  const gastronomyGrid = document.getElementById('gastronomy-grid');
  const festivalsGrid = document.getElementById('festivals-grid');
  const phrasesGrid = document.getElementById('phrases-grid');

  // Destination Reader Modal Elements
  const readerModal = document.getElementById('reader-modal');
  const readerCloseBtn = document.getElementById('reader-close-btn');
  const readerBookmarkBtn = document.getElementById('reader-bookmark-btn');
  const readerShareBtn = document.getElementById('reader-share-btn');
  const readerShareLabel = document.getElementById('reader-share-label');
  const readerPrevBtn = document.getElementById('reader-prev-btn');
  const readerNextBtn = document.getElementById('reader-next-btn');
  const readerScrollArea = document.getElementById('reader-scroll-area');

  // Video Showcase Modal Elements
  const videoModal = document.getElementById('video-modal');
  const openVideoBtn = document.getElementById('watch-video-btn');
  const videoCloseBtn = document.getElementById('video-close-btn');
  const reelStage = document.getElementById('reel-stage');
  const reelChapter = document.getElementById('reel-chapter');
  const reelTitle = document.getElementById('reel-title');
  const reelLocation = document.getElementById('reel-location');
  const reelCaption = document.getElementById('reel-caption');
  const reelPlayPauseBtn = document.getElementById('reel-play-pause');
  const reelAudioBtn = document.getElementById('reel-audio-btn');
  const reelPrevBtn = document.getElementById('reel-prev');
  const reelNextBtn = document.getElementById('reel-next');
  const reelProgressContainer = document.getElementById('reel-progress-bars');

  // Application State
  const PAGE_SIZE = 12;
  let visibleLimit = PAGE_SIZE;
  let activeCategory = 'All';
  let activeIsland = 'All';
  let searchQuery = '';
  let currentReaderIndex = 0;
  let activeMapDestinationId = destinations[0].id;
  let lastFocusedElement = null;

  const updateCategoryCountBadges = () => {
    const counts = {
      All: destinations.length,
      'Hidden Gems': destinations.filter((d) => d.hiddenGem).length,
      'Islands & Beaches': destinations.filter((d) => d.category === 'Islands & Beaches').length,
      'Highlands & Heritage': destinations.filter((d) => d.category === 'Highlands & Heritage').length,
      'Culture & Gastronomy': destinations.filter((d) => d.category === 'Culture & Gastronomy').length
    };
    document.querySelectorAll('[data-count-for]').forEach((el) => {
      const key = el.dataset.countFor;
      if (counts[key] !== undefined) {
        el.textContent = `(${counts[key]})`;
      }
    });
  };

  // Local-Only Saved Shortlist (localStorage)
  const loadSavedIds = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  };

  const savedIds = loadSavedIds();

  const persistSavedIds = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...savedIds]));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    if (savedCountBadge) {
      savedCountBadge.textContent = `(${savedIds.size})`;
    }
  };

  // Cinematic Reel State
  let reelIndex = 0;
  let reelIsPlaying = true;
  let reelTimer = null;
  const REEL_DURATION_MS = 6500;

  // Ambient Ocean Web Audio State
  let audioCtx = null;
  let oceanGain = null;
  let oceanNodes = [];
  let audioEnabled = false;

  /* --------------------------------------------------------------------------
     1. Header Scroll State, Mobile Nav & Print Utility
     -------------------------------------------------------------------------- */
  const handleHeaderScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 48);
  };

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden', !isHidden);
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close mobile menu when tapping outside the header
    document.addEventListener('click', (e) => {
      if (!mobileMenu.classList.contains('hidden') && !header.contains(e.target)) {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  /* --------------------------------------------------------------------------
     2. Destination Grid, Multi-Filters, Search & Bookmarks
     -------------------------------------------------------------------------- */
  const bookmarkIconSvg = (isSaved) => `
    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  `;

  const getFilteredDestinations = () => {
    const q = searchQuery.trim().toLowerCase();

    return destinations.filter((dest) => {
      if (activeCategory === 'Saved' && !savedIds.has(dest.id)) return false;
      if (activeCategory === 'Hidden Gems' && !dest.hiddenGem) return false;
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Saved' &&
        activeCategory !== 'Hidden Gems' &&
        dest.category !== activeCategory
      ) {
        return false;
      }
      if (activeIsland !== 'All' && dest.islandGroup !== activeIsland) return false;
      if (q) {
        const haystack = [
          dest.name,
          dest.subtitle,
          dest.category,
          dest.islandGroup,
          dest.region,
          dest.highlights,
          dest.excerpt,
          dest.hiddenGem ? 'hidden gem underrated' : '',
          ...dest.attractions.map((a) => `${a.title} ${a.detail}`)
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  };

  const renderPagination = (totalFiltered, currentlyShown) => {
    if (!paginationContainer) return;
    const remaining = totalFiltered - currentlyShown;

    if (remaining <= 0) {
      paginationContainer.innerHTML = '';
      return;
    }

    paginationContainer.innerHTML = `
      <button
        id="load-more-btn"
        type="button"
        class="px-6 py-3 rounded-full bg-slate-950 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-colors shadow-sm"
      >
        Show More Destinations <span class="opacity-70 ml-1">(${remaining} remaining)</span>
      </button>
      <button
        id="show-all-btn"
        type="button"
        class="px-5 py-3 rounded-full bg-white border border-stone-300 text-stone-700 text-xs sm:text-sm font-medium hover:border-slate-950 hover:text-slate-950 transition-colors"
      >
        Show All ${totalFiltered}
      </button>
    `;

    document.getElementById('load-more-btn').addEventListener('click', () => {
      visibleLimit += PAGE_SIZE;
      renderDestinationGrid();
    });

    document.getElementById('show-all-btn').addEventListener('click', () => {
      visibleLimit = totalFiltered;
      renderDestinationGrid();
    });
  };

  const renderDestinationGrid = () => {
    const filtered = getFilteredDestinations();
    const visibleItems = filtered.slice(0, visibleLimit);

    if (countLabel) {
      countLabel.textContent =
        visibleItems.length < filtered.length
          ? `Showing ${visibleItems.length} of ${filtered.length} matching features (${destinations.length} total)`
          : `Showing ${filtered.length} of ${destinations.length} curated features`;
    }

    if (filtered.length === 0) {
      if (paginationContainer) paginationContainer.innerHTML = '';
      gridContainer.innerHTML = `
        <div class="col-span-full bg-white rounded-3xl border border-stone-200/80 p-10 sm:p-14 text-center">
          <p class="font-editorial text-3xl text-stone-900 mb-2">
            ${activeCategory === 'Saved' ? 'Your reading shortlist is empty' : 'No matching destinations found'}
          </p>
          <p class="text-sm text-stone-500 max-w-md mx-auto mb-6">
            ${
              activeCategory === 'Saved'
                ? 'Tap the bookmark icon on any destination card to save favorite places for your personal reading list.'
                : 'Try adjusting your category, island group, or keyword filter to explore more of the archipelago.'
            }
          </p>
          <button
            id="reset-filters-btn"
            type="button"
            class="px-5 py-2.5 rounded-full bg-slate-950 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            View All Destinations
          </button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', resetAllFilters);
      }
      return;
    }

    gridContainer.innerHTML = visibleItems
      .map((dest) => {
        const isSaved = savedIds.has(dest.id);
        return `
      <article
        class="destination-card group cursor-pointer flex flex-col bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-[0_2px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_18px_45px_rgba(15,23,42,0.09)] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
        tabindex="0"
        role="button"
        aria-label="Read travel feature on ${dest.name}"
        data-destination-id="${dest.id}"
      >
        <div class="relative aspect-[4/3] overflow-hidden bg-stone-900">
          <img
            src="${dest.image}"
            alt="${dest.name}, Philippines — ${dest.subtitle}"
            loading="lazy"
            class="card-image w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent opacity-85 group-hover:opacity-75 transition-opacity duration-500"></div>

          <div class="absolute top-3.5 left-3.5 right-3.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase bg-white/15 backdrop-blur-md text-white border border-white/25">
                ${dest.category}
              </span>
              ${
                dest.hiddenGem
                  ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase bg-amber-500/90 text-white shadow-sm">Hidden Gem</span>`
                  : ''
              }
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <span class="font-editorial text-lg text-white/90 tracking-widest">
                ${dest.plate}
              </span>
              <button
                type="button"
                data-bookmark-id="${dest.id}"
                aria-label="${isSaved ? 'Remove' : 'Save'} ${dest.name} ${isSaved ? 'from' : 'to'} reading list"
                aria-pressed="${isSaved}"
                class="bookmark-btn ${isSaved ? 'is-saved' : 'bg-black/30 text-white hover:bg-white hover:text-slate-950'} w-8 h-8 rounded-full backdrop-blur-md border border-white/30 flex items-center justify-center transition-colors"
              >
                ${bookmarkIconSvg(isSaved)}
              </button>
            </div>
          </div>

          <div class="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between text-white">
            <div>
              <p class="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-white/80 mb-0.5">${dest.islandGroup} · ${dest.region.split('·')[0].trim()}</p>
              <h3 class="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight leading-none">${dest.name}</h3>
            </div>
          </div>
        </div>

        <div class="p-5 sm:p-6 flex flex-col flex-1 justify-between">
          <div>
            <p class="text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] text-stone-400 mb-2">
              ${dest.subtitle}
            </p>
            <p class="text-sm text-stone-600 leading-relaxed line-clamp-3">
              ${dest.excerpt}
            </p>
          </div>

          <div class="mt-5 sm:mt-6 pt-4 border-t border-stone-100 flex items-center justify-between gap-3 text-xs">
            <span class="text-stone-500 truncate">
              <span class="text-stone-400">Best Season:</span>
              <strong class="font-medium text-stone-700 ml-1">${dest.bestTime}</strong>
            </span>
            <span class="shrink-0 inline-flex items-center gap-1.5 font-semibold text-stone-900 group-hover:translate-x-1 transition-transform duration-300">
              Open Feature
              <span aria-hidden="true">&rarr;</span>
            </span>
          </div>
        </div>
      </article>
    `;
      })
      .join('');

    renderPagination(filtered.length, visibleItems.length);
  };

  const toggleBookmark = (destId) => {
    if (savedIds.has(destId)) {
      savedIds.delete(destId);
    } else {
      savedIds.add(destId);
    }
    persistSavedIds();
    renderDestinationGrid();
    updateReaderBookmarkUi();
  };

  const resetAllFilters = () => {
    activeCategory = 'All';
    activeIsland = 'All';
    searchQuery = '';
    visibleLimit = PAGE_SIZE;
    if (searchInput) searchInput.value = '';

    filterContainer.querySelectorAll('.filter-btn').forEach((btn) => {
      const active = btn.dataset.category === 'All';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    islandFilterContainer.querySelectorAll('.island-btn').forEach((btn) => {
      const active = btn.dataset.island === 'All';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderDestinationGrid();
  };

  if (filterContainer) {
    filterContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category;
      visibleLimit = activeCategory === 'Hidden Gems' ? 20 : PAGE_SIZE;

      filterContainer.querySelectorAll('.filter-btn').forEach((button) => {
        const isCurrent = button.dataset.category === activeCategory;
        button.classList.toggle('is-active', isCurrent);
        button.setAttribute('aria-pressed', String(isCurrent));
      });
      renderDestinationGrid();
    });
  }

  if (islandFilterContainer) {
    islandFilterContainer.addEventListener('click', (event) => {
      const btn = event.target.closest('.island-btn');
      if (!btn) return;
      activeIsland = btn.dataset.island;
      visibleLimit = PAGE_SIZE;

      islandFilterContainer.querySelectorAll('.island-btn').forEach((button) => {
        const isCurrent = button.dataset.island === activeIsland;
        button.classList.toggle('is-active', isCurrent);
        button.setAttribute('aria-pressed', String(isCurrent));
      });
      renderDestinationGrid();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value;
      visibleLimit = PAGE_SIZE;
      renderDestinationGrid();
    });
  }

  // Card clicks & Bookmark toggle
  gridContainer.addEventListener('click', (e) => {
    const bookmarkBtn = e.target.closest('[data-bookmark-id]');
    if (bookmarkBtn) {
      e.stopPropagation();
      toggleBookmark(bookmarkBtn.dataset.bookmarkId);
      return;
    }

    const card = e.target.closest('[data-destination-id]');
    if (!card) return;
    openReaderById(card.dataset.destinationId);
  });

  gridContainer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (e.target.closest('[data-bookmark-id]')) return;
      const card = e.target.closest('[data-destination-id]');
      if (card) {
        e.preventDefault();
        openReaderById(card.dataset.destinationId);
      }
    }
  });

  /* --------------------------------------------------------------------------
     3. Interactive Philippines SVG Map (50 Destinations: Icons + Hidden Gems)
     -------------------------------------------------------------------------- */
  const renderActiveMapLabel = (dest) => {
    if (!mapActiveLabelLayer) return;
    const svgNS = 'http://www.w3.org/2000/svg';
    mapActiveLabelLayer.innerHTML = '';

    const labelText = dest.name;
    const approxWidth = Math.max(66, labelText.length * 6.4 + 18);
    const placeLeft = dest.mapPos.x > 250;
    const rectX = placeLeft ? dest.mapPos.x - approxWidth - 10 : dest.mapPos.x + 10;
    const rectY = Math.max(12, Math.min(470, dest.mapPos.y - 11));

    const rect = document.createElementNS(svgNS, 'rect');
    rect.setAttribute('x', rectX);
    rect.setAttribute('y', rectY);
    rect.setAttribute('width', approxWidth);
    rect.setAttribute('height', '22');
    rect.setAttribute('rx', '11');
    rect.setAttribute('fill', dest.hiddenGem ? '#b45309' : '#0f172a');

    const text = document.createElementNS(svgNS, 'text');
    text.setAttribute('x', rectX + approxWidth / 2);
    text.setAttribute('y', rectY + 14.5);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('fill', '#ffffff');
    text.setAttribute('font-size', '9.5');
    text.setAttribute('font-weight', '600');
    text.textContent = labelText;

    mapActiveLabelLayer.appendChild(rect);
    mapActiveLabelLayer.appendChild(text);
  };

  const updateMapPreview = (destId) => {
    const dest = destinations.find((d) => d.id === destId) || destinations[0];
    activeMapDestinationId = dest.id;

    mapPreviewImg.src = dest.image;
    mapPreviewImg.alt = `${dest.name}, Philippines`;
    mapPreviewIsland.textContent = `${dest.islandGroup} · Plate ${dest.plate}${dest.hiddenGem ? ' · Hidden Gem' : ''}`;
    mapPreviewCoords.textContent = dest.coordinates;
    mapPreviewTitle.textContent = dest.name;
    mapPreviewSubtitle.textContent = dest.subtitle;
    mapPreviewExcerpt.textContent = dest.excerpt;
    mapPreviewSeason.textContent = dest.bestTime;
    mapPreviewHighlights.textContent = dest.highlights;

    mapPinsLayer.querySelectorAll('.map-pin').forEach((pin) => {
      pin.classList.toggle('is-active', pin.dataset.pinId === dest.id);
    });

    if (mapDestinationSelect && mapDestinationSelect.value !== dest.id) {
      mapDestinationSelect.value = dest.id;
    }

    renderActiveMapLabel(dest);
  };

  const renderArchipelagoMap = () => {
    if (!mapPinsLayer) return;

    const svgNS = 'http://www.w3.org/2000/svg';
    mapPinsLayer.innerHTML = '';

    // Populate mobile/tablet destination dropdown
    if (mapDestinationSelect) {
      const groups = ['Luzon', 'Visayas', 'Mindanao'];
      mapDestinationSelect.innerHTML = groups
        .map((grp) => {
          const items = destinations.filter((d) => d.islandGroup === grp);
          return `<optgroup label="${grp} (${items.length})">${items
            .map(
              (d) =>
                `<option value="${d.id}">${d.plate}. ${d.name}${d.hiddenGem ? ' ★ Hidden Gem' : ''}</option>`
            )
            .join('')}</optgroup>`;
        })
        .join('');

      mapDestinationSelect.addEventListener('change', (e) => {
        updateMapPreview(e.target.value);
      });
    }

    destinations.forEach((dest) => {
      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('class', 'map-pin');
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', `Inspect ${dest.name} on map`);
      g.dataset.pinId = dest.id;

      // Invisible touch-friendly hit target for phones & tablets
      const hitArea = document.createElementNS(svgNS, 'circle');
      hitArea.setAttribute('cx', dest.mapPos.x);
      hitArea.setAttribute('cy', dest.mapPos.y);
      hitArea.setAttribute('r', '11');
      hitArea.setAttribute('fill', 'transparent');

      const ring = document.createElementNS(svgNS, 'circle');
      ring.setAttribute('class', 'map-pin-ring');
      ring.setAttribute('cx', dest.mapPos.x);
      ring.setAttribute('cy', dest.mapPos.y);
      ring.setAttribute('r', '7');
      ring.setAttribute('fill', dest.hiddenGem ? '#d97706' : '#0d9488');
      ring.setAttribute('opacity', '0.16');

      const core = document.createElementNS(svgNS, 'circle');
      core.setAttribute('class', 'map-pin-core');
      core.setAttribute('cx', dest.mapPos.x);
      core.setAttribute('cy', dest.mapPos.y);
      core.setAttribute('r', dest.hiddenGem ? '3.8' : '4.1');
      core.setAttribute('fill', dest.hiddenGem ? '#d97706' : '#14171a');
      core.setAttribute('stroke', '#ffffff');
      core.setAttribute('stroke-width', '1.4');

      g.appendChild(hitArea);
      g.appendChild(ring);
      g.appendChild(core);

      g.addEventListener('mouseenter', () => updateMapPreview(dest.id));
      g.addEventListener('focus', () => updateMapPreview(dest.id));
      g.addEventListener('click', () => {
        const isSmallScreen = window.innerWidth < 1024;
        if (isSmallScreen && activeMapDestinationId !== dest.id) {
          updateMapPreview(dest.id);
          return;
        }
        updateMapPreview(dest.id);
        openReaderById(dest.id);
      });
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openReaderById(dest.id);
        }
      });

      mapPinsLayer.appendChild(g);
    });

    updateMapPreview(destinations[0].id);
  };

  /* --------------------------------------------------------------------------
     3b. Complete 50-Destination Quick Directory (Luzon, Visayas, Mindanao)
     -------------------------------------------------------------------------- */
  const renderAllDestinationsDirectory = () => {
    if (!directoryContainer) return;
    const islandGroups = ['Luzon', 'Visayas', 'Mindanao'];

    directoryContainer.innerHTML = islandGroups
      .map((group) => {
        const items = destinations.filter((d) => d.islandGroup === group);
        return `
        <div class="bg-white rounded-2xl p-5 sm:p-6 border border-stone-200/80">
          <div class="flex items-center justify-between pb-3 mb-4 border-b border-stone-100">
            <h4 class="font-editorial text-2xl font-semibold text-stone-900">${group}</h4>
            <span class="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">${items.length} Places</span>
          </div>
          <div class="flex flex-wrap gap-2">
            ${items
              .map(
                (d) => `
              <button
                type="button"
                data-dir-id="${d.id}"
                class="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[#faf9f6] border border-stone-200/90 text-stone-700 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors"
              >
                <span class="text-[10px] font-mono opacity-55">${d.plate}</span>
                <span>${d.name}</span>
                ${d.hiddenGem ? '<span class="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" title="Hidden Gem"></span>' : ''}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;
      })
      .join('');

    directoryContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dir-id]');
      if (!btn) return;
      openReaderById(btn.dataset.dirId);
    });
  };

  if (mapOpenFeatureBtn) {
    mapOpenFeatureBtn.addEventListener('click', () => openReaderById(activeMapDestinationId));
  }

  /* --------------------------------------------------------------------------
     4. Editorial Content Sections: Routes, Gastronomy, Festivals, Phrasebook
     -------------------------------------------------------------------------- */
  const renderEditorialSections = () => {
    if (routesGrid) {
      routesGrid.innerHTML = sampleRoutes
        .map(
          (route) => `
        <article class="reveal-item bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 flex flex-col justify-between shadow-[0_2px_20px_rgba(0,0,0,0.02)]">
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-400">${route.number}</span>
              <span class="px-3 py-1 rounded-full text-[11px] font-medium bg-stone-100 text-stone-700">${route.duration}</span>
            </div>
            <h3 class="font-editorial text-3xl font-semibold text-stone-900 leading-tight mb-2">${route.title}</h3>
            <p class="text-xs font-medium text-stone-500 mb-4">${route.subtitle}</p>
            <p class="text-sm text-stone-600 leading-relaxed">${route.summary}</p>
          </div>

          <div class="mt-6 pt-5 border-t border-stone-100">
            <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-400 mb-3">Route Stops (Click to Read)</p>
            <div class="flex flex-wrap items-center gap-2">
              ${route.stops
                .map((stopId, idx) => {
                  const d = destinations.find((item) => item.id === stopId);
                  if (!d) return '';
                  return `
                    <button
                      type="button"
                      data-route-stop="${d.id}"
                      class="px-3 py-1.5 rounded-full text-xs font-medium bg-[#faf9f6] border border-stone-200 text-stone-800 hover:bg-slate-950 hover:text-white hover:border-slate-950 transition-colors"
                    >
                      ${idx + 1}. ${d.name}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </article>
      `
        )
        .join('');

      routesGrid.addEventListener('click', (e) => {
        const stopBtn = e.target.closest('[data-route-stop]');
        if (!stopBtn) return;
        openReaderById(stopBtn.dataset.routeStop);
      });
    }

    if (gastronomyGrid) {
      gastronomyGrid.innerHTML = gastronomy
        .map((item) => {
          const dest = destinations.find((d) => d.id === item.destinationId);
          return `
        <article class="reveal-item rounded-2xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 hover:bg-white/[0.07] transition-colors flex flex-col justify-between gap-5">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-teal-300/80">${item.tag}</span>
              <span class="text-[11px] text-white/45">${item.origin}</span>
            </div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-white mb-2.5">${item.dish}</h3>
            <p class="text-sm text-white/70 leading-relaxed">${item.note}</p>

            <div class="mt-4 pt-4 border-t border-white/10 space-y-1.5 text-xs text-white/65">
              <p><span class="text-white/40 uppercase tracking-wider text-[10px]">Where to Try:</span> <span class="text-white/85 ml-1">${item.whereToTry}</span></p>
              <p><span class="text-white/40 uppercase tracking-wider text-[10px]">Best Pairing:</span> <span class="text-white/80 ml-1">${item.bestPairing}</span></p>
            </div>
          </div>

          ${
            dest
              ? `
          <button
            type="button"
            data-culture-dest="${dest.id}"
            class="w-full text-left flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors group"
          >
            <div class="flex items-center gap-3 min-w-0">
              <img src="${dest.image}" alt="${dest.name}" loading="lazy" class="w-11 h-11 rounded-lg object-cover shrink-0" />
              <div class="min-w-0">
                <p class="text-[10px] uppercase tracking-[0.18em] text-teal-300/80">Top Destination</p>
                <p class="text-sm font-semibold text-white truncate">${dest.name} <span class="text-white/50 font-normal">· ${dest.bestTime}</span></p>
              </div>
            </div>
            <span class="text-xs font-semibold text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 pr-1" aria-hidden="true">&rarr;</span>
          </button>`
              : ''
          }
        </article>
      `;
        })
        .join('');

      gastronomyGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-culture-dest]');
        if (!btn) return;
        openReaderById(btn.dataset.cultureDest);
      });
    }

    if (festivalsGrid) {
      festivalsGrid.innerHTML = festivals
        .map((fest) => {
          const dest = destinations.find((d) => d.id === fest.destinationId);
          return `
        <article class="reveal-item rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-7 hover:bg-white/[0.06] transition-colors flex flex-col justify-between gap-5">
          <div>
            <div class="flex items-center justify-between gap-2 mb-3">
              <span class="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] bg-amber-300/15 text-amber-200">${fest.month}</span>
              <span class="text-xs text-white/50">${fest.location}</span>
            </div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-white mb-2">${fest.name}</h3>
            <p class="text-sm text-white/70 leading-relaxed">${fest.detail}</p>

            <div class="mt-4 pt-4 border-t border-white/10 space-y-1.5 text-xs text-white/65">
              <p><span class="text-white/40 uppercase tracking-wider text-[10px]">Highlight:</span> <span class="text-white/85 ml-1">${fest.festivalHighlight}</span></p>
              <p><span class="text-white/40 uppercase tracking-wider text-[10px]">Best Spot:</span> <span class="text-white/80 ml-1">${fest.bestSpot}</span></p>
            </div>
          </div>

          ${
            dest
              ? `
          <button
            type="button"
            data-culture-dest="${dest.id}"
            class="w-full text-left flex items-center justify-between gap-3 p-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors group"
          >
            <div class="flex items-center gap-3 min-w-0">
              <img src="${dest.image}" alt="${dest.name}" loading="lazy" class="w-11 h-11 rounded-lg object-cover shrink-0" />
              <div class="min-w-0">
                <p class="text-[10px] uppercase tracking-[0.18em] text-amber-300/80">Top Destination</p>
                <p class="text-sm font-semibold text-white truncate">${dest.name} <span class="text-white/50 font-normal">· ${dest.islandGroup}</span></p>
              </div>
            </div>
            <span class="text-xs font-semibold text-white/80 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 pr-1" aria-hidden="true">&rarr;</span>
          </button>`
              : ''
          }
        </article>
      `;
        })
        .join('');

      festivalsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-culture-dest]');
        if (!btn) return;
        openReaderById(btn.dataset.cultureDest);
      });
    }

    if (phrasesGrid) {
      phrasesGrid.innerHTML = phrases
        .map(
          (p) => `
        <div class="reveal-item bg-white rounded-2xl p-5 border border-stone-200/70">
          <div class="flex items-baseline justify-between gap-2 mb-1.5">
            <h4 class="font-editorial text-2xl font-semibold text-stone-900">${p.phrase}</h4>
            <span class="text-[11px] font-mono text-stone-400">${p.pronunciation}</span>
          </div>
          <p class="text-xs sm:text-sm text-stone-600 leading-relaxed">${p.meaning}</p>
        </div>
      `
        )
        .join('');
    }
  };

  /* --------------------------------------------------------------------------
     5. Destination Detail Reader Modal + Shareable Deep Links
     -------------------------------------------------------------------------- */
  const updateReaderBookmarkUi = () => {
    const dest = destinations[currentReaderIndex];
    if (!dest || !readerBookmarkBtn) return;
    const isSaved = savedIds.has(dest.id);
    readerBookmarkBtn.innerHTML = bookmarkIconSvg(isSaved);
    readerBookmarkBtn.setAttribute('aria-pressed', String(isSaved));
    readerBookmarkBtn.setAttribute(
      'aria-label',
      `${isSaved ? 'Remove' : 'Save'} ${dest.name} ${isSaved ? 'from' : 'to'} reading list`
    );
    readerBookmarkBtn.classList.toggle('text-teal-700', isSaved);
  };

  const populateReaderModal = (index, updateHash = true) => {
    const dest = destinations[index];
    currentReaderIndex = index;

    document.getElementById('reader-image').src = dest.image;
    document.getElementById('reader-image').alt = `${dest.name}, Philippines`;
    document.getElementById('reader-caption').textContent = dest.imageCaption;
    document.getElementById('reader-coordinates').textContent = dest.coordinates;

    document.getElementById('reader-plate').textContent = `Feature ${dest.plate} of ${pad2(destinations.length)}`;
    document.getElementById('reader-category').textContent = `${dest.category} · ${dest.islandGroup}${dest.hiddenGem ? ' · Hidden Gem' : ''}`;
    document.getElementById('reader-title').textContent = dest.name;
    document.getElementById('reader-subtitle').textContent = dest.subtitle;

    document.getElementById('reader-best-time').textContent = dest.bestTime;
    document.getElementById('reader-island-group').textContent = dest.islandGroup;
    document.getElementById('reader-ideal-stay').textContent = dest.idealStay || (dest.hiddenGem ? '2–3 Days' : '3–4 Days');
    document.getElementById('reader-region').textContent = dest.region;
    document.getElementById('reader-highlights').textContent = dest.highlights;

    document.getElementById('reader-overview').textContent = dest.overview;
    document.getElementById('reader-quick-note').textContent = dest.quickNote;

    const attractionsEl = document.getElementById('reader-attractions');
    attractionsEl.innerHTML = dest.attractions
      .map(
        (spot, i) => `
      <li class="flex gap-3.5 sm:gap-4 pb-4 border-b border-stone-200/70 last:border-b-0 last:pb-0">
        <span class="font-editorial text-xl text-stone-400 leading-none pt-0.5 select-none">${pad2(i + 1)}</span>
        <div>
          <h5 class="text-sm font-semibold text-stone-900">${spot.title}</h5>
          <p class="text-sm text-stone-600 leading-relaxed mt-1">${spot.detail}</p>
        </div>
      </li>
    `
      )
      .join('');

    updateReaderBookmarkUi();
    if (readerShareLabel) readerShareLabel.textContent = 'Copy Link';

    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, '', `#${dest.id}`);
    }

    if (readerScrollArea) {
      readerScrollArea.scrollTop = 0;
    }
  };

  const openReaderModal = (index, updateHash = true) => {
    lastFocusedElement = document.activeElement;
    populateReaderModal(index, updateHash);
    readerModal.classList.add('is-open');
    readerModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    readerCloseBtn.focus();
  };

  const openReaderById = (id, updateHash = true) => {
    const idx = destinations.findIndex((d) => d.id === id);
    if (idx !== -1) openReaderModal(idx, updateHash);
  };

  const closeReaderModal = () => {
    readerModal.classList.remove('is-open');
    readerModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  readerCloseBtn.addEventListener('click', closeReaderModal);
  readerModal.addEventListener('click', (e) => {
    if (e.target === readerModal) closeReaderModal();
  });

  if (readerBookmarkBtn) {
    readerBookmarkBtn.addEventListener('click', () => {
      toggleBookmark(destinations[currentReaderIndex].id);
    });
  }

  if (readerShareBtn) {
    readerShareBtn.addEventListener('click', async () => {
      const dest = destinations[currentReaderIndex];
      const shareUrl = `${window.location.origin}${window.location.pathname}#${dest.id}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        readerShareLabel.textContent = 'Link Copied!';
      } catch {
        readerShareLabel.textContent = `#${dest.id}`;
      }
      setTimeout(() => {
        if (readerShareLabel) readerShareLabel.textContent = 'Copy Link';
      }, 2200);
    });
  }

  readerPrevBtn.addEventListener('click', () => {
    populateReaderModal((currentReaderIndex - 1 + destinations.length) % destinations.length);
  });

  readerNextBtn.addEventListener('click', () => {
    populateReaderModal((currentReaderIndex + 1) % destinations.length);
  });

  /* --------------------------------------------------------------------------
     6. Ambient Ocean Soundscape (Pure Web Audio API, Muted by Default)
     -------------------------------------------------------------------------- */
  const updateAudioIcon = () => {
    if (!reelAudioBtn) return;
    reelAudioBtn.setAttribute('aria-pressed', String(audioEnabled));
    reelAudioBtn.setAttribute('aria-label', audioEnabled ? 'Mute ambient ocean audio' : 'Play ambient ocean audio');
    reelAudioBtn.innerHTML = audioEnabled
      ? `<svg class="w-4 h-4 text-teal-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
      : `<svg class="w-4 h-4 text-white/75" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
  };

  const startOceanAudio = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const bufferSize = audioCtx.sampleRate * 4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const lfo = audioCtx.createOscillator();
    lfo.frequency.value = 0.14;
    const lfoGain = audioCtx.createGain();
    lfoGain.gain.value = 210;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    oceanGain = audioCtx.createGain();
    oceanGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    oceanGain.gain.linearRampToValueAtTime(0.28, audioCtx.currentTime + 1.2);

    noise.connect(filter);
    filter.connect(oceanGain);
    oceanGain.connect(audioCtx.destination);

    noise.start();
    lfo.start();
    oceanNodes = [noise, lfo];
  };

  const stopOceanAudio = () => {
    if (oceanGain && audioCtx) {
      try {
        oceanGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
      } catch {
        // Ignore if context already closed
      }
    }
    const nodesToStop = oceanNodes;
    oceanNodes = [];
    setTimeout(() => {
      nodesToStop.forEach((node) => {
        try {
          node.stop();
        } catch {
          // Already stopped
        }
      });
    }, 380);
  };

  if (reelAudioBtn) {
    updateAudioIcon();
    reelAudioBtn.addEventListener('click', () => {
      audioEnabled = !audioEnabled;
      if (audioEnabled) {
        startOceanAudio();
      } else {
        stopOceanAudio();
      }
      updateAudioIcon();
    });
  }

  /* --------------------------------------------------------------------------
     7. Video Showcase Modal (Cinematic Highlight Reel)
     -------------------------------------------------------------------------- */
  const renderProgressBars = () => {
    reelProgressContainer.innerHTML = reelScenes
      .map(
        (_, i) => `
      <button
        type="button"
        data-scene-index="${i}"
        aria-label="Jump to scene ${i + 1}"
        class="h-1 flex-1 rounded-full bg-white/25 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
      >
        <span
          class="reel-bar-fill block h-full bg-white transition-all duration-300"
          style="width: ${i < reelIndex ? '100%' : '0%'}"
        ></span>
      </button>
    `
      )
      .join('');
  };

  const updatePlayPauseIcon = () => {
    reelPlayPauseBtn.setAttribute('aria-label', reelIsPlaying ? 'Pause showcase' : 'Play showcase');
    reelPlayPauseBtn.innerHTML = reelIsPlaying
      ? `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
      : `<svg class="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.14v14l11-7-11-7z"/></svg>`;
  };

  const renderReelScene = (index) => {
    reelIndex = (index + reelScenes.length) % reelScenes.length;
    const scene = reelScenes[reelIndex];

    reelStage.innerHTML = `
      <img
        src="${scene.image}"
        alt="${scene.title} — ${scene.location}"
        class="reel-slide-image w-full h-full object-cover ${reelIsPlaying ? '' : 'is-paused'}"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40"></div>
    `;

    reelChapter.textContent = `${scene.chapter} · ${scene.location}`;
    reelTitle.textContent = scene.title;
    reelLocation.textContent = `${pad2(reelIndex + 1)} / ${pad2(reelScenes.length)}`;
    reelCaption.textContent = scene.caption;

    renderProgressBars();

    requestAnimationFrame(() => {
      const fills = reelProgressContainer.querySelectorAll('.reel-bar-fill');
      const activeFill = fills[reelIndex];
      if (activeFill) {
        activeFill.style.transition = reelIsPlaying
          ? `width ${REEL_DURATION_MS}ms linear`
          : 'none';
        activeFill.style.width = reelIsPlaying ? '100%' : '35%';
      }
    });

    clearTimeout(reelTimer);
    if (reelIsPlaying) {
      reelTimer = setTimeout(() => {
        renderReelScene(reelIndex + 1);
      }, REEL_DURATION_MS);
    }
  };

  const openVideoModal = () => {
    lastFocusedElement = document.activeElement;
    reelIsPlaying = true;
    audioEnabled = false;
    updateAudioIcon();
    updatePlayPauseIcon();
    videoModal.classList.add('is-open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    renderReelScene(0);
    videoCloseBtn.focus();
  };

  const closeVideoModal = () => {
    clearTimeout(reelTimer);
    if (audioEnabled) {
      audioEnabled = false;
      stopOceanAudio();
      updateAudioIcon();
    }
    videoModal.classList.remove('is-open');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  openVideoBtn.addEventListener('click', openVideoModal);
  videoCloseBtn.addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  reelPlayPauseBtn.addEventListener('click', () => {
    reelIsPlaying = !reelIsPlaying;
    updatePlayPauseIcon();
    const img = reelStage.querySelector('.reel-slide-image');
    if (img) img.classList.toggle('is-paused', !reelIsPlaying);
    if (reelIsPlaying) {
      renderReelScene(reelIndex);
    } else {
      clearTimeout(reelTimer);
    }
  });

  reelPrevBtn.addEventListener('click', () => renderReelScene(reelIndex - 1));
  reelNextBtn.addEventListener('click', () => renderReelScene(reelIndex + 1));

  reelProgressContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-scene-index]');
    if (!btn) return;
    renderReelScene(Number(btn.dataset.sceneIndex));
  });

  /* --------------------------------------------------------------------------
     8. Global Keyboard Accessibility & Deep Link Auto-Open
     -------------------------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    const readerOpen = readerModal.classList.contains('is-open');
    const videoOpen = videoModal.classList.contains('is-open');

    if (e.key === 'Escape') {
      if (readerOpen) closeReaderModal();
      if (videoOpen) closeVideoModal();
    }

    if (readerOpen) {
      if (e.key === 'ArrowRight') {
        populateReaderModal((currentReaderIndex + 1) % destinations.length);
      } else if (e.key === 'ArrowLeft') {
        populateReaderModal((currentReaderIndex - 1 + destinations.length) % destinations.length);
      }
    }

    if (videoOpen) {
      if (e.key === 'ArrowRight') renderReelScene(reelIndex + 1);
      if (e.key === 'ArrowLeft') renderReelScene(reelIndex - 1);
      if (e.key === ' ') {
        e.preventDefault();
        reelPlayPauseBtn.click();
      }
    }
  });

  const handleInitialDeepLink = () => {
    const hashId = window.location.hash.replace('#', '').trim();
    if (!hashId) return;
    const match = destinations.find((d) => d.id === hashId);
    if (match) {
      openReaderById(match.id, false);
    }
  };

  /* --------------------------------------------------------------------------
     9. Scroll Reveal Observer & Initialization
     -------------------------------------------------------------------------- */
  const initRevealObserver = () => {
    const revealItems = document.querySelectorAll('.reveal-item');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }
  };

  // Boot
  updateCategoryCountBadges();
  persistSavedIds();
  renderDestinationGrid();
  renderAllDestinationsDirectory();
  renderArchipelagoMap();
  renderEditorialSections();
  initRevealObserver();
  handleInitialDeepLink();
})();
