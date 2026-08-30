// MOBILE MENU

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}


// PRODUCT FILTER

function filterProducts(category) {

    const products = document.querySelectorAll(".product-card");
    const buttons = document.querySelectorAll(".filter");

    buttons.forEach(button => {
        button.classList.remove("active");
    });

    event.target.classList.add("active");

    products.forEach(product => {

        if (category === "all" ||
            product.dataset.category === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });
}


// ADD TO BAG

function addToCart(productName) {

    alert(productName + " has been added to your bag! ✨");

}


// NEWSLETTER

function subscribe() {

    const email = document.getElementById("email").value;

    if (email === "") {

        alert("Please enter your email address.");

    } else {

        alert("Thank you for joining the Glow Club! ✨");

        document.getElementById("email").value = "";

    }
}


// CONTACT FORM

function submitForm(event) {

    event.preventDefault();

    alert("Thank you for contacting Glow & Co.! 💗");

    event.target.reset();

}