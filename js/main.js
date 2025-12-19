function makeSlider({
  track,
  cardsSelector,
  dotsWrap,
  prevBtn,
  nextBtn,
  perView = 1,
  mode = "centerActive" // "centerActive" for offer, "paging" for testimonials
}) {
  const cards = Array.from(track.querySelectorAll(cardsSelector));
  let index = 0;

  // build dots
  dotsWrap.innerHTML = "";
  const dots = cards.map((_, i) => {
    const b = document.createElement("button");
    b.className = "dot";
    b.type = "button";
    b.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(b);
    return b;
  });

  function clamp(i) {
    if (i < 0) return cards.length - 1;
    if (i >= cards.length) return 0;
    return i;
  }

  function setActiveDot() {
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  function setOfferActiveCard() {
    cards.forEach((c, i) => c.classList.toggle("is-active", i === index));
  }

  function applyTransform() {
    if (mode === "paging") {
      // testimonials: 1 card per view, slide full width
      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap || "0");
      const step = cardWidth + gap;
      track.style.transform = `translateX(${-(step * index)}px)`;
      return;
    }

    // offer: keep three visible, center active
    // move by (cardWidth+gap) to center the active (middle)
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap || "0");
    const step = cardWidth + gap;

    // active should visually be center slot (index 1 in viewport)
    // shift so that selected card goes to middle: translate = -(index - 1) * step
    track.style.transform = `translateX(${-(index - 1) * step}px)`;
  }

  function goTo(i) {
    index = clamp(i);
    setActiveDot();
    if (mode === "centerActive") setOfferActiveCard();
    applyTransform();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  nextBtn.addEventListener("click", next);
  prevBtn.addEventListener("click", prev);

  // handle resize -> recompute transform
  window.addEventListener("resize", () => applyTransform());

  // init
  setActiveDot();
  if (mode === "centerActive") setOfferActiveCard();
  applyTransform();

  return { goTo, next, prev };
}

/* ================= OFFER SLIDER ================= */
const offerTrack = document.getElementById("offerTrack");
const offerDots = document.getElementById("offerDots");
const offerPrev = document.getElementById("offerPrev");
const offerNext = document.getElementById("offerNext");

makeSlider({
  track: offerTrack,
  cardsSelector: ".offer-card",
  dotsWrap: offerDots,
  prevBtn: offerPrev,
  nextBtn: offerNext,
  mode: "centerActive"
});

/* ================= TESTIMONIAL SLIDER ================= */
const testiTrack = document.getElementById("testiTrack");
const testiDots = document.getElementById("testiDots");
const testiPrev = document.getElementById("testiPrev");
const testiNext = document.getElementById("testiNext");

makeSlider({
  track: testiTrack,
  cardsSelector: ".testi-card",
  dotsWrap: testiDots,
  prevBtn: testiPrev,
  nextBtn: testiNext,
  mode: "paging"
});
