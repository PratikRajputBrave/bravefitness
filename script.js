const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open menu' : 'Close menu');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open menu');
}));

document.querySelectorAll('.plan-cta').forEach(link => link.addEventListener('click', () => {
  const option = [...document.querySelector('#interest').options].find(item => item.text === link.dataset.plan);
  if (option) document.querySelector('#interest').value = option.value;
}));

const form = document.querySelector('#enquiry-form');
const message = form.querySelector('.form-message');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) {
    message.textContent = 'Add your name and a valid phone number and we’ll be in touch.';
    message.style.color = '#a52b12';
    return;
  }
  const data = new FormData(form);
  const text = `Hi Brave Fitness Club! I'm ${data.get('name')}. I'd love to know more about ${data.get('interest')}. You can reach me at ${data.get('phone')}.`;
  message.textContent = 'Your WhatsApp message is ready in a new tab.';
  message.style.color = '#356b3b';
  window.open(`https://wa.me/919876543210?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});

// Give the training photography a lightweight click-to-view gallery.
const galleryItems = [...document.querySelectorAll('.program-card img, .community-image img')];
const lightbox = document.createElement('dialog');
lightbox.className = 'lightbox';
lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close image">×</button><button class="lightbox-prev" aria-label="Previous image">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-next" aria-label="Next image">›</button><span class="lightbox-count"></span>';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');
let currentImage = 0;
function showImage(index) {
  currentImage = (index + galleryItems.length) % galleryItems.length;
  const image = galleryItems[currentImage];
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightbox.querySelector('figcaption').textContent = image.alt;
  lightbox.querySelector('.lightbox-count').textContent = `${String(currentImage + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}`;
}
galleryItems.forEach((image, index) => {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', `Open photo: ${image.alt}`);
  image.addEventListener('click', () => { showImage(index); lightbox.showModal(); });
  image.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showImage(index); lightbox.showModal(); } });
});
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentImage - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentImage + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showImage(currentImage - 1);
  if (event.key === 'ArrowRight') showImage(currentImage + 1);
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.intro-grid, .stat-row, .program-card, .manifesto p, .plan, .community-grid, .visit-grid').forEach(element => {
    element.setAttribute('data-reveal', ''); observer.observe(element);
  });
}

// A tiny barbell follows the pointer on mouse devices and becomes a Brave-orange
// target over things you can click. Touch users keep their native controls.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const cursor = document.createElement('div');
  cursor.className = 'gym-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<svg viewBox="0 0 42 42"><path class="cursor-bar" d="M10 21h22" fill="none" stroke-width="3" stroke-linecap="round"/><path class="cursor-plate" d="M7 13v16M12 16v10M30 16v10M35 13v16" fill="none" stroke-width="4" stroke-linecap="round"/></svg>';
  document.body.append(cursor);
  window.addEventListener('pointermove', event => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  }, { passive: true });
  document.querySelectorAll('a,button,select,[role="button"]').forEach(element => {
    element.addEventListener('pointerenter', () => cursor.classList.add('is-link'));
    element.addEventListener('pointerleave', () => cursor.classList.remove('is-link'));
  });
  window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
  window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
}

// The program cards lean very slightly toward the pointer, like a plate catching light.
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.style.transform = `perspective(850px) rotateX(${(0.5 - y) * 3}deg) rotateY(${(x - 0.5) * 3}deg) translateY(-3px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
}

// Invite visitors after they've reached the end of the page; once per tab session.
const studioPopup = document.querySelector('.studio-popup');
if (studioPopup) {
  const popupClosedKey = 'brave-studio-popup-shown';
  const hasSeenPopup = () => {
    try { return sessionStorage.getItem(popupClosedKey) === 'yes'; }
    catch { return false; }
  };
  const markPopupSeen = () => {
    try { sessionStorage.setItem(popupClosedKey, 'yes'); }
    catch { /* Dialog remains usable when storage is unavailable. */ }
  };
  const maybeShowStudioPopup = () => {
    const nearPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24;
    if (nearPageEnd && !hasSeenPopup() && !studioPopup.open) {
      markPopupSeen();
      studioPopup.showModal();
    }
  };
  window.addEventListener('scroll', maybeShowStudioPopup, { passive: true });
  studioPopup.querySelectorAll('.popup-close,.popup-dismiss').forEach(button => {
    button.addEventListener('click', () => studioPopup.close());
  });
  studioPopup.addEventListener('click', event => {
    if (event.target === studioPopup) studioPopup.close();
  });
}
