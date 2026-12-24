const btn = document.getElementById("loadProductsBtn");
const productContainer = document.getElementById("productContainer");

const products = [
  { name: "Keyboard", price: "₹799" },
  { name: "Mouse", price: "₹399" },
  { name: "Monitor", price: "₹8,999" },
];

btn.addEventListener("click", () => {
  productContainer.innerHTML = products
    .map(
      (item) => `
      <div class="col-md-4">
        <div class="card bg-black border-secondary h-100">
          <div class="card-body d-flex flex-column justify-content-between">
            <div>
              <h5 class="card-title">${item.name}</h5>
              <p class="card-text text-secondary fs-5">${item.price}</p>
            </div>
            <button class="btn btn-outline-light mt-3">Buy Now</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
});