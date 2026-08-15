(() => {
  "use strict";

  // TODO: replace with the clinic's real email address, or swap this whole
  // handler for a WhatsApp deep link once a mobile number is available.
  const CLINIC_EMAIL = "clinic@example.com";

  function initContactForm() {
    const form = document.getElementById("contactForm");
    const success = document.getElementById("contactSuccess");
    if (!form || !success) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();
      const subject = `Website enquiry — ${name}`;
      const body = `Name: ${name}\nPhone: ${phone}\nMessage: ${message || "(none)"}`;
      window.location.href =
        `mailto:${CLINIC_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      form.classList.add("hidden");
      success.classList.remove("hidden");
    });
  }

  initContactForm();
})();

