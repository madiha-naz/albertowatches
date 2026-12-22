const watchProducts = [
  { name: "The Aurelia", category: "Luxury", price: "$480", description: "Elegant lines and a quietly polished presence.", image: "image/WhatsApp Image 2026-12-17 at 1.51.57 PM.jpeg" },
  { name: "The Heritage", category: "Vintage", price: "$360", description: "A timeless silhouette with a lived-in spirit.", image: "WhatsApp Image 2026-12-17 at 1.51.58 PM.jpeg" },
  { name: "The Regent", category: "Luxury", price: "$525", description: "Understated refinement for moments worth marking.", image: "image/WhatsApp Image 2026-12-17 at 1.51.59 PM (1).jpeg" },
  { name: "The Foundry", category: "Vintage", price: "$395", description: "Classic character with an easy everyday feel.", image: "image/WhatsApp Image 2026-12-17 at 1.51.59 PM.jpeg" },
  { name: "The Meridian", category: "Luxury", price: "$590", description: "Balanced proportions with a polished finish.", image: "image/WhatsApp Image 2026-12-17 at 1.52.00 PM.jpeg" },
  { name: "The Archive", category: "Vintage", price: "$340", description: "A warm nod to enduring design.", image: "image/WhatsApp Image 2026-12-17 at 1.52.01 PM (1).jpeg" },
  { name: "The Solstice", category: "Luxury", price: "$625", description: "A distinctive detail for a considered collection.", image: "image/WhatsApp Image 2026-12-17 at 1.52.01 PM.jpeg" },
  { name: "The Old Town", category: "Vintage", price: "$375", description: "Easy elegance inspired by another time.", image: "image/WhatsApp Image 2026-12-17 at 1.52.02 PM.jpeg" },
  { name: "The Grandview", category: "Luxury", price: "$710", description: "Confident simplicity, made to be worn often.", image: "image/WhatsApp Image 2026-12-17 at 1.52.03 PM (1).jpeg" },
  { name: "The Keepsake", category: "Vintage", price: "$420", description: "For the stories that stay with you.", image: "image/WhatsApp Image 2026-12-17 at 1.52.03 PM.jpeg" },
  { name: "The Palazzo", category: "Luxury", price: "$680", description: "A refined finish with a little more presence.", image: "image/WhatsApp Image 2026-12-17 at 1.52.04 PM.jpeg" },
  { name: "The Wayfarer", category: "Vintage", price: "$450", description: "Classic styling for wherever the day takes you.", image: "image/WhatsApp Image 2026-12-17 at 1.52.05 PM (1).jpeg" },
  { name: "The Monarch", category: "Luxury", price: "$740", description: "Elegant proportions and a timeless mood.", image: "image/WhatsApp Image 2026-12-17 at 1.52.05 PM.jpeg" },
  { name: "The Timekeeper", category: "Vintage", price: "$385", description: "A familiar classic with its own personality.", image: "image/WhatsApp Image 2026-12-17 at 1.52.06 PM.jpeg" },
  { name: "The Astoria", category: "Luxury", price: "$820", description: "Graceful design with a subtle statement.", image: "image/WhatsApp Image 2026-12-17 at 1.52.07 PM (1).jpeg" },
  { name: "The Centennial", category: "Vintage", price: "$460", description: "Inspired by the enduring appeal of a classic.", image: "image/WhatsApp Image 2026-12-17 at 1.52.07 PM.jpeg" },
  { name: "The Echelon", category: "Luxury", price: "$895", description: "Distinctive polish for a special occasion or none.", image: "image/WhatsApp Image 2026-12-17 at 1.52.08 PM.jpeg" },
  { name: "The Storyteller", category: "Vintage", price: "$510", description: "Old-world charm, ready for new memories.", image: "image/WhatsApp Image 2026-12-17 at 1.52.10 PM.jpeg" },
  { name: "The Sovereign", category: "Luxury", price: "$960", description: "A graceful profile with lasting appeal.", image: "image/WhatsApp Image 2026-12-17 at 1.52.11 PM (1).jpeg" },
  { name: "The Workshop", category: "Vintage", price: "$545", description: "Purposeful character with a timeless feel.", image: "image/WhatsApp Image 2026-12-17 at 1.52.11 PM.jpeg" },
  { name: "The Bellamy", category: "Luxury", price: "$780", description: "Modern ease with a touch of refinement.", image: "image/WhatsApp Image 2026-12-17 at 1.52.12 PM (1).jpeg" },
  { name: "The Daymark", category: "Vintage", price: "$575", description: "A considered companion for every day.", image: "image/WhatsApp Image 2026-12-17 at 1.52.12 PM.jpeg" },
  { name: "The Valour", category: "Luxury", price: "$1,050", description: "Strong lines and an unmistakably polished look.", image: "image/WhatsApp Image 2026-12-17 at 1.52.13 PM (1).jpeg" },
  { name: "The Lasting Hour", category: "Vintage", price: "$630", description: "Vintage-inspired style with a personal touch.", image: "image/WhatsApp Image 2026-12-17 at 1.52.13 PM (2).jpeg" },
  { name: "The Evermore", category: "Luxury", price: "$1,180", description: "A timeless finishing touch for your collection.", image: "image/WhatsApp Image 2026-12-17 at 1.52.13 PM.jpeg" }
];

const cartStorageKey = "alberto-watch-cart";
const cartLink = document.createElement("a");
cartLink.className = "product-cart-link";
cartLink.href = "cart.html";
cartLink.setAttribute("aria-label", "Shopping cart, 0 items");
cartLink.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>Cart</span><span class="product-cart-count" aria-hidden="true">0</span>';

const primaryNavigation = document.querySelector("#primary-navigation");
if (primaryNavigation) primaryNavigation.append(cartLink);

const readCart = () => {
  const savedCart = localStorage.getItem(cartStorageKey);
  if (!savedCart) return [];

  const cart = JSON.parse(savedCart);
  if (!Array.isArray(cart)) throw new Error("The saved shopping cart is invalid.");
  return cart;
};

const updateCartCount = () => {
  const itemCount = readCart().reduce((total, item) => total + item.quantity, 0);
  const count = cartLink.querySelector(".product-cart-count");
  count.textContent = String(itemCount);
  cartLink.setAttribute("aria-label", `Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`);
};

updateCartCount();

const productDetail = document.querySelector("[data-product-number]");

if (productDetail) {
  const productNumber = Number(productDetail.dataset.productNumber);
  const product = watchProducts[productNumber - 1];

  if (!Number.isInteger(productNumber) || !product) {
    throw new Error(`Unknown watch product number: ${productDetail.dataset.productNumber}`);
  }

  const productImage = document.querySelector("#product-image");
  const productName = document.querySelector("#product-name");
  const productCategory = document.querySelector("#product-category");
  const productDescription = document.querySelector("#product-description");
  const productPrice = document.querySelector("#product-price");
  const productReference = document.querySelector("#product-reference");

  document.title = `${product.name} | Alberto Watch Company`;
  productImage.src = product.image;
  productImage.alt = product.name;
  productName.textContent = product.name;
  productCategory.textContent = `${product.category} collection`;
  productDescription.textContent = product.description;
  productPrice.textContent = product.price;
  productReference.textContent = `AWC-${String(productNumber).padStart(3, "0")}`;

  const addToCartButton = document.createElement("button");
  addToCartButton.className = "button button--gold product-add-to-cart";
  addToCartButton.type = "button";
  addToCartButton.setAttribute("aria-label", `Add ${product.name} to cart and continue to checkout`);
  addToCartButton.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>Add to cart</span>';
  addToCartButton.addEventListener("click", () => {
    const cart = readCart();
    const existingItem = cart.find((item) => item.id === productNumber);
    const priceInCents = Number(product.price.replace(/[$,]/g, "")) * 100;
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: productNumber,
        name: product.name,
        category: product.category,
        price: priceInCents,
        image: product.image,
        quantity: 1
      });
    }

    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    window.location.href = "cart.html";
  });
  document.querySelector(".product-detail-actions").prepend(addToCartButton);

  const previousProduct = watchProducts[(productNumber - 2 + watchProducts.length) % watchProducts.length];
  const nextProduct = watchProducts[productNumber % watchProducts.length];
  const previousLink = document.querySelector("#previous-product");
  const nextLink = document.querySelector("#next-product");
  previousLink.href = `productpage${((productNumber - 2 + watchProducts.length) % watchProducts.length) + 1}.html`;
  previousLink.textContent = `← ${previousProduct.name}`;
  nextLink.href = `productpage${(productNumber % watchProducts.length) + 1}.html`;
  nextLink.textContent = `${nextProduct.name} →`;

  const recommendations = document.querySelector("#similar-products");
  const similarProducts = watchProducts
    .map((item, index) => ({ ...item, number: index + 1 }))
    .filter((item) => item.category === product.category && item.number !== productNumber);
  const startIndex = similarProducts.findIndex((item) => item.number > productNumber);
  const orderedSimilarProducts = startIndex === -1
    ? similarProducts
    : [...similarProducts.slice(startIndex), ...similarProducts.slice(0, startIndex)];

  orderedSimilarProducts.slice(0, 3).forEach((item) => {
    const card = document.createElement("article");
    card.className = "similar-product";

    const link = document.createElement("a");
    link.className = "similar-product__image";
    link.href = `productpage${item.number}.html`;
    link.setAttribute("aria-label", `View ${item.name} details`);

    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    image.loading = "lazy";
    link.append(image);

    const category = document.createElement("p");
    category.className = "similar-product__category";
    category.textContent = item.category;

    const name = document.createElement("h3");
    const nameLink = document.createElement("a");
    nameLink.href = `productpage${item.number}.html`;
    nameLink.textContent = item.name;
    name.append(nameLink);

    const price = document.createElement("p");
    price.className = "similar-product__price";
    price.textContent = item.price;

    card.append(link, category, name, price);
    recommendations.append(card);
  });
}
