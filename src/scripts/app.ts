// Interactions du site (remplace React, zustand, Radix et framer-motion).

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- Rideau de transition --------------------------------------------------
const slideOut = $('[data-slide-out]');
if (document.documentElement.classList.contains('sj-from-nav') && slideOut) {
  requestAnimationFrame(() => requestAnimationFrame(() => slideOut.classList.add('is-done')));
}

function navigate(href: string) {
  const slideIn = $('[data-slide-in]');
  if (!slideIn || reducedMotion) {
    window.location.href = href;
    return;
  }
  try {
    sessionStorage.setItem('sj-transition', '1');
  } catch {}
  slideIn.classList.add('is-active');
  window.setTimeout(() => (window.location.href = href), 500);
}

$$<HTMLAnchorElement>('a[data-nav]').forEach((a) => {
  a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(a.getAttribute('href') || '/');
  });
});

// Retour arrière depuis le cache : on retire le rideau
window.addEventListener('pageshow', (e) => {
  if (e.persisted) $('[data-slide-in]')?.classList.remove('is-active');
});

// Liens vers la page courante : rien ne se passe
$$<HTMLAnchorElement>('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));

// --- Popover Contact (desktop) ---------------------------------------------
const popover = $('[data-popover]');
if (popover) {
  const trigger = $<HTMLButtonElement>('[data-popover-trigger]', popover)!;
  const content = $('[data-popover-content]', popover)!;
  const setOpen = (open: boolean) => {
    content.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
    trigger.textContent = open ? trigger.dataset.activeLabel! : trigger.dataset.label!;
  };
  trigger.addEventListener('click', () => setOpen(content.hidden));
  document.addEventListener('click', (e) => {
    if (!popover.contains(e.target as Node)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setOpen(false));
}

// --- Menu mobile -------------------------------------------------------------
const mobileMenu = $('[data-mobile-menu]');
if (mobileMenu) {
  $('[data-mobile-open]')?.addEventListener('click', () => (mobileMenu.hidden = false));
  $('[data-mobile-close]')?.addEventListener('click', () => (mobileMenu.hidden = true));
  const contactBtn = $<HTMLButtonElement>('[data-mobile-contact]', mobileMenu)!;
  const contactList = $('[data-mobile-contact-list]', mobileMenu)!;
  const setContact = (open: boolean) => {
    contactList.hidden = !open;
    contactBtn.setAttribute('aria-expanded', String(open));
    contactBtn.textContent = open ? contactBtn.dataset.activeLabel! : contactBtn.dataset.label!;
  };
  contactBtn.addEventListener('click', () => setContact(contactList.hidden));
  document.addEventListener('click', (e) => {
    const target = e.target as Node;
    if (!contactBtn.contains(target) && !contactList.contains(target)) setContact(false);
  });
}

// --- Popup Compétences (À propos) -------------------------------------------
const skillsPopup = $('[data-skills-popup]');
if (skillsPopup) {
  const panel = $('[data-skills-panel]', skillsPopup)!;
  const close = () => (skillsPopup.hidden = true);
  $('[data-skills-open]')?.addEventListener('click', () => (skillsPopup.hidden = false));
  $('[data-skills-close]', skillsPopup)?.addEventListener('click', close);
  skillsPopup.addEventListener('click', (e) => {
    if (!panel.contains(e.target as Node)) close();
  });
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
}

// --- Vidéo au survol des projets -------------------------------------------
$$('[data-project]').forEach((card) => {
  const video = $<HTMLVideoElement>('video', card);
  if (!video) return;
  card.addEventListener('mouseenter', () => {
    if (!video.src && video.dataset.src) video.src = video.dataset.src;
    video.classList.remove('hidden');
    video.play().catch(() => {});
  });
  card.addEventListener('mouseleave', () => {
    video.classList.add('hidden');
    video.pause();
  });
});

// --- Changement de langue + toast -------------------------------------------
const toasts = {
  fr: {
    title: 'Langue modifiée!',
    description: 'Vous êtes maintenant sur la version française du site.',
    action: 'Annuler',
  },
  en: {
    title: 'Language changed!',
    description: "You're now on the english version on this website.",
    action: 'Undo',
  },
} as const;

$$<HTMLAnchorElement>('a[data-lang-switch]').forEach((a) => {
  a.addEventListener('click', () => {
    try {
      sessionStorage.setItem(
        'sj-toast',
        JSON.stringify({ lng: a.dataset.langSwitch, undo: a.dataset.undo }),
      );
    } catch {}
  });
});

function showToast() {
  let data: { lng: 'fr' | 'en'; undo: string } | null = null;
  try {
    data = JSON.parse(sessionStorage.getItem('sj-toast') || 'null');
    sessionStorage.removeItem('sj-toast');
  } catch {}
  if (!data || !(data.lng in toasts)) return;
  const toast = $('[data-toast]');
  if (!toast) return;
  const copy = toasts[data.lng];
  $('[data-toast-title]', toast)!.textContent = copy.title;
  $('[data-toast-description]', toast)!.textContent = copy.description;
  const action = $<HTMLAnchorElement>('[data-toast-action]', toast)!;
  action.textContent = copy.action;
  action.href = data.undo;
  toast.hidden = false;
  const hide = () => (toast.hidden = true);
  $('[data-toast-close]', toast)?.addEventListener('click', hide);
  window.setTimeout(hide, 5000);
}
window.setTimeout(showToast, 250);

// --- Année du copyright ------------------------------------------------------
$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));
