const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');
const drawer = document.querySelector('.menu-drawer');
const mobile = window.matchMedia('(max-width: 720px)');

menuToggle.hidden = false;

menuToggle.addEventListener('click', () => {
  drawer.append(navigation);
  menuToggle.setAttribute('aria-expanded', 'true');
  drawer.showModal();
});

drawer.addEventListener('close', () => {
  menuToggle.after(navigation);
  menuToggle.setAttribute('aria-expanded', 'false');
  if (mobile.matches) menuToggle.focus({ preventScroll: true });
});

drawer.addEventListener('click', (event) => {
  const outside = event.target === drawer && event.clientX < drawer.getBoundingClientRect().left;
  if (outside || event.target.closest('a[href^="#"]')) {
    drawer.close();
  }
});

mobile.addEventListener('change', (event) => {
  if (!event.matches && drawer.open) drawer.close();
});
