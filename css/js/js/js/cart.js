function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("cart-items");
  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    container.innerHTML += `
      <p>
        <strong>${item.name}</strong> —
        ${item.qty} × K${item.price}
        <button onclick="removeItem(${index})">Remove</button>
      </p>
    `;
  });

  container.innerHTML += `<h3>Total: K${total}</h3>`;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart"));
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}
