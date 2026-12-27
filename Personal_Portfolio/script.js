
// Contact Form Functionality
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = contactForm.querySelector(
        'input[type="text"]'
    ).value;

    alert("Thank you, " + name + "! Your message form was submitted successfully.");

    contactForm.reset();
});
