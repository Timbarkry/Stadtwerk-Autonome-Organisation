/* Reveal-Initialisierung + kleine Interaktionen (Thesen-Karten) */
Reveal.initialize({
  width: 1600,
  height: 900,
  margin: 0.03,
  hash: true,
  transition: "fade",
  backgroundTransition: "none",
  controls: true,
  progress: true,
  slideNumber: "c/t",
  plugins: [RevealNotes]
});

/* Thesen-Karten umdrehen */
document.querySelectorAll("[data-these]").forEach(function (card) {
  card.addEventListener("click", function () {
    card.classList.toggle("flipped");
  });
});
