const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('section, .card, .stat-card').forEach((section) => {
  section.classList.add('fade-in');
  observer.observe(section);
});
