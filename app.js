// ============== SaparX — APP.JS ==============

let currentPage = 'home';
let currentTourId = null;
let filteredTours = [...TOURS];
let currentPage_tours = 1;
const TOURS_PER_PAGE = 6;

// ---- ROUTER ----
function navigate(page, tourId = null) {
    currentPage = page;
    currentTourId = tourId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    render();
    updateNavActive(page);
    return false;
}

function updateNavActive(page) {
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.dataset.page === page);
    });
}

function render() {
    const app = document.getElementById('app');
    app.innerHTML = '';
    switch (currentPage) {
        case 'home':
            app.innerHTML = renderHome();
            break;
        case 'tours':
            app.innerHTML = renderTours();
            break;
        case 'tour-detail':
            app.innerHTML = renderTourDetail(currentTourId);
            break;
        case 'booking':
            app.innerHTML = renderBooking(currentTourId);
            break;
        case 'about':
            app.innerHTML = renderAbout();
            break;
        case 'contact':
            app.innerHTML = renderContact();
            break;
        case 'buy':
            app.innerHTML = renderBuy();
    }
    attachEvents();
}

// ---- HOME PAGE ----
function renderHome() {
    const featured = TOURS.slice(0, 6);
    const vip = TOURS.filter(t => t.tag === 'VIP' || t.category === 'luxury').slice(0, 3);

    return `
  <section class="hero">
    <div class="hero-bg">
      <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1800&q=80" alt="hero" />
      <div class="hero-overlay"></div>
    </div>
    <div class="hero-content">
      <div class="hero-eyebrow">Premium Travel Experience</div>
      <h1 class="hero-title">Әлемді бізбен<br/><em>бірге ашыңыз</em></h1>
      <p class="hero-sub">Қазақстаннан 50+ елге — люкс туристік сапарлар. SaparX сізге дүниенің ең тамаша бұрыштарын ашады.</p>
      <div class="hero-btns">
        <button class="btn-primary" onclick="navigate('tours')">Турларды қарау</button>
        <button class="btn-ghost" onclick="navigate('contact')">Тегін кеңес алу</button>
      </div>
      <div class="hero-stats">
        <div class="stat"><strong>50+</strong><span>Ел</span></div>
        <div class="stat-div"></div>
        <div class="stat"><strong>12К+</strong><span>Клиент</span></div>
        <div class="stat-div"></div>
        <div class="stat"><strong>98%</strong><span>Қанағат</span></div>
      </div>
    </div>
    <div class="hero-scroll">
      <div class="scroll-line"></div>
      <span>Төмен</span>
    </div>
  </section>

  <section class="section-why">
    <div class="container">
      <div class="section-label">Неліктен SaparX?</div>
      <h2 class="section-title">Сапар ұйымдастырудағы <em>стандартты өзгерттік</em></h2>
      <div class="why-grid">
        <div class="why-card">
          <div class="why-icon">✦</div>
          <h3>VIP Сервис</h3>
          <p>24/7 жеке менеджер, аэропорт трансфері, тілмаш — бәрі бірге</p>
        </div>
        <div class="why-card">
          <div class="why-icon">◈</div>
          <h3>Ерекше бағалар</h3>
          <p>Тікелей серіктестік — аралық делдалсыз ең жақсы бағамен</p>
        </div>
        <div class="why-card">
          <div class="why-icon">❋</div>
          <h3>Тәжірибелі гидтер</h3>
          <p>12+ тілде сөйлейтін, сертификатталған жергілікті гидтер</p>
        </div>
        <div class="why-card">
          <div class="why-icon">◉</div>
          <h3>Таңдаулы отельдер</h3>
          <p>Тек 4★ және 5★ қонақ үйлер — сапа кепілдігімізбен</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section-tours">
    <div class="container">
      <div class="section-label">Танымал бағыттар</div>
      <h2 class="section-title">Клиенттер <em>сүйетін</em> турлар</h2>
      <div class="tours-grid">
        ${featured.map(t => renderTourCard(t)).join('')}
      </div>
      <div class="section-cta">
        <button class="btn-primary" onclick="navigate('tours')">Барлық турларды қарау →</button>
      </div>
    </div>
  </section>

  <section class="section-vip">
    <div class="vip-bg">
      <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=80" alt="vip" />
      <div class="vip-overlay"></div>
    </div>
    <div class="container vip-inner">
      <div class="vip-label">Ерекше таңдау</div>
      <h2 class="vip-title">VIP & Luxury<br/>Турлар</h2>
      <p class="vip-sub">Арнайы жеке яхталар, жеке вилалар және private jet сапарлары. Нағыз люкс — осы.</p>
      <div class="vip-cards">
        ${vip.map(t => `
          <div class="vip-card" onclick="navigate('tour-detail', ${t.id})">
            <div class="vip-card-img" style="background-image:url(${t.image})"></div>
            <div class="vip-card-body">
              <span class="vip-card-country">${t.country}</span>
              <h3>${t.name}</h3>
              <div class="vip-price">бастап ${t.price.toLocaleString('ru')} ₸</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <section class="section-gallery">
    <div class="container">
      <div class="section-label">Фотогалерея</div>
      <h2 class="section-title">Бізбен <em>болған</em> сәттер</h2>
      <div class="gallery-grid">
        ${GALLERY_IMAGES.map((img, i) => `
          <div class="gallery-item ${i===0||i===5?'gallery-wide':''}">
            <img src="${img.src}" alt="${img.caption}" loading="lazy" />
            <div class="gallery-cap">${img.caption}</div>
          </div>
        `).join('')}
      </div>
    </div>
  </section>

  <section class="section-reviews">
    <div class="container">
      <div class="section-label">Клиент пікірлері</div>
      <h2 class="section-title">12,000+ <em>риза клиент</em></h2>
      <div class="reviews-slider" id="reviewsSlider">
        ${REVIEWS.map(r => `
          <div class="review-card">
            <div class="review-stars">${'★'.repeat(r.rating)}</div>
            <p class="review-text">"${r.text}"</p>
            <div class="review-user">
              <img src="${r.avatar}" alt="${r.name}" />
              <div>
                <strong>${r.name}</strong>
                <span>${r.city} · ${r.tour}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
      <div class="slider-dots" id="sliderDots"></div>
    </div>
  </section>
  `;
}

// ---- TOURS PAGE ----
function renderTours() {
  currentPage_tours = 1;
  filteredTours = [...TOURS];

  return `
  <div class="page-hero-small" style="background-image:url(https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1400&q=80)">
    <div class="page-hero-overlay"></div>
    <div class="page-hero-content">
      <div class="section-label">Barлық бағыттар</div>
      <h1>Турлар каталогы</h1>
    </div>
  </div>

  <div class="tours-page container">
    <aside class="tours-filters" id="filtersPanel">
      <div class="filter-header">
        <h3>Сүзгі</h3>
        <button class="filter-reset" onclick="resetFilters()">Тазалау</button>
      </div>

      <div class="filter-group">
        <label>🔍 Іздеу</label>
        <input type="text" id="searchInput" placeholder="Тур атауы, ел..." oninput="applyFilters()" class="filter-input" />
      </div>

      <div class="filter-group">
        <label>🌍 Континент</label>
        <div class="filter-chips" id="continentFilter">
          <button class="chip active" onclick="setContinentFilter(this,'all')">Барлығы</button>
          <button class="chip" onclick="setContinentFilter(this,'europe')">Еуропа</button>
          <button class="chip" onclick="setContinentFilter(this,'asia')">Азия</button>
          <button class="chip" onclick="setContinentFilter(this,'middleeast')">Таяу Шығыс</button>
          <button class="chip" onclick="setContinentFilter(this,'america')">Америка</button>
          <button class="chip" onclick="setContinentFilter(this,'africa')">Африка</button>
          <button class="chip" onclick="setContinentFilter(this,'kazakhstan')">Қазақстан</button>
        </div>
      </div>

      <div class="filter-group">
        <label>💰 Максималды баға: <strong id="priceLabel">750 000 ₸</strong></label>
        <input type="range" id="priceRange" min="100000" max="750000" step="10000" value="750000" oninput="updatePriceLabel(this); applyFilters()" class="range-input" />
      </div>

      <div class="filter-group">
        <label>⭐ Минималды рейтинг</label>
        <div class="filter-chips">
          <button class="chip active" onclick="setRatingFilter(this, 0)">Барлығы</button>
          <button class="chip" onclick="setRatingFilter(this, 4.5)">4.5+</button>
          <button class="chip" onclick="setRatingFilter(this, 4.8)">4.8+</button>
          <button class="chip" onclick="setRatingFilter(this, 5.0)">5.0</button>
        </div>
      </div>

      <div class="filter-group">
        <label>🏷️ Категория</label>
        <div class="filter-chips">
          <button class="chip active" onclick="setCategoryFilter(this,'all')">Барлығы</button>
          <button class="chip" onclick="setCategoryFilter(this,'luxury')">Luxury</button>
          <button class="chip" onclick="setCategoryFilter(this,'cultural')">Мәдени</button>
          <button class="chip" onclick="setCategoryFilter(this,'nature')">Табиғат</button>
          <button class="chip" onclick="setCategoryFilter(this,'city')">Қала</button>
        </div>
      </div>
    </aside>

    <div class="tours-main">
      <div class="tours-top-bar">
        <span id="toursCount">${TOURS.length} тур табылды</span>
        <select id="sortSelect" onchange="applyFilters()" class="sort-select">
          <option value="default">Сұрыптау</option>
          <option value="price-asc">Баға: арзаннан</option>
          <option value="price-desc">Баға: қымбаттан</option>
          <option value="rating">Рейтинг бойынша</option>
        </select>
      </div>
      <div class="tours-grid" id="toursGrid">
        ${renderTourCards(filteredTours.slice(0, TOURS_PER_PAGE))}
      </div>
      <div class="pagination" id="pagination">
        ${renderPagination()}
      </div>
    </div>
  </div>
  `;
}

let continentFilter = 'all';
let ratingFilter = 0;
let categoryFilter = 'all';

function setContinentFilter(el, val) {
  continentFilter = val;
  el.closest('.filter-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

function setRatingFilter(el, val) {
  ratingFilter = val;
  el.closest('.filter-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

function setCategoryFilter(el, val) {
  categoryFilter = val;
  el.closest('.filter-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  applyFilters();
}

function updatePriceLabel(el) {
  document.getElementById('priceLabel').textContent = parseInt(el.value).toLocaleString('ru') + ' ₸';
}

function applyFilters() {
  const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const maxPrice = parseInt(document.getElementById('priceRange')?.value || 750000);
  const sort = document.getElementById('sortSelect')?.value || 'default';

  filteredTours = TOURS.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search) || t.country.toLowerCase().includes(search);
    const matchContinent = continentFilter === 'all' || t.continent === continentFilter;
    const matchPrice = t.price <= maxPrice;
    const matchRating = t.rating >= ratingFilter;
    const matchCat = categoryFilter === 'all' || t.category === categoryFilter;
    return matchSearch && matchContinent && matchPrice && matchRating && matchCat;
  });

  if (sort === 'price-asc') filteredTours.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filteredTours.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filteredTours.sort((a, b) => b.rating - a.rating);

  currentPage_tours = 1;
  document.getElementById('toursCount').textContent = filteredTours.length + ' тур табылды';
  document.getElementById('toursGrid').innerHTML = renderTourCards(filteredTours.slice(0, TOURS_PER_PAGE));
  document.getElementById('pagination').innerHTML = renderPagination();
}

function resetFilters() {
  continentFilter = 'all'; ratingFilter = 0; categoryFilter = 'all';
  document.querySelectorAll('.filter-chips .chip').forEach(c => {
    c.classList.toggle('active', c.textContent.trim() === 'Барлығы');
  });
  document.getElementById('searchInput').value = '';
  document.getElementById('priceRange').value = 750000;
  document.getElementById('priceLabel').textContent = '750 000 ₸';
  document.getElementById('sortSelect').value = 'default';
  filteredTours = [...TOURS];
  currentPage_tours = 1;
  document.getElementById('toursCount').textContent = TOURS.length + ' тур табылды';
  document.getElementById('toursGrid').innerHTML = renderTourCards(filteredTours.slice(0, TOURS_PER_PAGE));
  document.getElementById('pagination').innerHTML = renderPagination();
}

function renderPagination() {
  const total = Math.ceil(filteredTours.length / TOURS_PER_PAGE);
  if (total <= 1) return '';
  let html = '';
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn ${i===currentPage_tours?'active':''}" onclick="goToPage(${i})">${i}</button>`;
  }
  return html;
}

function goToPage(n) {
  currentPage_tours = n;
  const start = (n - 1) * TOURS_PER_PAGE;
  document.getElementById('toursGrid').innerHTML = renderTourCards(filteredTours.slice(start, start + TOURS_PER_PAGE));
  document.getElementById('pagination').innerHTML = renderPagination();
  window.scrollTo({ top: 300, behavior: 'smooth' });
}

function renderTourCards(tours) {
  if (tours.length === 0) return '<div class="no-results">Тур табылмады. Сүзгіні өзгертіп көріңіз.</div>';
  return tours.map(t => renderTourCard(t)).join('');
}

function renderTourCard(t) {
  return `
  <div class="tour-card" onclick="navigate('tour-detail', ${t.id})">
    <div class="tour-card-img">
      <img src="${t.image}" alt="${t.name}" loading="lazy" />
      <div class="tour-card-tag">${t.tag}</div>
      <div class="tour-card-rating">★ ${t.rating}</div>
    </div>
    <div class="tour-card-body">
      <div class="tour-card-country">${t.country} · ${t.duration}</div>
      <h3 class="tour-card-name">${t.name}</h3>
      <p class="tour-card-desc">${t.description.substring(0,90)}...</p>
      <div class="tour-card-footer">
        <div class="tour-card-price">бастап <strong>${t.price.toLocaleString('ru')} ₸</strong></div>
        <button class="btn-card" onclick="event.stopPropagation(); navigate('tour-detail', ${t.id})">Толығырақ →</button>
      </div>
    </div>
  </div>`;
}

// ---- TOUR DETAIL PAGE ----
function renderTourDetail(id) {
  const t = TOURS.find(x => x.id === id);
  if (!t) return '<div class="container" style="padding:100px 20px">Тур табылмады</div>';

  return `
  <div class="detail-hero">
    <div class="detail-gallery-main">
      <img src="${t.gallery[0]}" alt="${t.name}" id="mainDetailImg" />
      <div class="detail-gallery-thumbs">
        ${t.gallery.map((img, i) => `<img src="${img}" onclick="changeDetailImg('${img}')" class="thumb ${i===0?'active':''}" alt="" />`).join('')}
      </div>
    </div>
  </div>

  <div class="container detail-layout">
    <div class="detail-main">
      <div class="detail-breadcrumb">
        <a href="#" onclick="navigate('home')">Басты</a> → 
        <a href="#" onclick="navigate('tours')">Турлар</a> → 
        <span>${t.name}</span>
      </div>
      <div class="detail-header">
        <div>
          <div class="detail-country">${t.country}</div>
          <h1 class="detail-title">${t.name}</h1>
        </div>
        <div class="detail-rating-box">
          <div class="detail-stars">★ ${t.rating}</div>
          <div class="detail-reviews">${t.reviews} пікір</div>
        </div>
      </div>
      <p class="detail-desc">${t.description}</p>

      <div class="detail-info-row">
        <div class="info-chip">📅 ${t.duration}</div>
        <div class="info-chip">👥 ${t.groupSize}</div>
        <div class="info-chip">🏷️ ${t.tag}</div>
        <div class="info-chip">🌍 ${t.country}</div>
      </div>

      <div class="detail-includes">
        <h3>Бағаға кіреді</h3>
        <div class="includes-list">
          ${t.includes.map(inc => `<div class="include-item">✓ ${inc}</div>`).join('')}
        </div>
      </div>

      <div class="detail-program">
        <h3>Тур бағдарламасы</h3>
        ${t.program.map(day => `
          <div class="program-day">
            <div class="day-num">${day.day}</div>
            <div class="day-content">
              <strong>${day.title}</strong>
              <p>${day.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="detail-hotel">
        <h3>Тұру</h3>
        <div class="hotel-card">
          <div class="hotel-img" style="background-image:url(${t.hotel.image})"></div>
          <div class="hotel-info">
            <div class="hotel-stars">${'★'.repeat(t.hotel.stars)}</div>
            <h4>${t.hotel.name}</h4>
            <p>${t.hotel.stars}★ люкс класс қонақ үй</p>
          </div>
        </div>
      </div>
    </div>

    <aside class="detail-sidebar">
      <div class="booking-widget">
        <div class="booking-price">бастап<br/><strong>${t.price.toLocaleString('ru')} ₸</strong><small>/адам</small></div>
        <div class="booking-info">
          <div>📅 ${t.duration}</div>
          <div>👥 ${t.groupSize}</div>
          <div>★ ${t.rating} (${t.reviews} пікір)</div>
        </div>
        <button class="btn-book" onclick="navigate('booking', ${t.id})">Қазір броньдау</button>
        <button class="btn-consult" onclick="navigate('contact')">Сұрақ қою</button>
        <div class="booking-note">✓ Тегін болдырмау (48 сағат)</div>
        <div class="booking-note">✓ Баға кепілдігі</div>
      </div>
    </aside>
  </div>
  `;
}

function changeDetailImg(src) {
  document.getElementById('mainDetailImg').src = src;
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  event.target.classList.add('active');
}

// ---- BOOKING PAGE ----
function renderBooking(id) {
  const t = id ? TOURS.find(x => x.id === id) : null;

  return `
  <div class="booking-page">
    <div class="page-hero-small" style="background-image:url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1400&q=80)">
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content">
        <div class="section-label">Броньдау</div>
        <h1>${t ? t.name : 'Турды броньдау'}</h1>
      </div>
    </div>

    <div class="container booking-layout">
      <div class="booking-form-wrap">
        <div class="form-card">
          <h2>Өтінім толтыру</h2>
          <p class="form-sub">Барлық өрістерді толтырыңыз, менеджер 30 минут ішінде хабарласады</p>
          
          <form id="bookingForm" onsubmit="submitBooking(event)">
            <div class="form-row">
              <div class="form-group">
                <label>Аты-жөніңіз *</label>
                <input type="text" id="fname" placeholder="Мысалы: Айгерім Сейітова" required />
                <span class="field-error" id="fnameErr"></span>
              </div>
              <div class="form-group">
                <label>Телефон нөмірі *</label>
                <input type="tel" id="fphone" placeholder="+7 (___) ___-__-__" required />
                <span class="field-error" id="fphoneErr"></span>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Email *</label>
                <input type="email" id="femail" placeholder="email@mail.com" required />
                <span class="field-error" id="femailErr"></span>
              </div>
              <div class="form-group">
                <label>Адам саны *</label>
                <select id="fpeople" required>
                  <option value="">Таңдаңыз</option>
                  <option value="1">1 адам</option>
                  <option value="2">2 адам</option>
                  <option value="3">3 адам</option>
                  <option value="4">4 адам</option>
                  <option value="5+">5+ адам</option>
                </select>
                <span class="field-error" id="fpeopleErr"></span>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Сапар күні *</label>
                <input type="date" id="fdate" required min="${new Date().toISOString().split('T')[0]}" />
                <span class="field-error" id="fdateErr"></span>
              </div>
              <div class="form-group">
                <label>Тур атауы</label>
                <input type="text" id="ftour" value="${t ? t.name : ''}" placeholder="Тур атауы" />
              </div>
            </div>
            <div class="form-group full">
              <label>Қосымша тілектеріңіз</label>
              <textarea id="fnotes" placeholder="Ерекше тілектер, ескертулер..." rows="4"></textarea>
            </div>
            <div class="form-check">
              <input type="checkbox" id="fagree" required />
              <label for="fagree">Жеке деректерді өңдеуге келісемін *</label>
            </div>
            <button type="submit" class="btn-submit" id="submitBtn">
              <span id="submitText">Өтінімді жіберу</span>
            </button>
          </form>

          <div id="successMsg" class="success-msg" style="display:none">
            <div class="success-icon">✓</div>
            <h3>Өтініміңіз қабылданды!</h3>
            <p>Менеджеріміз <strong>30 минут ішінде</strong> телефон немесе email арқылы хабарласады.</p>
            <button class="btn-primary" onclick="navigate('tours')">Турларды қарау</button>
          </div>
        </div>
      </div>

      <aside class="booking-side">
        ${t ? `
        <div class="booking-summary">
          <div class="bs-img" style="background-image:url(${t.image})"></div>
          <div class="bs-body">
            <h3>${t.name}</h3>
            <div class="bs-row"><span>🌍 Ел</span><strong>${t.country}</strong></div>
            <div class="bs-row"><span>📅 Ұзақтығы</span><strong>${t.duration}</strong></div>
            <div class="bs-row"><span>⭐ Рейтинг</span><strong>${t.rating}/5</strong></div>
            <div class="bs-price">бастап ${t.price.toLocaleString('ru')} ₸</div>
          </div>
        </div>
        ` : ''}
        <div class="side-benefits">
          <h4>Кепілдіктер</h4>
          <div class="benefit">✓ Тегін болдырмау (48 сағат)</div>
          <div class="benefit">✓ Баға кепілдігі</div>
          <div class="benefit">✓ 24/7 қолдау</div>
          <div class="benefit">✓ Жеке менеджер</div>
        </div>
      </aside>
    </div>
  </div>
  `;
}

function submitBooking(e) {
  e.preventDefault();
  let valid = true;

  const fname = document.getElementById('fname').value.trim();
  const fphone = document.getElementById('fphone').value.trim();
  const femail = document.getElementById('femail').value.trim();
  const fpeople = document.getElementById('fpeople').value;
  const fdate = document.getElementById('fdate').value;

  const showErr = (id, msg) => { document.getElementById(id).textContent = msg; valid = false; };
  const clearErr = (id) => { document.getElementById(id).textContent = ''; };

  if (fname.length < 3) showErr('fnameErr', 'Атыңызды енгізіңіз'); else clearErr('fnameErr');
  if (fphone.length < 7) showErr('fphoneErr', 'Телефон нөмірін енгізіңіз'); else clearErr('fphoneErr');
  if (!/\S+@\S+\.\S+/.test(femail)) showErr('femailErr', 'Email дұрыс емес'); else clearErr('femailErr');
  if (!fpeople) showErr('fpeopleErr', 'Адам санын таңдаңыз'); else clearErr('fpeopleErr');
  if (!fdate) showErr('fdateErr', 'Күнді таңдаңыз'); else clearErr('fdateErr');

  if (!valid) return;

  const btn = document.getElementById('submitBtn');
  const txt = document.getElementById('submitText');
  btn.disabled = true;
  txt.textContent = 'Жіберілуде...';

  setTimeout(() => {
    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('successMsg').style.display = 'block';
  }, 1500);
}

// ---- ABOUT PAGE ----
function renderAbout() {
  return `
  <div class="page-hero-small" style="background-image:url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&q=80)">
    <div class="page-hero-overlay"></div>
    <div class="page-hero-content">
      <div class="section-label">Компания туралы</div>
      <h1>SaparX туралы</h1>
    </div>
  </div>

  <div class="about-page container">
    <div class="about-intro">
      <div class="about-text">
        <div class="section-label">Біздің тарихымыз</div>
        <h2>2008 жылдан бері <em>армандарды шындыққа айналдырамыз</em></h2>
        <p>SaparX — Қазақстанның жетекші туристік компаниясы. 2008 жылы Алматыда құрылған компания бүгінде 50+ елге халықаралық туристік қызмет ұсынады.</p>
        <p>Біздің миссиямыз — әр клиенттің армандаған сапарын жеке жоспарлап, ең жоғары деңгейде ұйымдастыру. VIP сервис, тәжірибелі гидтер, таңдаулы отельдер — осы үшін олар бізді таңдайды.</p>
        <div class="about-awards">
          <div class="award">🏆 Қазақстанның үздік тур операторы 2023</div>
          <div class="award">⭐ TripAdvisor Certificate of Excellence</div>
          <div class="award">✈️ IATA акредитациясы</div>
        </div>
      </div>
      <div class="about-img-wrap">
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80" alt="команда" />
      </div>
    </div>

    <div class="about-stats">
      <div class="astat"><strong>17+</strong><span>жыл тәжірибе</span></div>
      <div class="astat"><strong>50+</strong><span>ел</span></div>
      <div class="astat"><strong>12,000+</strong><span>клиент</span></div>
      <div class="astat"><strong>98%</strong><span>қанағат дәрежесі</span></div>
      <div class="astat"><strong>35+</strong><span>гид</span></div>
    </div>

    <div class="team-section">
      <div class="section-label">Команда</div>
      <h2 class="section-title">Біздің <em>мамандар</em></h2>
      <div class="team-grid">
        ${TEAM.map(m => `
          <div class="team-card">
            <img src="${m.img}" alt="${m.name}" />
            <h3>${m.name}</h3>
            <div class="team-role">${m.role}</div>
            <div class="team-bio">${m.bio}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="certs-section">
      <div class="section-label">Сертификаттар</div>
      <h2 class="section-title">Танылған <em>сапа стандарты</em></h2>
      <div class="certs-grid">
        <div class="cert-card"><div class="cert-icon">🏅</div><h4>IATA Member</h4><p>Халықаралық авиация транспорт қауымдастығы мүшесі</p></div>
        <div class="cert-card"><div class="cert-icon">⭐</div><h4>TripAdvisor Excellence</h4><p>Consecutive 5-жылдық Excellence сертификаты</p></div>
        <div class="cert-card"><div class="cert-icon">🔒</div><h4>ISO 9001:2015</h4><p>Сапа менеджменті жүйесінің халықаралық стандарты</p></div>
        <div class="cert-card"><div class="cert-icon">🌍</div><h4>UNWTO Partner</h4><p>Дүниежүзілік туризм ұйымының ресми серіктесі</p></div>
      </div>
    </div>
  </div>
  `;
}

// ---- CONTACT PAGE ----
function renderContact() {
  return `
  <div class="page-hero-small" style="background-image:url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1400&q=80)">
    <div class="page-hero-overlay"></div>
    <div class="page-hero-content">
      <div class="section-label">Хабарласыңыз</div>
      <h1>Байланыс</h1>
    </div>
  </div>

  <div class="contact-page container">
    <div class="contact-layout">
      <div class="contact-info">
        <h2>Бізге хабарласыңыз</h2>
        <p>Кез-келген сұраққа тегін кеңес беруге дайынбыз</p>
        <div class="contact-cards">
          <div class="contact-card">
            <div class="cc-icon">📍</div>
            <h4>Мекенжай</h4>
            <p>Қарағанды қаласы, Майқұдық ауданы <br/>Офис 15, 3-қабат</p>
          </div>
          <div class="contact-card">
            <div class="cc-icon">📞</div>
            <h4>Телефон</h4>
            <p><a href="tel:+77273000000">+7 (727) 300-00-00</a><br/><a href="tel:+77017000000">+7 (701) 700-00-00</a></p>
          </div>
          <div class="contact-card">
            <div class="cc-icon">✉️</div>
            <h4>Email</h4>
            <p><a href="mailto:info@SaparX.kz">info@SaparX.kz</a><br/><a href="mailto:vip@SaparX.kz">vip@SaparX.kz</a></p>
          </div>
          <div class="contact-card">
            <div class="cc-icon">🕐</div>
            <h4>Жұмыс уақыты</h4>
            <p>Дүйсенбі–Жұма: 9:00–19:00<br/>Сенбі: 10:00–17:00 <br>Жексенбі: демалыс</br></p>
          </div>
        </div>
        <div class="messenger-btns">
          <a href="https://wa.me/77009787363" target="_blank" class="msg-btn whatsapp">
            <span>📱</span> WhatsApp
          </a>
          <a href="https://t.me/letmestaywithu" target="_blank" class="msg-btn telegram">
            <span>✈</span> Telegram
          </a>
          <a href="https://instagram.com/_stfu.bro" target="_blank" class="msg-btn instagram">
            <span>📷</span> Instagram
          </a>
        </div>
      </div>

      <div class="contact-form-wrap">
        <div class="form-card">
          <h2>Хабарлама жіберу</h2>
          <form id="contactForm" onsubmit="submitContact(event)">
            <div class="form-group">
              <label>Атыңыз *</label>
              <input type="text" id="cname" placeholder="Атыңыз" required />
            </div>
            <div class="form-group">
              <label>Телефон / Email *</label>
              <input type="text" id="ccontact" placeholder="+7 немесе email" required />
            </div>
            <div class="form-group">
              <label>Тема</label>
              <select id="csubject">
                <option>Тур туралы сұрақ</option>
                <option>VIP тур сұрату</option>
                <option>Баға сұрату</option>
                <option>Топтық саяхат</option>
                <option>Басқа</option>
              </select>
            </div>
            <div class="form-group">
              <label>Хабарлама *</label>
              <textarea id="cmsg" placeholder="Сұрағыңызды жазыңыз..." rows="5" required></textarea>
            </div>
            <button type="submit" class="btn-submit" id="cSubmitBtn">Жіберу</button>
          </form>
          <div id="cSuccessMsg" class="success-msg" style="display:none">
            <div class="success-icon">✓</div>
            <h3>Хабарлама жіберілді!</h3>
            <p>Жақын арада сізбен байланысамыз.</p>
          </div>
        </div>

        <div class="map-wrap">
          <iframe 
            src="https://www.google.com/maps?q=Майкудук%20Караганда%20Казахстан&output=embed"
            width="100%" height="300" style="border:0; border-radius:12px" allowfullscreen loading="lazy">
          </iframe>
        </div>
      </div>
    </div>
  </div>
  `;
}

function submitContact(e) {
  e.preventDefault();
  const btn = document.getElementById('cSubmitBtn');
  btn.textContent = 'Жіберілуде...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('cSuccessMsg').style.display = 'block';
  }, 1200);
}

// ---- BUY PAGE ----
function renderBuy() {
  return `
  <div class="page-hero-small" style="background-image:url(https://png.pngtree.com/background/20210709/original/pngtree-japan-tourism-pink-hand-painted-picture-image_925012.jpg)">
    <div class="page-hero-overlay"></div>
    <div class="page-hero-content">
      <div class="section-label">Онлайн төлем ақы</div>
      <h1>Тур сатып алу</h1>
    </div>
  </div>

  <div class="buy-page container">
    <div class="buy-layout">
      <div class="buy-info">
        <h2></h2>
        <h2>⠀</h2>
        <p></p>
        </div>
      </div>

      <div class="buy-form-wrap">
        <div class="form-card">
          <h2>Карта номерін енгізіңіз</h2>
          <form id="contactForm" onsubmit="submitContact(event)">
            <div class="form-group">
              
              <input type="text" id="cname" placeholder="XXXX XXXX XXXX XXXX" required />
            </div>
            <div class="form-group">
              <label>мм/гг</label>
              <input type="text" id="ccontact" placeholder="мм/гг" required />
            </div>
            <div class="form-group">
              <label>Код CVV/CVC</label>
              <input type="text" id="ccontact" placeholder="cvv/cvc" required />
            </div>
            <div class="form-group">
              <label>Карта иесінің аты</label>
              <input type="text" id="ccontact" placeholder="AIGUL BEISEMBINA" required />
            </div>
            <div class="form-group">
              <label>Турлар</label>
              <select id="csubject">
                <option>Париж — Сүйіспеншілік қаласы</option>
                <option>Токио — Болашақ мен дәстүр</option>
                <option>Мальдив аралдары</option>
                <option>Дубай — Сән мен заманауилық</option>
                <option>Рим — Мәңгілік қала</option>
                <option>Бали — Тропикалық рай</option>
                <option>Барселона — Гауди қаласы</option>
                <option>Алтай тауы — Ұлы қазақ табиғаты</option>
                <option>Сантурини — Грекия жауһары</option>
                <option>Нью-Йорк — Армандар қаласы</option>
                <option>Сафари Кения</option>
                <option>Швейцария Альптері</option>
              </select>
            </div>
            <div class="buy-info">
            <h2></h2>
            <h2>⠀</h2>
            <p></p>
            </div>
            <div class="form-group">
              <label>Хабарлама почтасы</label>
              <input type="text" id="ccontact" placeholder="Электронды пошта" required /></textarea>
            </div>
            <div class="buy-info">
            <h2></h2>
            <h2>⠀</h2>
            <p></p>
            </div>
            <button type="submit" class="btn-submit" id="cSubmitBtn">Төлеу</button>
          </form>
          <div id="cSuccessMsg" class="success-msg" style="display:none">
            <div class="success-icon">✓</div>
            <p>Төлем қабылданды!</p>
            <h3 id="ticketCode">#AT-9745</h3>
            <p>Сіздің онлайн билет кодыңыз!</p>
          </div>
        </div>
        <div class="buy-info">
        <h2></h2>
        <h2>⠀</h2>
        <p></p>
        </div>
        <div class="messenger-btns">
        <a href="https://wa.me/77009787363" target="_blank" class="msg-btn whatsapp">
          <span>📱</span> WhatsApp
        </a>
        <a href="https://t.me/letmestaywithu" target="_blank" class="msg-btn telegram">
          <span>✈</span> Telegram
        </a>
        <a href="https://instagram.com/_stfu.bro" target="_blank" class="msg-btn instagram">
          <span>📷</span> Instagram
        </a>
        
      </div>
    </div>
  </div>
  `;
}

function submitContact(e) {
  e.preventDefault();

  const btn = document.getElementById('cSubmitBtn');
  btn.textContent = 'Өңделуде...';
  btn.disabled = true;

  setTimeout(() => {

    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('cSuccessMsg').style.display = 'block';

    // 🎲 генерация кода
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    let code = '#';

    // 2 случайные буквы
    for (let i = 0; i < 2; i++) {
      code += letters[Math.floor(Math.random() * letters.length)];
    }

    code += '-';

    // 4 случайные цифры
    for (let i = 0; i < 4; i++) {
      code += Math.floor(Math.random() * 10);
    }

    document.getElementById('ticketCode').textContent = code;

  }, 1200);
}

// ---- ATTACH EVENTS ----
function attachEvents() {
  // Review slider
  const slider = document.getElementById('reviewsSlider');
  const dotsContainer = document.getElementById('sliderDots');
  if (slider && dotsContainer) {
    let activeSlide = 0;
    const cards = slider.querySelectorAll('.review-card');
    dotsContainer.innerHTML = Array.from(cards).map((_, i) =>
      `<button class="dot ${i===0?'active':''}" onclick="goSlide(${i})"></button>`
    ).join('');
    window._goSlide = function(n) {
      activeSlide = n;
      const w = cards[0].offsetWidth + 24;
      slider.scrollTo({ left: n * w, behavior: 'smooth' });
      dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
    };
    window.goSlide = window._goSlide;
  }

  // Navbar scroll effect
  const nav = document.getElementById('navbar');
  window.onscroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
}

// ---- MOBILE MENU ----
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const burger = document.getElementById('burger');
  links.classList.toggle('open');
  burger.classList.toggle('active');
}

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  render();
});