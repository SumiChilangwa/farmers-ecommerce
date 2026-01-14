function addToCart(name, price, qtyId) {
  let qty = parseInt(document.getElementById(qtyId).value);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let item = cart.find(p => p.name === name);

  if (item) {
    item.qty += qty;
  } else {
    cart.push({ name, price, qty });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart");
}
