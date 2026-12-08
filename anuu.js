/* ==========================================================================
   SILVER ANU — Luxury Car Dealership Interactive Engine
   ========================================================================== */

(function () {
  'use strict';

  const DEALERSHIP = {
    name: 'SILVER ANU',
    tagline: 'SILVER ANU – Where Luxury Meets Excellence.',
    slogan: 'Your Dream Car, Our Commitment.',
    phoneDisplay: '0795376564',
    phoneHref: 'tel:0795376564',
    whatsappNumber: '254795376564',
    email: 'anuu20@gmail.com',
    location: 'Nairobi, Nasra Garden, Kenya.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Nasra+Garden+Nairobi+Kenya'
  };

  // Complete 12-Vehicle Collection
  const CARS = [
    {
      id: 'toyota-land-cruiser',
      brand: 'Toyota',
      name: 'Toyota Land Cruiser',
      model: 'ZX 300 Series V6 Twin-Turbo',
      year: 2024,
      price: 85000,
      engine: '3.5L V6 Twin-Turbo',
      transmission: '10-Speed Automatic',
      fuel: 'Petrol',
      mileage: '4,200 km',
      availability: 'Available',
      image: 'land-cruiser.jpg',
      featured: true,
      description:
        'Commanding presence meets legendary East African durability. Equipped with adaptive variable suspension, quilted leather cabin, and multi-terrain select.',
      highlights: [
        'Full-time 4WD with Multi-Terrain Select & Crawl Control',
        'Heated & ventilated semi-aniline leather seating',
        '12.3-inch JBL premium surround audio & navigation',
        '360-degree panoramic view monitor & blind-spot assist'
      ]
    },
    {
      id: 'range-rover-vogue',
      brand: 'Land Rover',
      name: 'Range Rover Vogue',
      model: 'Autobiography LWB',
      year: 2024,
      price: 110000,
      engine: '3.0L Inline-6 Mild Hybrid',
      transmission: '8-Speed Automatic',
      fuel: 'Hybrid / Petrol',
      mileage: '2,800 km',
      availability: 'Available',
      image: 'range-rover-vogue.jpg',
      featured: true,
      description:
        'Unmistakable British sanctuary on wheels. Satin metallic silhouette paired with executive rear comfort, air suspension, and Meridian Signature sound.',
      highlights: [
        'Electronic air suspension with dynamic response',
        'Executive class rear seating with deployable console',
        'Meridian Signature 3D surround sound system',
        'Pixel LED headlights & soft-close luxury doors'
      ]
    },
    {
      id: 'mercedes-benz-s-class',
      brand: 'Mercedes-Benz',
      name: 'Mercedes-Benz S-Class',
      model: 'S580 4MATIC Executive',
      year: 2024,
      price: 120000,
      engine: '4.0L V8 Bi-Turbo EQ Boost',
      transmission: '9G-TRONIC Automatic',
      fuel: 'Hybrid / Petrol',
      mileage: '1,950 km',
      availability: 'Available',
      image: 'mercedes-s-class.jpg',
      featured: true,
      description:
        'The benchmark of international executive saloons. Hand-finished Nappa leather, Burmester 4D acoustics, and serene rear-axle steering poise.',
      highlights: [
        'Active ambient lighting & MBUX OLED touchscreen cockpit',
        'Rear-axle steering & AIRMATIC air suspension',
        'Burmester 4D high-end surround audio',
        'Executive rear lounge package with calf rests'
      ]
    },
    {
      id: 'bmw-x7',
      brand: 'BMW',
      name: 'BMW X7',
      model: 'xDrive40i M Sport',
      year: 2025,
      price: 95000,
      engine: '3.0L TwinPower Turbo I6',
      transmission: '8-Speed Steptronic',
      fuel: 'Petrol',
      mileage: '1,500 km',
      availability: 'Available',
      image: 'bmw-x7.jpg',
      featured: false,
      description:
        'Three-row flagship athleticism crafted in Munich. Split crystal LED headlights, Sky Lounge panoramic glass roof, and commanding xDrive balance.',
      highlights: [
        'BMW Curved Display with iDrive 8.5 & gesture control',
        'Sky Lounge illuminated panoramic glass sunroof',
        'Bowers & Wilkins Diamond surround audio',
        '22-inch M light-alloy wheels & adaptive 2-axle air suspension'
      ]
    },
    {
      id: 'lexus-lx-600',
      brand: 'Lexus',
      name: 'Lexus LX 600',
      model: 'VIP Executive 4WD',
      year: 2024,
      price: 105000,
      engine: '3.5L V6 Twin-Turbo',
      transmission: '10-Speed Direct-Shift Auto',
      fuel: 'Petrol',
      mileage: '3,100 km',
      availability: 'Available',
      image: 'lexus-lx600.jpg',
      featured: false,
      description:
        'Takumi craftsmanship engineered for effortless prestige. Silent twin-turbo authority paired with Mark Levinson Reference audio and quilted hide.',
      highlights: [
        'Active Height Control & Adaptive Variable Suspension',
        '25-speaker Mark Levinson Reference 3D surround sound',
        'Dual-display infotainment with terrain camera',
        'Fingerprint start authentication & cool box console'
      ]
    },
    {
      id: 'rolls-royce-cullinan',
      brand: 'Rolls-Royce',
      name: 'Rolls-Royce Cullinan',
      model: 'Black Badge V12 Bespoke',
      year: 2024,
      price: 350000,
      engine: '6.75L Twin-Turbo V12',
      transmission: '8-Speed Satellite-Aided Auto',
      fuel: 'Petrol',
      mileage: '900 km',
      availability: 'Showroom Flagship',
      image: 'rolls-royce-cullinan.jpg',
      featured: true,
      description:
        'The pinnacle of effortless omnipotent luxury. Hand-built V12 serenity, Starlight Headliner, coach doors, and bespoke obsidian-and-silver presence.',
      highlights: [
        'Signature Starlight Headliner & Bespoke Audio system',
        'Power-assisted coach doors & Spirit of Ecstasy emblem',
        'Magic Carpet Ride self-leveling air suspension',
        'Hand-stitched full-grain leather with lambswool carpets'
      ]
    },
    {
      id: 'lamborghini-urus',
      brand: 'Lamborghini',
      name: 'Lamborghini Urus',
      model: 'Performante Twin-Turbo V8',
      year: 2024,
      price: 240000,
      engine: '4.0L Twin-Turbo V8',
      transmission: '8-Speed Automatic',
      fuel: 'Petrol',
      mileage: '1,200 km',
      availability: 'Available',
      image: 'lamborghini-urus.jpg',
      featured: true,
      description:
        'Super-sports soul sculpted into a commanding SUV. Razor-sharp aerodynamics, carbon ceramic brakes, and blistering 657 hp acceleration.',
      highlights: [
        'Carbon-ceramic braking system & ANIMA drive modes',
        'Alcantara & hexagonal Q-citura contrast stitching',
        'Bang & Olufsen 3D Advanced Sound System',
        'Active torque vectoring & rear-wheel steering'
      ]
    },
    {
      id: 'porsche-cayenne',
      brand: 'Porsche',
      name: 'Porsche Cayenne',
      model: 'S Platinum Edition',
      year: 2024,
      price: 95000,
      engine: '4.0L Twin-Turbo V8',
      transmission: '8-Speed Tiptronic S',
      fuel: 'Petrol',
      mileage: '3,600 km',
      availability: 'Available',
      image: 'porsche-cayenne.jpg',
      featured: false,
      description:
        'Precision German dynamics for both city boulevards and open highways. Adaptive air suspension, Sport Chrono package, and sculpted silver cockpit.',
      highlights: [
        'Sport Chrono Package with mode switch on steering wheel',
        'Porsche Active Suspension Management (PASM)',
        'BOSE Surround Sound & Matrix LED headlights',
        '18-way adaptive sports seats with memory package'
      ]
    },
    {
      id: 'toyota-prado',
      brand: 'Toyota',
      name: 'Toyota Prado',
      model: 'TX-L First Edition',
      year: 2024,
      price: 55000,
      engine: '2.8L Turbo Diesel / 2.4L Turbo',
      transmission: '8-Speed Automatic',
      fuel: 'Diesel',
      mileage: '5,400 km',
      availability: 'Available',
      image: 'toyota-prado.jpg',
      featured: false,
      description:
        'Nairobi’s most trusted executive 4x4, reimagined with sharp heritage geometry, refined cabin acoustics, and unmatched resale strength.',
      highlights: [
        'Full-time 4WD with center & rear differential locks',
        '7-passenger leather cabin with tri-zone climate',
        'Toyota Safety Sense 3.0 & adaptive cruise control',
        'Panoramic sunroof & wireless smartphone integration'
      ]
    },
    {
      id: 'mercedes-benz-g-wagon',
      brand: 'Mercedes-Benz',
      name: 'Mercedes-Benz G-Wagon',
      model: 'G63 AMG Obsidian Edition',
      year: 2024,
      price: 160000,
      engine: '4.0L Handcrafted AMG V8 Bi-Turbo',
      transmission: '9-Speed AMG SPEEDSHIFT',
      fuel: 'Petrol',
      mileage: '1,800 km',
      availability: 'Showroom Flagship',
      image: 'mercedes-g-wagon.jpg',
      featured: true,
      description:
        'An unmistakable automotive icon. Hand-assembled 577 hp AMG V8 soundtrack, triple differential locks, and diamond-stitched Nappa interior.',
      highlights: [
        'AMG Performance 4MATIC & side-exit exhaust system',
        'Three 100% selectable differential locks',
        'Designo diamond-stitched exclusive Nappa leather',
        '22-inch AMG forged cross-spoke matte wheels'
      ]
    },
    {
      id: 'toyota-hilux',
      brand: 'Toyota',
      name: 'Toyota Hilux',
      model: 'GR-Sport Double Cab 4x4',
      year: 2024,
      price: 38000,
      engine: '2.8L D-4D Turbo Diesel',
      transmission: '6-Speed Automatic',
      fuel: 'Diesel',
      mileage: '6,500 km',
      availability: 'Available',
      image: 'toyota-hilux.jpg',
      featured: false,
      description:
        'Built for relentless dependability with upscale executive trim. High-clearance 4x4 stance, leather sports seats, and rugged utility.',
      highlights: [
        'Select 4WD high/low range with hill-descent control',
        'JBL audio with touchscreen & 360-degree camera',
        'Heavy-duty monotube shock absorbers',
        'Dual-zone climate control & smart keyless entry'
      ]
    },
    {
      id: 'audi-q8',
      brand: 'Audi',
      name: 'Audi Q8',
      model: '55 TFSI Quattro S-Line',
      year: 2024,
      price: 90000,
      engine: '3.0L V6 TFSI Mild Hybrid',
      transmission: '8-Speed Tiptronic',
      fuel: 'Hybrid / Petrol',
      mileage: '2,900 km',
      availability: 'Available',
      image: 'audi-q8.jpg',
      featured: false,
      description:
        'Avant-garde coupe-SUV styling with frameless doors, HD Matrix LED laser lighting, and Audi Virtual Cockpit Plus digital craftsmanship.',
      highlights: [
        'Quattro permanent all-wheel drive & adaptive air suspension',
        'Dual MMI touch response displays with haptic feedback',
        'Bang & Olufsen 3D Premium Sound System',
        'Valcona leather S-Sport seats & panoramic glass roof'
      ]
    }
  ];

  // Resolve path relative to root or /pages/
  function isPagesDir() {
    return window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  }

  function assetPath(filename) {
    return (isPagesDir() ? '../assent/' : 'assent/') + filename;
  }

  function pagePath(page) {
    if (page === 'index.html') {
      return isPagesDir() ? '../index.html' : 'index.html';
    }
    return isPagesDir() ? page : 'pages/' + page;
  }

  function formatUSD(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  function buildWhatsAppUrl(car) {
    const text = car
      ? `Hello SILVER ANU, I am interested in the ${car.year} ${car.name} (${car.model}) listed at ${formatUSD(car.price)}. Please share availability and viewing details in Nairobi.`
      : 'Hello SILVER ANU, I would like to inquire about your luxury vehicles and book a private showroom viewing in Nasra Garden, Nairobi.';
    return `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  // Render a single car card
  function createCarCardHTML(car) {
    const isFlagship = car.availability !== 'Available';
    const detailsUrl = `${pagePath('car-details.html')}?id=${encodeURIComponent(car.id)}`;
    const waUrl = buildWhatsAppUrl(car);

    return `
      <article class="car-card reveal" data-id="${car.id}">
        <div class="car-media">
          <a href="${detailsUrl}" aria-label="View details for ${car.name}">
            <img src="${assetPath(car.image)}" alt="${car.year} ${car.name} at SILVER ANU" loading="lazy">
          </a>
          <div class="car-badges">
            <span class="badge-year">${car.year}</span>
            <span class="badge-availability ${isFlagship ? 'limited' : ''}">${car.availability}</span>
          </div>
        </div>
        <div class="car-body">
          <div class="car-header-row">
            <div>
              <div class="car-brand">${car.brand}</div>
              <h3 class="car-title">${car.name}</h3>
            </div>
            <div class="car-price">${formatUSD(car.price)}</div>
          </div>
          <div class="car-specs-grid">
            <div class="spec-item">
              <span class="spec-key">Engine</span>
              <span class="spec-val">${car.engine}</span>
            </div>
            <div class="spec-item">
              <span class="spec-key">Transmission</span>
              <span class="spec-val">${car.transmission}</span>
            </div>
            <div class="spec-item">
              <span class="spec-key">Fuel Type</span>
              <span class="spec-val">${car.fuel}</span>
            </div>
            <div class="spec-item">
              <span class="spec-key">Mileage</span>
              <span class="spec-val">${car.mileage}</span>
            </div>
          </div>
          <div class="car-actions">
            <a href="${detailsUrl}" class="btn btn-silver btn-sm">View Details</a>
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
          </div>
        </div>
      </article>
    `;
  }

  // Scroll-reveal observer
  let revealObserver = null;
  function observeReveals() {
    const items = document.querySelectorAll('.reveal:not(.visible)');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
    }

    items.forEach((el) => revealObserver.observe(el));
  }

  // Header scroll state, mobile navigation & back-to-top
  function initNavigation() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const backTop = document.getElementById('back-to-top');

    if (toggle && navLinks) {
      toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          navLinks.classList.remove('open');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (header) header.classList.toggle('scrolled', y > 24);
        if (backTop) backTop.classList.toggle('visible', y > 420);
      },
      { passive: true }
    );

    if (backTop) {
      backTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Homepage Featured Grid
  function initHomepageFeatured() {
    const featuredGrid = document.getElementById('featured-cars-grid');
    if (!featuredGrid) return;

    const featuredCars = CARS.filter((c) => c.featured).slice(0, 6);
    featuredGrid.innerHTML = featuredCars.map(createCarCardHTML).join('');
    observeReveals();
  }

  // Our Cars Catalog Page (Search, Brand Filter, Price Filter, Sort)
  function initCarsCatalog() {
    const grid = document.getElementById('catalog-cars-grid');
    if (!grid) return;

    const searchInput = document.getElementById('search-input');
    const brandSelect = document.getElementById('brand-filter');
    const priceSelect = document.getElementById('price-filter');
    const sortSelect = document.getElementById('sort-filter');
    const resetBtn = document.getElementById('reset-filters');
    const countLabel = document.getElementById('results-count');
    const pillsWrap = document.getElementById('brand-pills');

    const uniqueBrands = ['All', ...new Set(CARS.map((c) => c.brand))];
    if (brandSelect) {
      brandSelect.innerHTML = uniqueBrands
        .map((b) => `<option value="${b === 'All' ? '' : b}">${b === 'All' ? 'All Brands' : b}</option>`)
        .join('');
    }
    if (pillsWrap) {
      pillsWrap.innerHTML = uniqueBrands
        .map(
          (b, idx) =>
            `<button type="button" class="brand-pill ${idx === 0 ? 'active' : ''}" data-brand="${
              b === 'All' ? '' : b
            }">${b}</button>`
        )
        .join('');
    }

    function applyFilters() {
      const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const brand = brandSelect ? brandSelect.value : '';
      const priceRange = priceSelect ? priceSelect.value : 'all';
      const sortBy = sortSelect ? sortSelect.value : 'default';

      let filtered = CARS.filter((car) => {
        const matchesQuery =
          !query ||
          car.name.toLowerCase().includes(query) ||
          car.brand.toLowerCase().includes(query) ||
          car.model.toLowerCase().includes(query) ||
          car.fuel.toLowerCase().includes(query);

        const matchesBrand = !brand || car.brand === brand;

        let matchesPrice = true;
        if (priceRange === 'under-75') matchesPrice = car.price < 75000;
        else if (priceRange === '75-120') matchesPrice = car.price >= 75000 && car.price <= 120000;
        else if (priceRange === '120-200') matchesPrice = car.price > 120000 && car.price <= 200000;
        else if (priceRange === 'above-200') matchesPrice = car.price > 200000;

        return matchesQuery && matchesBrand && matchesPrice;
      });

      if (sortBy === 'price-asc') filtered = [...filtered].sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') filtered = [...filtered].sort((a, b) => b.price - a.price);
      else if (sortBy === 'year-desc') filtered = [...filtered].sort((a, b) => b.year - a.year);

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${CARS.length} luxury vehicles`;
      }

      if (!filtered.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3 class="section-title" style="font-size:1.5rem; margin-bottom:10px;">No Matching Vehicles Found</h3>
            <p style="color:var(--silver-mid); margin-bottom:20px;">Try clearing your search term or adjusting the price filter to explore our full Nairobi showroom collection.</p>
            <button type="button" class="btn btn-silver btn-sm" id="empty-reset-btn">Reset All Filters</button>
          </div>
        `;
        const emptyReset = document.getElementById('empty-reset-btn');
        if (emptyReset) emptyReset.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = filtered.map(createCarCardHTML).join('');
      observeReveals();
    }

    function syncBrandPills(activeBrand) {
      if (!pillsWrap) return;
      pillsWrap.querySelectorAll('.brand-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.brand === activeBrand);
      });
    }

    function resetAll() {
      if (searchInput) searchInput.value = '';
      if (brandSelect) brandSelect.value = '';
      if (priceSelect) priceSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'default';
      syncBrandPills('');
      applyFilters();
    }

    // Check URL query param ?search=... or ?brand=...
    const params = new URLSearchParams(window.location.search);
    if (params.get('search') && searchInput) {
      searchInput.value = params.get('search');
    }
    if (params.get('brand') && brandSelect) {
      brandSelect.value = params.get('brand');
      syncBrandPills(params.get('brand'));
    }

    if (searchInput) searchInput.addEventListener('input', applyFilters);
    if (brandSelect) {
      brandSelect.addEventListener('change', () => {
        syncBrandPills(brandSelect.value);
        applyFilters();
      });
    }
    if (priceSelect) priceSelect.addEventListener('change', applyFilters);
    if (sortSelect) sortSelect.addEventListener('change', applyFilters);
    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    if (pillsWrap) {
      pillsWrap.addEventListener('click', (e) => {
        const pill = e.target.closest('.brand-pill');
        if (!pill) return;
        const val = pill.dataset.brand || '';
        if (brandSelect) brandSelect.value = val;
        syncBrandPills(val);
        applyFilters();
      });
    }

    applyFilters();
  }

  // Individual Car Details Page
  function initCarDetails() {
    const container = document.getElementById('car-details-container');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const car = CARS.find((c) => c.id === idParam) || CARS.find((c) => c.id === 'rolls-royce-cullinan') || CARS[0];

    document.title = `${car.name} (${car.year}) | ${DEALERSHIP.name}`;
    const crumbName = document.getElementById('details-crumb-name');
    if (crumbName) crumbName.textContent = car.name;

    const waUrl = buildWhatsAppUrl(car);
    const mailSubject = encodeURIComponent(`Inquiry: ${car.year} ${car.name} (${formatUSD(car.price)})`);
    const mailBody = encodeURIComponent(
      `Hello SILVER ANU,\n\nI would like more details and to schedule a viewing for the ${car.year} ${car.name} (${car.model}) priced at ${formatUSD(car.price)}.\n\nThank you.`
    );
    const mailUrl = `mailto:${DEALERSHIP.email}?subject=${mailSubject}&body=${mailBody}`;

    container.innerHTML = `
      <div class="details-layout">
        <div>
          <div class="details-gallery reveal visible">
            <div class="details-main-image">
              <img src="${assetPath(car.image)}" alt="${car.year} ${car.name}">
              <div class="car-badges">
                <span class="badge-year">${car.year} Model</span>
                <span class="badge-availability ${car.availability !== 'Available' ? 'limited' : ''}">${car.availability}</span>
              </div>
            </div>
          </div>

          <div class="luxury-card reveal visible" style="margin-top:24px;">
            <span class="eyebrow">Vehicle Overview</span>
            <h3>Craftsmanship & Pedigree</h3>
            <p style="margin-bottom:18px;">${car.description}</p>
            <ul class="details-highlights">
              ${car.highlights.map((h) => `<li>${h}</li>`).join('')}
            </ul>
          </div>
        </div>

        <aside class="details-summary-card reveal visible">
          <div class="car-brand">${car.brand} • ${car.year}</div>
          <h1 class="page-title" style="font-size:2.1rem; margin-bottom:6px;">${car.name}</h1>
          <p style="color:var(--silver-mid);">${car.model}</p>

          <div class="details-price-box">
            <div>
              <div class="spec-key">Showroom Price (USD)</div>
              <div class="details-price-amount silver-text">${formatUSD(car.price)}</div>
            </div>
            <span class="badge-availability ${car.availability !== 'Available' ? 'limited' : ''}">${car.availability}</span>
          </div>

          <div class="specs-table">
            <div class="specs-cell">
              <div class="spec-key">Model Year</div>
              <div class="spec-val">${car.year}</div>
            </div>
            <div class="specs-cell">
              <div class="spec-key">Engine Type</div>
              <div class="spec-val">${car.engine}</div>
            </div>
            <div class="specs-cell">
              <div class="spec-key">Transmission</div>
              <div class="spec-val">${car.transmission}</div>
            </div>
            <div class="specs-cell">
              <div class="spec-key">Fuel Type</div>
              <div class="spec-val">${car.fuel}</div>
            </div>
            <div class="specs-cell">
              <div class="spec-key">Mileage</div>
              <div class="spec-val">${car.mileage}</div>
            </div>
            <div class="specs-cell">
              <div class="spec-key">Location</div>
              <div class="spec-val">Nasra Garden, Nairobi</div>
            </div>
          </div>

          <div class="details-cta-stack">
            <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
              Chat on WhatsApp About This Car
            </a>
            <div class="details-cta-row">
              <a href="${DEALERSHIP.phoneHref}" class="btn btn-silver">Call Us: ${DEALERSHIP.phoneDisplay}</a>
              <a href="${mailUrl}" class="btn btn-outline">Send Us an Email</a>
            </div>
            <a href="${pagePath('contact.html')}#location-map" class="btn btn-outline">Find Our Location</a>
          </div>

          <div style="margin-top:24px; padding-top:18px; border-top:1px solid var(--silver-border);">
            <label for="quick-car-switcher" class="filter-label" style="display:block; margin-bottom:8px;">Switch Vehicle</label>
            <select id="quick-car-switcher" class="select-control">
              ${CARS.map(
                (c) => `<option value="${c.id}" ${c.id === car.id ? 'selected' : ''}>${c.name} — ${formatUSD(c.price)}</option>`
              ).join('')}
            </select>
          </div>
        </aside>
      </div>
    `;

    const switcher = document.getElementById('quick-car-switcher');
    if (switcher) {
      switcher.addEventListener('change', () => {
        window.location.href = `${pagePath('car-details.html')}?id=${encodeURIComponent(switcher.value)}`;
      });
    }

    const relatedGrid = document.getElementById('related-cars-grid');
    if (relatedGrid) {
      const related = CARS.filter((c) => c.id !== car.id).slice(0, 3);
      relatedGrid.innerHTML = related.map(createCarCardHTML).join('');
    }

    observeReveals();
  }

  // Contact Form Handler
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const vehicleSelect = document.getElementById('contact-vehicle');
    if (vehicleSelect && vehicleSelect.options.length <= 1) {
      CARS.forEach((car) => {
        const opt = document.createElement('option');
        opt.value = `${car.name} (${formatUSD(car.price)})`;
        opt.textContent = `${car.name} — ${formatUSD(car.price)}`;
        vehicleSelect.appendChild(opt);
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('contact-name')?.value || '').trim();
      const phone = (document.getElementById('contact-phone')?.value || '').trim();
      const email = (document.getElementById('contact-email')?.value || '').trim();
      const vehicle = (document.getElementById('contact-vehicle')?.value || 'General Luxury Inquiry').trim();
      const message = (document.getElementById('contact-message')?.value || '').trim();
      const feedback = document.getElementById('form-feedback');

      if (!name || !phone || !message) {
        if (feedback) {
          feedback.textContent = 'Please complete your name, phone number, and message before submitting.';
          feedback.style.borderColor = 'rgba(251, 191, 36, 0.5)';
          feedback.style.color = '#fde68a';
          feedback.classList.add('show');
        }
        return;
      }

      if (feedback) {
        const waMsg = encodeURIComponent(
          `Hello SILVER ANU, my name is ${name} (${phone}${email ? ', ' + email : ''}). Vehicle of interest: ${vehicle}. Message: ${message}`
        );
        feedback.innerHTML = `
          Thank you, <strong>${name}</strong>. Your inquiry for <strong>${vehicle}</strong> has been prepared for our Nairobi Concierge team.
          <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:10px;">
            <a href="https://wa.me/${DEALERSHIP.whatsappNumber}?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Send Directly via WhatsApp</a>
            <a href="mailto:${DEALERSHIP.email}?subject=${encodeURIComponent('SILVER ANU Inquiry: ' + vehicle)}&body=${waMsg}" class="btn btn-outline btn-sm">Open in Email Client</a>
          </div>
        `;
        feedback.style.borderColor = 'rgba(74, 222, 128, 0.45)';
        feedback.style.color = '#a7f3d0';
        feedback.classList.add('show');
      }

      form.reset();
    });
  }

  // Homepage Quick Search Bar
  function initHeroQuickSearch() {
    const quickForm = document.getElementById('hero-quick-search');
    if (!quickForm) return;
    quickForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (document.getElementById('hero-search-input')?.value || '').trim();
      const target = pagePath('cars.html') + (q ? `?search=${encodeURIComponent(q)}` : '');
      window.location.href = target;
    });
  }

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initHomepageFeatured();
    initCarsCatalog();
    initCarDetails();
    initContactForm();
    initHeroQuickSearch();
    observeReveals();
  });

  // Expose catalog for inspection if needed
  window.SILVER_ANU = { DEALERSHIP, CARS, formatUSD };
})();
