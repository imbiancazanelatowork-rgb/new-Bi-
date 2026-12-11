// Preencha com o número confirmado, incluindo país e DDD.
const whatsappNumber = "";
const dialog = document.querySelector("dialog");
for (const link of document.querySelectorAll("[data-whatsapp]")) {
  if (/^[1-9]\d{7,14}$/.test(whatsappNumber)) {
    link.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("Olá, Dra. Bianca! Gostaria de agendar minha primeira consulta.");
    document.querySelector("#contact-status").textContent = "WhatsApp: +" + whatsappNumber;
  } else {
    link.addEventListener("click", event => {
      if (!dialog.showModal) return;
      event.preventDefault();
      dialog.showModal();
    });
  }
}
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
