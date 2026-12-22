// Official Service Price Guide Data from PRICELIST_DEBD.pdf
const PRICE_CATEGORIES = [
  {
    id: 'exterior',
    title: 'EXTERIOR DETAILING',
    hint: 'Paint gloss restoration & rim finishing',
    items: [
      {
        sl: '01',
        name: 'Exterior Detail Polish',
        note: 'Full exterior wash, decontamination & multi-stage machine polish',
        prices: { sedan: '5,000', crossover: '7,000', suv: '8,000', all: '5,000 / 7,000 / 8,000' }
      },
      {
        sl: '02',
        name: 'Rim Polish',
        note: 'Deep brake-dust removal & alloy polish (Per Rim)',
        prices: { sedan: '2,000 (Per Rim)', crossover: '2,000 (Per Rim)', suv: '2,000 (Per Rim)', all: '2,000.00 (Per Rim)' }
      }
    ]
  },
  {
    id: 'window',
    title: 'WINDOW DETAILING',
    hint: 'Clarity restoration & deep scratch recovery',
    items: [
      {
        sl: '01',
        name: 'All Window Polish',
        note: 'Water-spot, mineral deposit & haze removal across all glass',
        prices: { sedan: '5,000 – 7,000', crossover: '5,000 – 7,000', suv: '5,000 – 7,000', all: '5,000 – 7,000' }
      },
      {
        sl: '02',
        name: 'Window Detailing (Customized Solution)',
        note: 'Precision deep glass scratch removal (70–80% recovery)',
        prices: { sedan: '5,000 – 15,000', crossover: '5,000 – 15,000', suv: '5,000 – 15,000', all: '5,000 – 15,000' }
      }
    ]
  },
  {
    id: 'interior',
    title: 'INTERIOR DETAILING',
    hint: 'Cabin sanitization, leather care & engine bay',
    items: [
      {
        sl: '01',
        name: 'Interior Detail Clean',
        note: 'Deep vacuum, steam sanitization, leather/fabric conditioning & trim dressing',
        prices: { sedan: '5,000', crossover: '6,000', suv: '7,000', all: '5,000 / 6,000 / 7,000' }
      },
      {
        sl: '02',
        name: 'Engine Bay Cleaning & Trunk Vacuum',
        note: 'Safe engine compartment degreasing, dressing & full trunk detail',
        prices: { sedan: '3,500', crossover: '4,000', suv: '4,500', all: '3,500 / 4,000 / 4,500' }
      }
    ]
  },
  {
    id: 'combo',
    title: 'EXTERIOR & INTERIOR DETAILING',
    hint: 'Complete inside-out transformation',
    items: [
      {
        sl: '01',
        name: 'Detailing A to Z (Windows Excluded)',
        note: 'Combined exterior polish & complete interior deep detail package',
        prices: { sedan: '10,000', crossover: '12,000', suv: '14,000', all: '10,000 / 12,000 / 14,000' }
      }
    ]
  },
  {
    id: 'ceramic',
    title: 'CERAMIC COATING',
    hint: 'Hydrophobic UV & environmental paint protection',
    items: [
      {
        sl: '01',
        name: 'Paint Protection General Package',
        note: 'Single-layer ceramic shield with high-gloss hydrophobic finish',
        prices: { sedan: '12,000', crossover: '13,000', suv: '15,000', all: '12,000 / 13,000 / 15,000' }
      },
      {
        sl: '02',
        name: 'Paint Protection Premium Package',
        note: 'Multi-layer flagship ceramic coating with maximum durability & depth',
        prices: { sedan: '25,000 – 30,000', crossover: '25,000 – 30,000', suv: '25,000 – 30,000', all: '25,000 – 30,000' }
      }
    ]
  }
];

const WHATSAPP_NUMBER = '8801331578111';

const state = {
  vehicle: 'all',
  category: 'all'
};

// DOM Elements
const priceBoard = document.getElementById('priceBoard');
const vehicleFilter = document.getElementById('vehicleFilter');
const categoryFilter = document.getElementById('categoryFilter');
const bookingModal = document.getElementById('bookingModal');
const closeModalBtn = document.getElementById('closeModal');
const modalServiceSelect = document.getElementById('modalService');
const modalVehicleSelect = document.getElementById('modalVehicle');
const modalEstimatePrice = document.getElementById('modalEstimatePrice');
const inlineServiceSelect = document.getElementById('inlineService');

// Flatten all services for dropdowns
const ALL_SERVICES = PRICE_CATEGORIES.flatMap((cat) =>
  cat.items.map((item) => ({
    ...item,
    categoryTitle: cat.title
  }))
);

function populateServiceSelects() {
  const optionsHtml = ALL_SERVICES.map(
    (s) => `<option value="${s.name}">${s.name} (${s.categoryTitle})</option>`
  ).join('');
  modalServiceSelect.innerHTML = optionsHtml;
  inlineServiceSelect.innerHTML = optionsHtml;
}

function updateModalEstimate() {
  const serviceName = modalServiceSelect.value;
  const vehicleKey = modalVehicleSelect.value.toLowerCase();
  const found = ALL_SERVICES.find((s) => s.name === serviceName);
  if (found) {
    modalEstimatePrice.textContent = `${found.prices[vehicleKey] || found.prices.all} BDT`;
  }
}

function renderPriceBoard() {
  const filteredCats = PRICE_CATEGORIES.filter(
    (cat) => state.category === 'all' || cat.id === state.category
  );

  priceBoard.innerHTML = filteredCats
    .map((cat) => {
      const rows = cat.items
        .map((item) => {
          const priceStr = item.prices[state.vehicle] || item.prices.all;
          return `
            <div class="price-row">
              <span class="price-sl">#${item.sl}</span>
              <div>
                <div class="price-desc-title">${item.name}</div>
                <span class="price-desc-note">${item.note}</span>
              </div>
              <div class="price-amount">${priceStr} <span>BDT</span></div>
              <button
                type="button"
                class="price-book-btn"
                data-book-service="${item.name}"
              >Book</button>
            </div>
          `;
        })
        .join('');

      return `
        <div class="price-category-block">
          <div class="price-cat-header">
            <span class="price-cat-title">${cat.title}</span>
            <span class="price-cat-hint">${cat.hint}</span>
          </div>
          ${rows}
        </div>
      `;
    })
    .join('');
}

function openBookingModal(preselectService) {
  if (preselectService) {
    modalServiceSelect.value = preselectService;
  }
  if (state.vehicle !== 'all') {
    const formatted =
      state.vehicle === 'suv'
        ? 'SUV'
        : state.vehicle.charAt(0).toUpperCase() + state.vehicle.slice(1);
    modalVehicleSelect.value = formatted;
  }
  updateModalEstimate();
  bookingModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  bookingModal.hidden = true;
  document.body.style.overflow = '';
}

function sendWhatsAppBooking({ name, phone, vehicle, city, service, address }) {
  const found = ALL_SERVICES.find((s) => s.name === service);
  const priceEst = found ? found.prices[vehicle.toLowerCase()] || found.prices.all : 'TBD';

  const message = [
    '*New Doorstep Detailing Booking — Detailing Express BD*',
    `• Name: ${name}`,
    `• Phone: ${phone}`,
    `• Vehicle Class: ${vehicle}`,
    `• Service: ${service}`,
    `• Est. Price: ${priceEst} BDT`,
    `• City: ${city}`,
    address ? `• Address: ${address}` : null
  ]
    .filter(Boolean)
    .join('\n');

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
}

// Event Listeners
vehicleFilter.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill-btn');
  if (!btn) return;
  vehicleFilter.querySelectorAll('.pill-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.vehicle = btn.dataset.vehicle;
  renderPriceBoard();
});

categoryFilter.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  categoryFilter.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  state.category = btn.dataset.category;
  renderPriceBoard();
});

priceBoard.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-book-service]');
  if (!btn) return;
  openBookingModal(btn.dataset.bookService);
});

document.querySelectorAll('.open-booking-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    openBookingModal(btn.dataset.service || null);
  });
});

document.querySelectorAll('.select-service-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const cat = btn.dataset.category;
    const targetTab = categoryFilter.querySelector(`[data-category="${cat}"]`);
    if (targetTab) {
      targetTab.click();
    }
    document.getElementById('price-guide').scrollIntoView({ behavior: 'smooth' });
  });
});

closeModalBtn.addEventListener('click', closeBookingModal);
bookingModal.addEventListener('click', (e) => {
  if (e.target === bookingModal) closeBookingModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !bookingModal.hidden) closeBookingModal();
});

modalServiceSelect.addEventListener('change', updateModalEstimate);
modalVehicleSelect.addEventListener('change', updateModalEstimate);

document.getElementById('modalBookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  sendWhatsAppBooking({
    name: document.getElementById('modalName').value.trim(),
    phone: document.getElementById('modalPhone').value.trim(),
    vehicle: modalVehicleSelect.value,
    city: document.getElementById('modalCity').value,
    service: modalServiceSelect.value,
    address: document.getElementById('modalAddress').value.trim()
  });
  closeBookingModal();
});

document.getElementById('inlineBookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  sendWhatsAppBooking({
    name: document.getElementById('inlineName').value.trim(),
    phone: document.getElementById('inlinePhone').value.trim(),
    vehicle: document.getElementById('inlineVehicle').value,
    city: document.getElementById('inlineCity').value,
    service: inlineServiceSelect.value,
    address: document.getElementById('inlineAddress').value.trim()
  });
});

// Banner & Mobile Drawer
const closeBannerBtn = document.getElementById('closeBanner');
const topBanner = document.getElementById('topBanner');
if (closeBannerBtn && topBanner) {
  closeBannerBtn.addEventListener('click', () => {
    topBanner.style.display = 'none';
  });
}

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
});
mobileDrawer.querySelectorAll('a, button').forEach((el) => {
  el.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Init
populateServiceSelects();
renderPriceBoard();
updateModalEstimate();
