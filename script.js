const topbar = document.querySelector('.topbar');

window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 8;
  topbar.style.borderBottomColor = isScrolled
    ? 'rgba(255,255,255,0.22)'
    : 'rgba(255,255,255,0.12)';
});

document.querySelector('.order-form button')?.addEventListener('click', () => {
  const name = document.querySelector('input[name="name"]')?.value?.trim();
  alert(
    name
      ? `Дякуємо, ${name}! Ми скоро зв'яжемося з вами.`
      : 'Дякуємо! Ми скоро зв\'яжемося з вами.'
  );
});
