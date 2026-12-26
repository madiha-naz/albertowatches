(() => {
  const storageKey = "alberto-watch-cart";
  const isValidItem = (item) => item && Number.isInteger(item.id) && item.id > 0 &&
    typeof item.name === "string" && typeof item.category === "string" &&
    typeof item.image === "string" && item.image.length > 0 &&
    Number.isInteger(item.price) && item.price >= 0 &&
    Number.isInteger(item.quantity) && item.quantity > 0;

  window.AlbertoWatchCart = {
    read() {
      const savedCart = localStorage.getItem(storageKey);
      if (!savedCart) return [];

      try {
        const cart = JSON.parse(savedCart);
        return Array.isArray(cart) && cart.every(isValidItem) ? cart : [];
      } catch {
        return [];
      }
    },
    save(cart) {
      localStorage.setItem(storageKey, JSON.stringify(cart));
      window.dispatchEvent(new Event("alberto-watch-cart-change"));
    }
  };
})();
