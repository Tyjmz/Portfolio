const CONTACT_ENDPOINT = "https://formspree.io/f/xzerjzel";
const contactForm = document.querySelector("[data-contact-form]");
const contactStatus = document.querySelector("#contact-status");

if (contactForm && contactStatus) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    contactStatus.dataset.state = "sending";
    contactStatus.setAttribute("role", "status");
    contactStatus.textContent = "Sending your message…";
    if (submitButton) submitButton.disabled = true;

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body: new FormData(contactForm),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error(`Contact endpoint returned ${response.status}`);
      }

      // Reset only after a successful response so a failed submission stays editable.
      contactForm.reset();
      contactStatus.dataset.state = "success";
      contactStatus.textContent = "Thanks for your message. It’s been sent!";
    } catch (error) {
      console.error("Contact form submission failed.", error);
      contactStatus.dataset.state = "error";
      // Alert failures so assistive technology announces them immediately.
      contactStatus.setAttribute("role", "alert");
      contactStatus.textContent = "I couldn’t send your message just now. Please try again or connect with me on LinkedIn.";
    } finally {
      if (submitButton) submitButton.disabled = false;
    }
  });
}
