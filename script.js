// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
        navigation.classList.toggle("show");

        menuToggle.textContent =
            navigation.classList.contains("show") ? "✕" : "☰";
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const copyMessage = document.getElementById("copyMessage").checked;
        const status = document.getElementById("formStatus");

        if (!name || !email || !message) {
            status.textContent = "Please complete all required fields.";
            return;
        }

        const emailSubject = subject || "Website Contact Message";

        const emailBody =
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message;

        let mailLink =
            "mailto:ogutaobed@gmail.com" +
            "?subject=" + encodeURIComponent(emailSubject) +
            "&body=" + encodeURIComponent(emailBody);

        if (copyMessage) {
            mailLink += "&cc=" + encodeURIComponent(email);
        }

        status.textContent =
            "Opening your email application. Please send the message there.";

        window.location.href = mailLink;
    });
}