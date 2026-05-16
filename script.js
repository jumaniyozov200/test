const cups = document.querySelectorAll('.cup');

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function animateCups() {
  cups.forEach((cup, index) => {
    const duration = randomBetween(10, 16);
    const offsetX = randomBetween(-40, 40);
    const offsetY = randomBetween(-20, 20);
    cup.animate(
      [
        { transform: `translate(0, 0) rotate(0deg)` },
        { transform: `translate(${offsetX}px, ${offsetY - 20}px) rotate(6deg)` },
        { transform: `translate(0, 0) rotate(0deg)` }
      ],
      {
        duration: duration * 1000,
        iterations: Infinity,
        easing: 'ease-in-out',
        delay: index * 1000
      }
    );
  });
}

window.addEventListener('load', animateCups);