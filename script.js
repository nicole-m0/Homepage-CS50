const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        formStatus.textContent = "Your message was not sent. This demo form is not connected to a mail service yet.";
        formStatus.classList.remove("d-none");
    });
}