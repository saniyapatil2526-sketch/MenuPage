// 1. Reservation Form Handling
const reservationForm = document.querySelector(".reservation form");

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Stops the page from refreshing

    // Get all input fields inside the form in order
    const inputs = reservationForm.querySelectorAll("input");
    const name = inputs[0].value.trim();
    const phone = inputs[1].value.trim();
    const guests = inputs[2].value.trim();
    const date = inputs[3].value;
    const time = inputs[4].value;

    // Basic validation to make sure no field is empty
    if (name === "" || phone === "" || guests === "" || date === "" || time === "") {
        alert("Please fill in all fields to book your table.");
        return;
    }

    // Show confirmation message and clear the form
    alert(
        "Thank you, " + name + "!\n" +
        "Your table for " + guests + " guest(s) on " + date + " at " + time + " is confirmed."
    );
    reservationForm.reset();
});


// 2. Smooth Scroll Navigation for Bottom Links
const navLinks = document.querySelectorAll(".contact ul li");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        const text = link.textContent.trim().toLowerCase();

        if (text === "home") {
            document.querySelector(".intro").scrollIntoView({ behavior: "smooth" });
        } else if (text === "menu") {
            document.querySelector(".menu-categories").scrollIntoView({ behavior: "smooth" });
        } else if (text === "history") {
            alert("Petal & Crump has been serving fresh, authentic dishes since 2026!");
        } else if (text === "contact") {
            document.querySelector(".reservation").scrollIntoView({ behavior: "smooth" });
        }
    });
});


// 3. Click a Menu Item to See Quick Order Info
const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {
    item.style.cursor = "pointer"; // Shows hand cursor on hover

    item.addEventListener("click", function () {
        const dishName = item.querySelector(".item-name").textContent;
        const dishPrice = item.querySelector(".item-price").textContent;

        alert("Selected: " + dishName + " (" + dishPrice + ")\nAsk your server or book a table below to order!");
    });
});