// Animações com tempos diferentes
document.querySelectorAll('.planeta').forEach(planeta => {
  planeta.style.animationDuration = `${Math.random() * 4 + 6}s`;
});

// Estrelas discretas
const stars = document.createElement('div');
stars.classList.add('stars');
document.body.appendChild(stars);

for (let i = 0; i < 100; i++) {
  const star = document.createElement('span');
  star.style.left = Math.random() * 100 + '%';
  star.style.top = Math.random() * 100 + '%';
  star.style.animationDelay = Math.random() * 6 + 's';
  stars.appendChild(star);
}