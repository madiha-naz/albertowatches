(() => {
  const navigation = document.querySelector("#primary-navigation");
  if (!navigation) return;

  const cartLink = document.createElement("a");
  const count = document.createElement("span");
  cartLink.className = "product-cart-link";
  cartLink.href = "cart.html";
  count.className = "product-cart-count";
  count.setAttribute("aria-hidden", "true");
  cartLink.append("Cart ", count);
  navigation.append(cartLink);

  const updateCartCount = () => {
    const itemCount = window.AlbertoWatchCart.read()
      .reduce((total, item) => total + item.quantity, 0);
    count.textContent = String(itemCount);
    cartLink.setAttribute("aria-label", `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);

    if (window.location.pathname.endsWith("/cart.html")) {
      cartLink.setAttribute("aria-current", "page");
    }
  };

  updateCartCount();
  window.addEventListener("alberto-watch-cart-change", updateCartCount);
  window.addEventListener("storage", (event) => {
    if (event.key === "alberto-watch-cart") updateCartCount();
  });
})();
