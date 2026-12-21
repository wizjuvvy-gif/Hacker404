const grid = document.querySelector("#products");
const search = document.querySelector("#search");
const filters = [...document.querySelectorAll(".filter")];
let activeCategory = "All";

function renderProducts() {
  const term = search.value.trim().toLowerCase();
  const visible = products.filter(product =>
    (activeCategory === "All" || product.category === activeCategory) &&
    `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(term)
  );

  grid.innerHTML = visible.length ? visible.map(product => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${escapeHtml(product.symbol || "LR")}</div>
      <div class="product-info">
        <span class="category">${escapeHtml(product.category)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p>${escapeHtml(product.description)}</p>
        <div class="price">${escapeHtml(product.price)}</div>
        <a href="mailto:YOUR-EMAIL@example.com?subject=${encodeURIComponent("Enquiry: " + product.name)}">Enquire about this product →</a>
      </div>
    </article>`).join("") : "<p>No products match your search.</p>";
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
}
filters.forEach(button => button.addEventListener("click", () => {
  activeCategory = button.dataset.category;
  filters.forEach(item => item.classList.toggle("active", item === button));
  renderProducts();
}));
search.addEventListener("input", renderProducts);
document.querySelector("#year").textContent = new Date().getFullYear();
renderProducts();
