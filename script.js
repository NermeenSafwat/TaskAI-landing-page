// Toggle logic for pricing (Demo)
const cards = document.querySelectorAll(".price-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});

// Simple Scroll behavior
window.onscroll = function () {
  const nav = document.querySelector(".navbar");
  if (window.pageYOffset > 50) {
    nav.style.boxShadow = "0 4px 6px -1px rgba(0,0,0,0.1)";
  } else {
    nav.style.boxShadow = "none";
  }
};
