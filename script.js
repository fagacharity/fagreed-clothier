let cart = [];
let total = 0;

function addToCart(btn, name, price) {
  cart.push({ name, price });
  total += price;

  document.getElementById("cart-count").innerText = cart.length;
  document.getElementById("total").innerText = total;

  let li = document.createElement("li");
  li.innerText = name + " - ₦" + price;
  document.getElementById("cart-items").appendChild(li);

  btn.innerText = "Added ✓";
  btn.disabled = true;

  updateWhatsApp();
}

function updateWhatsApp() {
  let message = "Hello Fagreed Clothier,%0AI want to order:%0A";
  cart.forEach(item => {
    message += "- " + item.name + " (₦" + item.price + ")%0A";
  });
  message += "Total: ₦" + total;

  document.getElementById("checkout").href =
    "https://wa.me/2347043022855?text=" + message;
}

function filterProducts(category) {
  document.querySelectorAll(".product").forEach(p => {
    p.style.display =
      category === "all" || p.classList.contains(category)
        ? "block"
        : "none";
  });
}

function searchProducts(text) {
  text = text.toLowerCase();
  document.querySelectorAll(".product").forEach(p => {
    let name = p.querySelector("h4").innerText.toLowerCase();
    p.style.display = name.includes(text) ? "block" : "none";
  });
}
