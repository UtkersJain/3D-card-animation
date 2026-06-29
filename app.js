const cards = [...document.querySelectorAll(".card")];

const positions = [
  { x: -180, z: -80, rotateY: 40, opacity: 0.25 },
  { x: -90, z: -80, rotateY: 40, opacity: 1 },
  { x: 0, z: -80, rotateY: 40, opacity: 1 },
  { x: 90, z: -80, rotateY: 40, opacity: 1 },
  { x: 180, z: -80, rotateY: 40, opacity: 0.4 },
];

function updateCards() {
  cards.forEach((card, index) => {
    const p = positions[index];

    card.style.transform = `
      translateX(${p.x}px)
      translateZ(${p.z}px)
      rotateY(${p.rotateY}deg)
    `;

    const depth = Math.abs(p.z);

    card.style.boxShadow = `
    0 ${depth / 8}px ${depth / 4}px rgba(0,0,0,.15),
    0 ${depth / 4}px ${depth / 2}px rgba(0,0,0,.25),
    0 ${depth / 2}px ${depth}px rgba(0,0,0,.35)
`;

    card.style.opacity = p.opacity;
    card.style.zIndex = 100 - index;
  });
}

updateCards();

setInterval(() => {
  const last = cards.pop();

  cards.unshift(last);

  updateCards();
}, 1800);
