// Service data with before/after images
// Using Picsum Photos as a reliable placeholder service (https://picsum.photos/)
// Replace these placeholder images with actual before/after photos from the clinic

const services = {
  acne: {
    title: "Acne & Scar Treatment",
    info: "Targets active acne and post-acne scarring with peels, lasers, and personalized routines.",
    images: [
      { before: "https://picsum.photos/600/420?random=1", after: "https://picsum.photos/600/420?random=2" },
      { before: "https://picsum.photos/600/420?random=3", after: "https://picsum.photos/600/420?random=4" },
      { before: "https://picsum.photos/600/420?random=5", after: "https://picsum.photos/600/420?random=6" }
    ]
  },
  hair: {
    title: "Hair Loss Therapy",
    info: "Treats thinning and hair fall with PRP, medications, and supportive therapies.",
    images: [
      { before: "https://picsum.photos/600/420?random=7", after: "https://picsum.photos/600/420?random=8" },
      { before: "https://picsum.photos/600/420?random=9", after: "https://picsum.photos/600/420?random=10" },
      { before: "https://picsum.photos/600/420?random=11", after: "https://picsum.photos/600/420?random=12" }
    ]
  },
  whitening: {
    title: "Skin Whitening & Pigmentation",
    info: "Reduces pigmentation and evens skin tone using peels, laser toning, and sun-care guidance.",
    images: [
      { before: "https://picsum.photos/600/420?random=13", after: "https://picsum.photos/600/420?random=14" },
      { before: "https://picsum.photos/600/420?random=15", after: "https://picsum.photos/600/420?random=16" },
      { before: "https://picsum.photos/600/420?random=17", after: "https://picsum.photos/600/420?random=18" }
    ]
  },
  antiaging: {
    title: "Anti-Aging & Wrinkle Reduction",
    info: "Softens lines, boosts collagen, and improves texture with advanced treatments.",
    images: [
      { before: "https://picsum.photos/600/420?random=19", after: "https://picsum.photos/600/420?random=20" },
      { before: "https://picsum.photos/600/420?random=21", after: "https://picsum.photos/600/420?random=22" }
    ]
  },
  laserhair: {
    title: "Laser Hair Removal",
    info: "Long-term hair reduction that is precise, quick, and comfortable.",
    images: [
      { before: "https://picsum.photos/600/420?random=23", after: "https://picsum.photos/600/420?random=24" },
      { before: "https://picsum.photos/600/420?random=25", after: "https://picsum.photos/600/420?random=26" }
    ]
  },
  chemical: {
    title: "Chemical Peels & Facials",
    info: "Customized peels and medi-facials to brighten, clear, and refresh your skin.",
    images: [
      { before: "https://picsum.photos/600/420?random=27", after: "https://picsum.photos/600/420?random=28" },
      { before: "https://picsum.photos/600/420?random=29", after: "https://picsum.photos/600/420?random=30" }
    ]
  },
  tattoo: {
    title: "Tattoo & Mole Removal",
    info: "Fades or removes unwanted ink and benign lesions safely.",
    images: [
      { before: "https://picsum.photos/600/420?random=31", after: "https://picsum.photos/600/420?random=32" },
      { before: "https://picsum.photos/600/420?random=33", after: "https://picsum.photos/600/420?random=34" }
    ]
  },
  general: {
    title: "General Dermatology Consultation",
    info: "Comprehensive diagnosis and treatment for rashes, eczema, psoriasis, infections, and more.",
    images: [
      { before: "https://picsum.photos/600/420?random=35", after: "https://picsum.photos/600/420?random=36" },
      { before: "https://picsum.photos/600/420?random=37", after: "https://picsum.photos/600/420?random=38" }
    ]
  }
};

function setModalVisibility(visible) {
  const modal = document.getElementById("serviceModal");
  modal.style.display = visible ? "flex" : "none";
  modal.setAttribute("aria-hidden", visible ? "false" : "true");
  document.body.style.overflow = visible ? "hidden" : "";
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(src);
    img.onerror = () => reject(src);
    img.src = src;
  });
}

async function preloadPairs(pairs) {
  const results = [];
  for (const pair of pairs) {
    const [beforeRes, afterRes] = await Promise.allSettled([
      loadImage(pair.before),
      loadImage(pair.after)
    ]);
    results.push({
      before: beforeRes.status === "fulfilled" ? beforeRes.value : null,
      after: afterRes.status === "fulfilled" ? afterRes.value : null
    });
  }
  return results;
}

function renderGallery(title, loadedPairs) {
  const gallery = document.getElementById("modalGallery");
  gallery.innerHTML = "";

  const anyLoaded = loadedPairs.some(p => p.before || p.after);
  if (!anyLoaded) {
    gallery.innerHTML = `<p class="empty-message">No images available for this service yet. Please check back soon.</p>`;
    return;
  }

  loadedPairs.forEach((p, idx) => {
    if (!p.before && !p.after) return;
    // If both images exist, render interactive slider; otherwise fallback to static stack
    if (p.before && p.after) {
      const slider = `
        <div class="ba-slider" data-index="${idx}">
          <span class="ba-label ba-label--before">Before</span>
          <span class="ba-label ba-label--after">After</span>
          <img class="ba-img ba-img--before" loading="lazy" src="${p.before}" alt="Before ${title}">
          <div class="ba-overlay" style="width:50%">
            <img class="ba-img ba-img--after" loading="lazy" src="${p.after}" alt="After ${title}">
          </div>
          <input type="range" class="ba-range" min="0" max="100" value="50" aria-label="Compare before and after for ${title}">
          <div class="ba-handle" style="left:50%" aria-hidden="true"></div>
        </div>`;
      gallery.insertAdjacentHTML('beforeend', slider);
    } else {
      let html = '<div class="before-after-item">';
      if (p.before) {
        html += `
          <div class="before-after-label">Before</div>
          <img loading="lazy" src="${p.before}" alt="Before ${title}">`;
      }
      if (p.after) {
        html += `
          <div class="before-after-label">After</div>
          <img loading="lazy" src="${p.after}" alt="After ${title}">`;
      }
      html += '</div>';
      gallery.insertAdjacentHTML('beforeend', html);
    }
  });
  initSliders(gallery);
}

function initSliders(container) {
  const sliders = container.querySelectorAll('.ba-slider');
  sliders.forEach(sl => {
    const range = sl.querySelector('.ba-range');
    const overlay = sl.querySelector('.ba-overlay');
    const handle = sl.querySelector('.ba-handle');
    const update = () => {
      const val = range.value;
      overlay.style.width = val + '%';
      handle.style.left = val + '%';
    };
    range.addEventListener('input', update);
    // Also react to keyboard adjustments when not emitting 'input'
    range.addEventListener('change', update);
    update();
  });
}

let previouslyFocusedEl = null;
let removeFocusTrap = null;
const FOCUSABLE_SELECTOR = 'a[href], area[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), details, [tabindex]:not([tabindex="-1"])';

function trapFocus(modalEl) {
  function onKeyDown(e) {
    if (e.key !== 'Tab') return;
    const focusable = modalEl.querySelectorAll(FOCUSABLE_SELECTOR);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }
  document.addEventListener('keydown', onKeyDown);
  return () => document.removeEventListener('keydown', onKeyDown);
}

async function openModal(serviceKey) {
  const svc = services[serviceKey];
  const titleEl = document.getElementById("modalTitle");
  const gallery = document.getElementById("modalGallery");
  const infoEl = document.getElementById("modalInfo");

  if (!svc) {
    titleEl.textContent = "Service Not Found";
    gallery.innerHTML = `<p class="error-message">Sorry, we couldn't find details for this service.</p>`;
    if (infoEl) infoEl.textContent = "";
    setModalVisibility(true);
    return;
  }

  titleEl.textContent = svc.title;
  if (infoEl) infoEl.textContent = svc.info || "";
  gallery.innerHTML = `<div class="loader" aria-label="Loading"></div><div class="loading-text">Loading images…</div>`;
  previouslyFocusedEl = document.activeElement;
  setModalVisibility(true);
  // Focus close button after open
  const closeBtn = document.querySelector('#serviceModal .modal-close');
  if (closeBtn) closeBtn.focus();
  // Enable focus trap
  const modalEl = document.getElementById('serviceModal');
  removeFocusTrap = trapFocus(modalEl);

  try {
    const loaded = await preloadPairs(svc.images);
    renderGallery(svc.title, loaded);
  } catch (e) {
    gallery.innerHTML = `<p class="error-message">Unable to load images at the moment. Please try again later.</p>`;
  }
}

function closeModal() {
  setModalVisibility(false);
  if (typeof removeFocusTrap === 'function') {
    removeFocusTrap();
    removeFocusTrap = null;
  }
  if (previouslyFocusedEl && previouslyFocusedEl.focus) {
    previouslyFocusedEl.focus();
    previouslyFocusedEl = null;
  }
}

// Delegated click for service cards
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-service]');
  if (btn) {
    const key = btn.getAttribute('data-service');
    openModal(key);
  }
});

// Close on outside click
document.getElementById('serviceModal').addEventListener('click', (e) => {
  if (e.target.id === 'serviceModal') {
    closeModal();
  }
});

// Close modal on ESC key
window.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeModal();
});