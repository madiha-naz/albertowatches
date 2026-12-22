const cartStorageKey = "alberto-watch-cart";
const cartItemsContainer = document.querySelector("#cart-items");
const cartEmptyMessage = document.querySelector("#cart-empty");
const billingPanel = document.querySelector("#billing-panel");
const subtotalElement = document.querySelector("#cart-subtotal");
const billingForm = document.querySelector("#billing-form");
const billingFeedback = document.querySelector("#billing-feedback");

const readCart = () => {
  const savedCart = localStorage.getItem(cartStorageKey);
  if (!savedCart) return [];

  const cart = JSON.parse(savedCart);
  if (!Array.isArray(cart)) throw new Error("The saved shopping cart is invalid.");
  return cart;
};

const saveCart = (cart) => {
  localStorage.setItem(cartStorageKey, JSON.stringify(cart));
};

const formatPrice = (priceInCents) => new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
}).format(priceInCents / 100);

const renderCart = () => {
  const cart = readCart();
  cartItemsContainer.replaceChildren();
  cartEmptyMessage.hidden = cart.length > 0;
  billingPanel.hidden = cart.length === 0;

  let subtotal = 0;
  cart.forEach((item) => {
    if (!Number.isInteger(item.id) || typeof item.name !== "string" ||
      typeof item.image !== "string" || !Number.isInteger(item.price) ||
      !Number.isInteger(item.quantity) || item.quantity < 1) {
      throw new Error("A saved shopping cart item is invalid.");
    }

    subtotal += item.price * item.quantity;
    const row = document.createElement("article");
    row.className = "cart-item";
    row.dataset.productId = String(item.id);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;

    const details = document.createElement("div");
    details.className = "cart-item__details";
    const name = document.createElement("h3");
    name.textContent = item.name;
    const category = document.createElement("p");
    category.textContent = item.category;
    const price = document.createElement("p");
    price.className = "cart-item__price";
    price.textContent = formatPrice(item.price);
    details.append(name, category, price);

    const controls = document.createElement("div");
    controls.className = "cart-item__controls";
    const quantityLabel = document.createElement("label");
    quantityLabel.textContent = "Qty";
    const quantityInput = document.createElement("input");
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.step = "1";
    quantityInput.value = String(item.quantity);
    quantityInput.setAttribute("aria-label", `Quantity for ${item.name}`);
    quantityLabel.append(quantityInput);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "cart-item__remove";
    removeButton.dataset.removeItem = "";
    removeButton.textContent = "Remove";
    controls.append(quantityLabel, removeButton);
    row.append(image, details, controls);
    cartItemsContainer.append(row);
  });

  subtotalElement.textContent = formatPrice(subtotal);
};

cartItemsContainer.addEventListener("change", (event) => {
  if (!(event.target instanceof HTMLInputElement)) return;
  const row = event.target.closest("[data-product-id]");
  const quantity = Number(event.target.value);
  if (!row || !Number.isInteger(quantity) || quantity < 1) {
    renderCart();
    return;
  }

  const productId = Number(row.dataset.productId);
  const cart = readCart();
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) throw new Error(`Shopping cart item ${productId} was not found.`);
  item.quantity = quantity;
  saveCart(cart);
  renderCart();
});

cartItemsContainer.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const removeButton = event.target.closest("[data-remove-item]");
  if (!removeButton) return;

  const row = removeButton.closest("[data-product-id]");
  const productId = Number(row.dataset.productId);
  saveCart(readCart().filter((item) => item.id !== productId));
  renderCart();
});

billingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!billingForm.reportValidity()) return;

  billingFeedback.textContent = "This is a demo checkout. Your billing details were not sent or stored, and no payment was processed. Please contact our team to arrange a purchase.";
  billingFeedback.hidden = false;
});

renderCart();
