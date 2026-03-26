(function () {
  'use strict';

  // ===== Inline Data (fallback for file:// protocol) =====
  const RESTAURANT_DATA = [{"title":"Plataran Bandung","totalScore":4.8,"reviewsCount":956,"address":"Jl. Diponegoro No.27, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115","categoryName":"Fine dining restaurant","phone":"+62 811-1992-2132","website":"https://www.plataran.com/plataran-bandung/","url":"https://www.google.com/maps/search/?api=1&query=Plataran%20Bandung&query_place_id=ChIJybxdtwfnaC4RI9xqASBTsUk","location":{"lat":-6.9009228,"lng":107.6174078},"openingHours":[{"day":"Monday","hours":"11 AM to 10 PM"},{"day":"Tuesday","hours":"11 AM to 10 PM"},{"day":"Wednesday","hours":"11 AM to 10 PM"},{"day":"Thursday","hours":"11 AM to 10 PM"},{"day":"Friday","hours":"11 AM to 10 PM"},{"day":"Saturday","hours":"11 AM to 10 PM"},{"day":"Sunday","hours":"11 AM to 10 PM"}]},{"title":"Hummingbird Eatery & Space","totalScore":4.7,"reviewsCount":12163,"address":"Jl. Progo No.16, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115","categoryName":"Restaurant","phone":"+62 22 4212582","website":"https://www.instagram.com/hummingbirdeateryandspace/","url":"https://www.google.com/maps/search/?api=1&query=Hummingbird%20Eatery%20%26%20Space&query_place_id=ChIJaa4yq0vmaC4Rlp_TQ2P0LHY","location":{"lat":-6.9049008,"lng":107.6183802},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"Gormeteria","totalScore":4.6,"reviewsCount":7993,"address":"Jl. Pasir Kaliki No.176, Pasir Kaliki, Kec. Cicendo, Kota Bandung, Jawa Barat 40173","categoryName":"Western restaurant","phone":"+62 22 20524850","website":"https://instagram.com/gormeteria/","url":"https://www.google.com/maps/search/?api=1&query=Gormeteria&query_place_id=ChIJa9V65GnmaC4RK2VkdPV8lKM","location":{"lat":-6.9016186,"lng":107.5976237},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"Miss Bee Providore","totalScore":4.7,"reviewsCount":9929,"address":"Jl. Rancabentang No.11A, Ciumbuleuit, Kec. Cidadap, Kota Bandung, Jawa Barat 40142","categoryName":"Restaurant","phone":"+62 22 2033613","website":"http://missbeeprovidore.com/","url":"https://www.google.com/maps/search/?api=1&query=Miss%20Bee%20Providore&query_place_id=ChIJIbRneujmaC4RRAGka69dSLM","location":{"lat":-6.8683101,"lng":107.6091653},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"The Valley Bistro Café","totalScore":4.5,"reviewsCount":3070,"address":"Pakar, Jl. Lembah Pakar Timur No. 28 Dago, Ciburial, Kec. Cimenyan, Kota Bandung, Jawa Barat 40198","categoryName":"Bistro","phone":"+62 22 2511450","website":"https://thevalley.co.id/","url":"https://www.google.com/maps/search/?api=1&query=The%20Valley%20Bistro%20Caf%C3%A9&query_place_id=ChIJnbZ6JyPnaC4RwfdA2Ikrf6A","location":{"lat":-6.863508,"lng":107.6339595},"openingHours":[{"day":"Monday","hours":"11 AM to 10 PM"},{"day":"Tuesday","hours":"11 AM to 10 PM"},{"day":"Wednesday","hours":"11 AM to 10 PM"},{"day":"Thursday","hours":"11 AM to 10 PM"},{"day":"Friday","hours":"11 AM to 10 PM"},{"day":"Saturday","hours":"11 AM to 10 PM"},{"day":"Sunday","hours":"11 AM to 10 PM"}]},{"title":"Mad Cow Wine & Grill Bandung","totalScore":4.9,"reviewsCount":1490,"address":"Jl. Diponegoro No.27, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115","categoryName":"Restaurant","phone":"+62 22 86038888","website":"https://madcowbandung.com/","url":"https://www.google.com/maps/search/?api=1&query=Mad%20Cow%20Wine%20%26%20Grill%20Bandung&query_place_id=ChIJ2X3CpK7naC4RoswIfnzCpoQ","location":{"lat":-6.8997313,"lng":107.6177191},"openingHours":[{"day":"Monday","hours":"4 to 10:30 PM"},{"day":"Tuesday","hours":"4 to 10:30 PM"},{"day":"Wednesday","hours":"4 to 10:30 PM"},{"day":"Thursday","hours":"4 to 10:30 PM"},{"day":"Friday","hours":"4 to 10:30 PM"},{"day":"Saturday","hours":"4 to 10:30 PM"},{"day":"Sunday","hours":"4 to 10:30 PM"}]},{"title":"Purnawarman Restaurant","totalScore":4.6,"reviewsCount":519,"address":"Lobby Level, Jl. HOS. Cokroaminoto No.41-43, Arjuna, Cicendo, Bandung City, West Java 40172","categoryName":"Restaurant","phone":"+62 22 86051300","website":"https://bit.ly/3K29fuH","url":"https://www.google.com/maps/search/?api=1&query=Purnawarman%20Restaurant&query_place_id=ChIJdQqkHT7maC4RmyyxbA6uBLE","location":{"lat":-6.9128668,"lng":107.597428},"openingHours":[{"day":"Monday","hours":"6:30 AM to 10 PM"},{"day":"Tuesday","hours":"6:30 AM to 10 PM"},{"day":"Wednesday","hours":"6:30 AM to 10 PM"},{"day":"Thursday","hours":"6:30 AM to 10 PM"},{"day":"Friday","hours":"6:30 AM to 10 PM"},{"day":"Saturday","hours":"6:30 AM to 10 PM"},{"day":"Sunday","hours":"6:30 AM to 10 PM"}]},{"title":"Blue Olives Taverna","totalScore":4.9,"reviewsCount":704,"address":"Jl. Kebon Sirih No.31, Babakan Ciamis, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40117","categoryName":"Restaurant","phone":"+62 878-8897-2231","website":null,"url":"https://www.google.com/maps/search/?api=1&query=Blue%20Olives%20Taverna&query_place_id=ChIJ54WqLwDnaC4ReKPp-Byym70","location":{"lat":-6.9110865,"lng":107.6058889},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"Atmosphere Resort Café","totalScore":4.5,"reviewsCount":8145,"address":"Jl. Lengkong Besar No.97, Paledang, Kec. Lengkong, Kota Bandung, Jawa Barat 40261","categoryName":"Indonesian restaurant","phone":"+62 22 4262815","website":"https://www.instagram.com/atmospherecafe","url":"https://www.google.com/maps/search/?api=1&query=Atmosphere%20Resort%20Caf%C3%A9&query_place_id=ChIJ6xjQYILoaC4R0dKCUDv_bhw","location":{"lat":-6.926646,"lng":107.613321},"openingHours":[{"day":"Monday","hours":"10 AM to 1 AM"},{"day":"Tuesday","hours":"10 AM to 1 AM"},{"day":"Wednesday","hours":"10 AM to 1 AM"},{"day":"Thursday","hours":"10 AM to 1 AM"},{"day":"Friday","hours":"10 AM to 2 AM"},{"day":"Saturday","hours":"10 AM to 2 AM"},{"day":"Sunday","hours":"10 AM to 1 AM"}]},{"title":"Bijan Restoran Nusantara","totalScore":4.9,"reviewsCount":2012,"address":"Jl. Jawa No.54, Merdeka, Kec. Sumur Bandung, Kota Bandung, Jawa Barat 40113","categoryName":"Restaurant","phone":"+62 22 45720107","website":null,"url":"https://www.google.com/maps/search/?api=1&query=Bijan%20Restoran%20Nusantara&query_place_id=ChIJy41e57PnaC4R394zNERkNOc","location":{"lat":-6.9157856,"lng":107.6167},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"The 18th Restaurant and Lounge","totalScore":4.6,"reviewsCount":509,"address":"The Trans Luxury Hotel, Lantai 18, Jl. Gatot Subroto No.289, Cibangkong, Kec. Batununggal, Kota Bandung, Jawa Barat 40273","categoryName":"Restaurant","phone":"+62 811-8118-453","website":"https://www.thetranshotel.com/page/83/the-18th-restaurant-and-lounge","url":"https://www.google.com/maps/search/?api=1&query=The%2018th%20Restaurant%20and%20Lounge&query_place_id=ChIJyUNlcdjnaC4RhnS6XxKIVIM","location":{"lat":-6.9268538,"lng":107.6364178},"openingHours":[{"day":"Monday","hours":"4 to 11 PM"},{"day":"Tuesday","hours":"4 to 11 PM"},{"day":"Wednesday","hours":"4 to 11 PM"},{"day":"Thursday","hours":"4 to 11 PM"},{"day":"Friday","hours":"4 PM to 12 AM"},{"day":"Saturday","hours":"4 PM to 12 AM"},{"day":"Sunday","hours":"4 to 11 PM"}]},{"title":"Cocorico Cafe and Resto","totalScore":4.5,"reviewsCount":3373,"address":"Jl. Bukit Pakar Timur No.19, Ciburial, Kec. Cimenyan, Kabupaten Bandung, Jawa Barat 40198","categoryName":"Restaurant","phone":"+62 22 2503262","website":null,"url":"https://www.google.com/maps/search/?api=1&query=Cocorico%20Cafe%20and%20Resto&query_place_id=ChIJg1CUJCLnaC4RJwfKFHvN_aI","location":{"lat":-6.86294,"lng":107.6296144},"openingHours":[{"day":"Monday","hours":"11 AM to 10 PM"},{"day":"Tuesday","hours":"11 AM to 10 PM"},{"day":"Wednesday","hours":"11 AM to 10 PM"},{"day":"Thursday","hours":"11 AM to 10 PM"},{"day":"Friday","hours":"11 AM to 11 PM"},{"day":"Saturday","hours":"11 AM to 11:30 PM"},{"day":"Sunday","hours":"11 AM to 10 PM"}]},{"title":"Golden Bay Live Seafood Restaurant Bandung","totalScore":4.9,"reviewsCount":9823,"address":"LLRE Martadinata St No.187, Merdeka, Bandung Wetan, Bandung City, West Java","categoryName":"Seafood restaurant","phone":"+62 812-2281-1182","website":"https://www.instagram.com/goldenbay.seafood","url":"https://www.google.com/maps/search/?api=1&query=Golden%20Bay%20Live%20Seafood%20Restaurant%20Bandung&query_place_id=ChIJaU51vvvnaC4RWnMayfCQZ18","location":{"lat":-6.9112391,"lng":107.6275403},"openingHours":[{"day":"Monday","hours":"11 AM to 10 PM"},{"day":"Tuesday","hours":"11 AM to 10 PM"},{"day":"Wednesday","hours":"11 AM to 10 PM"},{"day":"Thursday","hours":"11 AM to 10 PM"},{"day":"Friday","hours":"11 AM to 10 PM"},{"day":"Saturday","hours":"11 AM to 10 PM"},{"day":"Sunday","hours":"11 AM to 10 PM"}]},{"title":"Paviliun Sunda","totalScore":4.4,"reviewsCount":5183,"address":"LLRE Martadinata St No.97, Citarum, Bandung Wetan, Bandung City, West Java 40115","categoryName":"Sundanese restaurant","phone":"+62 22 4267700","website":"http://www.instagram.com/paviliunsundabdg/","url":"https://www.google.com/maps/search/?api=1&query=Paviliun%20Sunda&query_place_id=ChIJXzqQwUrmaC4RJlZIdEnuJH8","location":{"lat":-6.9055216,"lng":107.6200678},"openingHours":[{"day":"Monday","hours":"10 AM to 10 PM"},{"day":"Tuesday","hours":"10 AM to 10 PM"},{"day":"Wednesday","hours":"10 AM to 10 PM"},{"day":"Thursday","hours":"10 AM to 10 PM"},{"day":"Friday","hours":"10 AM to 10 PM"},{"day":"Saturday","hours":"10 AM to 10 PM"},{"day":"Sunday","hours":"10 AM to 10 PM"}]},{"title":"Fresco Italian Kitchen","totalScore":4.7,"reviewsCount":133,"address":"Fresco Italian Kitchen, Jl. HOS. Cokroaminoto No.41-43 Level 6, Arjuna, Kec. Cicendo, Kota Bandung, Jawa Barat 40172","categoryName":"Restaurant","phone":"+62 22 86051300","website":"https://wa.me/8112281335","url":"https://www.google.com/maps/search/?api=1&query=Fresco%20Italian%20Kitchen&query_place_id=ChIJlesM_RXmaC4R54fStJCsL58","location":{"lat":-6.9128668,"lng":107.597428},"openingHours":[{"day":"Monday","hours":"2 to 10 PM"},{"day":"Tuesday","hours":"2 to 10 PM"},{"day":"Wednesday","hours":"2 to 10 PM"},{"day":"Thursday","hours":"2 to 10 PM"},{"day":"Friday","hours":"2 to 10 PM"},{"day":"Saturday","hours":"11 AM to 10 PM"},{"day":"Sunday","hours":"11 AM to 10 PM"}]},{"title":"Belle Vue Roof Top 24 Hours French & Italian Bistro","totalScore":4.6,"reviewsCount":306,"address":"Green Hill Universal Hotel, Jl. Dr. Setiabudi No.376, Ledeng, Kec. Cidadap, Kota Bandung, Jawa Barat 40143","categoryName":"Italian restaurant","phone":"+62 22 2010388","website":null,"url":"https://www.google.com/maps/search/?api=1&query=Belle%20Vue%20Roof%20Top%2024%20Hours%20French%20%26%20Italian%20Bistro&query_place_id=ChIJRTHNe8rmaC4RPk4ljXDDx7s","location":{"lat":-6.850583,"lng":107.5980982},"openingHours":[{"day":"Monday","hours":"11 AM to 12 AM"},{"day":"Tuesday","hours":"11 AM to 12 AM"},{"day":"Wednesday","hours":"11 AM to 12 AM"},{"day":"Thursday","hours":"11 AM to 12 AM"},{"day":"Friday","hours":"11 AM to 12 AM"},{"day":"Saturday","hours":"11 AM to 12 AM"},{"day":"Sunday","hours":"11 AM to 12 AM"}]},{"title":"Sultan Agung Resto","totalScore":4.6,"reviewsCount":1725,"address":"Jl. Sultan Agung No.23, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115","categoryName":"Restaurant","phone":"+62 812-6668-1515","website":"https://www.instagram.com/sultanagungresto/","url":"https://www.google.com/maps/search/?api=1&query=Sultan%20Agung%20Resto&query_place_id=ChIJB-kcUTbnaC4RUASwlfEHJfg","location":{"lat":-6.9038558,"lng":107.6126176},"openingHours":[{"day":"Monday","hours":"7 AM to 10 PM"},{"day":"Tuesday","hours":"7 AM to 10 PM"},{"day":"Wednesday","hours":"7 AM to 10 PM"},{"day":"Thursday","hours":"7 AM to 10 PM"},{"day":"Friday","hours":"7 AM to 10 PM"},{"day":"Saturday","hours":"7 AM to 10 PM"},{"day":"Sunday","hours":"7 AM to 10 PM"}]},{"title":"Shabu Kojo Bandung","totalScore":4.8,"reviewsCount":6404,"address":"Jl. Progo No.20, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115","categoryName":"Japanese restaurant","phone":"+62 821-2268-8844","website":"http://linktr.ee/shabukojo","url":"https://www.google.com/maps/search/?api=1&query=Shabu%20Kojo%20Bandung&query_place_id=ChIJcyzy_0rmaC4R6_K3_Ny113I","location":{"lat":-6.904667,"lng":107.618622},"openingHours":[{"day":"Monday","hours":"10 AM to 10 PM"},{"day":"Tuesday","hours":"10 AM to 10 PM"},{"day":"Wednesday","hours":"10 AM to 10 PM"},{"day":"Thursday","hours":"10 AM to 10 PM"},{"day":"Friday","hours":"10 AM to 10 PM"},{"day":"Saturday","hours":"10 AM to 10 PM"},{"day":"Sunday","hours":"10 AM to 10 PM"}]},{"title":"Bonfire Roast & Grill","totalScore":4.8,"reviewsCount":2541,"address":"LLRE Martadinata St No.137, Cihapit, Bandung Wetan, Bandung City, West Java 40114","categoryName":"Restaurant","phone":"+62 821-1000-8545","website":"http://instagram.com/bonfireroastandgrill","url":"https://www.google.com/maps/search/?api=1&query=Bonfire%20Roast%20%26%20Grill&query_place_id=ChIJF8mD2H_naC4RKtLYvinxfMo","location":{"lat":-6.908627,"lng":107.624558},"openingHours":[{"day":"Monday","hours":"10 AM to 10 PM"},{"day":"Tuesday","hours":"10 AM to 10 PM"},{"day":"Wednesday","hours":"10 AM to 10 PM"},{"day":"Thursday","hours":"10 AM to 10 PM"},{"day":"Friday","hours":"10 AM to 11 PM"},{"day":"Saturday","hours":"10 AM to 11 PM"},{"day":"Sunday","hours":"10 AM to 10 PM"}]},{"title":"Monomono","totalScore":4.7,"reviewsCount":167,"address":"The Gaia Hotel Bandung, Jl. Dr. Setiabudi No.430, Ledeng, Cidadap, Bandung City, West Java 40143","categoryName":"Restaurant","phone":"+62 811-2110-1283","website":"https://thegaiabandung.com/dining/monomono","url":"https://www.google.com/maps/search/?api=1&query=Monomono&query_place_id=ChIJb02hhbHhaC4RKmfjgkHRSrA","location":{"lat":-6.8438941,"lng":107.6003017},"openingHours":[{"day":"Monday","hours":"3 to 10 PM"},{"day":"Tuesday","hours":"3 to 10 PM"},{"day":"Wednesday","hours":"3 to 10 PM"},{"day":"Thursday","hours":"3 to 10 PM"},{"day":"Friday","hours":"3 to 10:30 PM"},{"day":"Saturday","hours":"11:30 AM to 10:30 PM"},{"day":"Sunday","hours":"11:30 AM to 10:30 PM"}]}];

  let restaurants = [];
  let activeId = null;
  let currentSort = 'rating';

  const $ = (sel) => document.querySelector(sel);
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const todayName = days[new Date().getDay()];

  // ===== Load Data =====
  async function init() {
    try {
      const res = await fetch('data/restaurants.json');
      if (!res.ok) throw new Error('HTTP ' + res.status);
      restaurants = await res.json();
    } catch {
      // Fallback to inline data (works with file:// protocol)
      restaurants = RESTAURANT_DATA;
    }
    sortRestaurants(currentSort);
    renderList(restaurants);
  }

  // ===== Sorting =====
  function sortRestaurants(key) {
    currentSort = key;
    const sorted = [...restaurants];
    switch (key) {
      case 'rating':
        sorted.sort((a, b) => b.totalScore - a.totalScore || b.reviewsCount - a.reviewsCount);
        break;
      case 'reviews':
        sorted.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
      case 'name':
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
    return sorted;
  }

  // ===== Render List =====
  function renderList(list) {
    const container = $('#restaurant-list');
    const countEl = $('#restaurant-count');
    countEl.textContent = `${list.length} restaurant${list.length !== 1 ? 's' : ''} found`;

    // Remove old cards but keep count
    container.querySelectorAll('.restaurant-card').forEach((c) => c.remove());

    list.forEach((r, i) => {
      const card = document.createElement('div');
      card.className = `restaurant-card${activeId === r.title ? ' active' : ''}`;
      card.style.animationDelay = `${i * 40}ms`;
      card.dataset.title = r.title;

      card.innerHTML = `
        <div class="card-header">
          <span class="card-title">${escapeHtml(r.title)}</span>
          <span class="card-rating">
            <span class="star">★</span>
            <span class="score">${r.totalScore}</span>
          </span>
        </div>
        <span class="card-category">${escapeHtml(r.categoryName)}</span>
        <div class="card-address">
          <span class="icon">📍</span>
          <span>${escapeHtml(shortenAddress(r.address))}</span>
        </div>
        <div class="card-meta">
          <span class="card-meta-item"><span class="icon">💬</span> ${formatNumber(r.reviewsCount)} reviews</span>
          <span class="card-meta-item"><span class="icon">🕐</span> ${getTodayHours(r.openingHours)}</span>
        </div>
      `;

      card.addEventListener('click', () => showDetail(r));
      container.appendChild(card);
    });
  }

  // ===== Show Detail =====
  function showDetail(r) {
    activeId = r.title;

    // Mark active card
    document.querySelectorAll('.restaurant-card').forEach((c) => {
      c.classList.toggle('active', c.dataset.title === r.title);
    });

    $('#empty-state').style.display = 'none';
    const panel = $('#detail-panel');
    panel.style.display = 'block';

    const fullStars = Math.floor(r.totalScore);
    const starsHtml = Array.from({ length: 5 }, (_, i) =>
      `<span class="star${i < fullStars ? '' : ' empty'}">★</span>`
    ).join('');

    const hoursHtml = (r.openingHours || [])
      .map((h) => {
        const isToday = h.day === todayName;
        return `<div class="hours-item${isToday ? ' today' : ''}">
          <span class="day">${h.day}</span>
          <span class="time">${h.hours}</span>
        </div>`;
      })
      .join('');

    panel.innerHTML = `
      <button class="detail-back" id="detail-back">← Back to list</button>

      <h2 class="detail-title">${escapeHtml(r.title)}</h2>

      <div class="detail-rating-row">
        <span class="detail-score">${r.totalScore}</span>
        <div class="detail-stars">${starsHtml}</div>
        <span class="detail-reviews">${formatNumber(r.reviewsCount)} reviews</span>
      </div>

      <span class="detail-category-tag">${escapeHtml(r.categoryName)}</span>

      <div class="detail-section">
        <h3 class="detail-section-title">Contact & Location</h3>
        <div class="detail-info-card">
          <div class="detail-info-row">
            <span class="icon">📍</span>
            <div>
              <div class="label">Address</div>
              <div class="value">${escapeHtml(r.address)}</div>
            </div>
          </div>
          ${r.phone ? `<div class="detail-info-row">
            <span class="icon">📞</span>
            <div>
              <div class="label">Phone</div>
              <div class="value"><a href="tel:${r.phone}">${escapeHtml(r.phone)}</a></div>
            </div>
          </div>` : ''}
          ${r.website ? `<div class="detail-info-row">
            <span class="icon">🌐</span>
            <div>
              <div class="label">Website</div>
              <div class="value"><a href="${escapeHtml(r.website)}" target="_blank" rel="noopener">${truncateUrl(r.website)}</a></div>
            </div>
          </div>` : ''}
        </div>
      </div>

      ${r.openingHours && r.openingHours.length ? `
      <div class="detail-section">
        <h3 class="detail-section-title">Opening Hours</h3>
        <div class="hours-grid">${hoursHtml}</div>
      </div>` : ''}

      <div class="detail-actions">
        <a class="action-btn primary" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">📍 View on Google Maps</a>
        ${r.phone ? `<a class="action-btn secondary" href="tel:${r.phone}">📞 Call</a>` : ''}
      </div>
    `;

    panel.querySelector('#detail-back').addEventListener('click', () => {
      activeId = null;
      panel.style.display = 'none';
      $('#empty-state').style.display = '';
      document.querySelectorAll('.restaurant-card').forEach((c) => c.classList.remove('active'));
    });

    // Scroll detail to top
    $('#main-content').scrollTop = 0;
  }

  // ===== Search =====
  function handleSearch(query) {
    const q = query.toLowerCase().trim();
    const sorted = sortRestaurants(currentSort);
    if (!q) {
      renderList(sorted);
      return;
    }
    const filtered = sorted.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.categoryName.toLowerCase().includes(q) ||
        r.address.toLowerCase().includes(q)
    );
    renderList(filtered);
  }

  // ===== Event Listeners =====
  document.addEventListener('DOMContentLoaded', () => {
    init();

    // Search
    $('#search-input').addEventListener('input', (e) => handleSearch(e.target.value));

    // Sort buttons
    document.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.sort-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const sorted = sortRestaurants(btn.dataset.sort);
        const q = $('#search-input').value;
        if (q) {
          handleSearch(q);
        } else {
          renderList(sorted);
        }
      });
    });
  });

  // ===== Helpers =====
  function escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function shortenAddress(addr) {
    if (!addr) return '';
    // Remove ", Indonesia" and postal codes for brevity
    return addr.replace(/, Indonesia$/i, '').replace(/\d{5}$/, '').trim().replace(/,\s*$/, '');
  }

  function formatNumber(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
    return String(n);
  }

  function getTodayHours(hours) {
    if (!hours || !hours.length) return 'N/A';
    const today = hours.find((h) => h.day === todayName);
    return today ? today.hours : 'N/A';
  }

  function truncateUrl(url) {
    if (!url) return '';
    try {
      const u = new URL(url);
      return u.hostname.replace(/^www\./, '');
    } catch {
      return url.length > 30 ? url.substring(0, 30) + '…' : url;
    }
  }
})();
