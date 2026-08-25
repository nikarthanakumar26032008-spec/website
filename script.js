/* ================= REGISTRATION ================= */

function openRegistration() {

    const registration =
        document.getElementById("registration");

    registration.style.display = "block";

    registration.scrollIntoView({
        behavior: "smooth"
    });

}


/* ================= EVENT BUTTON ================= */

function showEvent(eventName) {

    alert(
        eventName +
        " details will be available soon! 🎉"
    );

}


/* ================= REGISTRATION FORM ================= */

const registrationForm =
    document.getElementById("registrationForm");


registrationForm.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const phone =
            document.getElementById("phone").value;

        const college =
            document.getElementById("college").value;

        const selectedEvent =
            document.getElementById("event").value;


        alert(
            "Registration Successful! 🎉\n\n" +

            "Name: " + name + "\n" +

            "Email: " + email + "\n" +

            "Phone: " + phone + "\n" +

            "College: " + college + "\n" +

            "Event: " + selectedEvent
        );


        /* Clear the form */

        registrationForm.reset();

    }
);