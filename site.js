if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("enter");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".section").forEach(section => observer.observe(section));
}

const floatingBooking = document.querySelector(".floating");
const hero = document.querySelector(".hero");
const finalBooking = document.querySelector("#agendamento");

function updateFloatingBooking() {
  const passedHero = hero.getBoundingClientRect().bottom <= 0;
  const beforeFinalBooking = finalBooking.getBoundingClientRect().top >= window.innerHeight;
  floatingBooking.hidden = !(passedHero && beforeFinalBooking);
}

window.addEventListener("scroll", updateFloatingBooking, { passive: true });
window.addEventListener("resize", updateFloatingBooking);
window.addEventListener("pageshow", updateFloatingBooking);
updateFloatingBooking();
