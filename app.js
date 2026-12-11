const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduced) {
 const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
 }), {threshold: 0.06});
 document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
 document.documentElement.classList.add('motion');
}
document.querySelectorAll('[data-slide]').forEach(button => button.addEventListener('click', () => {
 const gallery = document.getElementById(button.getAttribute('aria-controls'));
 const step = gallery.querySelector('figure').getBoundingClientRect().width + 18;
 const end = gallery.scrollWidth - gallery.clientWidth;
 let next = gallery.scrollLeft + Number(button.dataset.slide) * step;
 if (Number(button.dataset.slide) > 0) next = gallery.scrollLeft >= end - 5 ? 0 : Math.min(next, end);
 else next = gallery.scrollLeft <= 5 ? end : Math.max(0, next);
 gallery.scrollTo({left: next, behavior: reduced ? 'auto' : 'smooth'});
}));
