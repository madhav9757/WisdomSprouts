let product = JSON.parse(localStorage.getItem("products")) || [
    {
        id: 1,
        name: "Wireless Headphones",
        discription: "Experience high-quality sound without the wires. Perfect for music lovers on the go.",
        price: 1499,
        image: "data:image/jpeg;base64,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",
    },
    {
        id: 2,
        name: "Smart Watch",
        discription: "Stay connected and track your fitness with our sleek and stylish smartwatch.",
        price: 2499,
        image: "data:image/jpeg;base64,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",
    },
    {
        id: 3,
        name: "Sports Shoes",
        discription: "Run faster and jump higher with our lightweight and durable sports shoes.",
        price: 1999,
        image: "data:image/jpeg;base64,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",
    },
];

if (!localStorage.getItem("products")) {
    localStorage.setItem("products", JSON.stringify(product));
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];


function addProduct(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let price = Number(document.getElementById("price").value);
    let image = document.getElementById("image").value;
    let discription = document.getElementById("discription").value;

    let newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        image: image,
        discription: discription,
    };

    product.push(newProduct);

    localStorage.setItem("products", JSON.stringify(product));

    alert("Product Added Successfully!");

    document.getElementById("product-form").reset();
}


function addToCart(productId) {

    let selectedProduct = product.find((p) => p.id === productId);

    if (selectedProduct) {

        cart.push(selectedProduct);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Product added to cart!");
    }
}


function displayProducts() {

    let productContainer = document.getElementById("product-container");

    if (!productContainer) return;

    productContainer.innerHTML = "";

    product.forEach((element) => {

        productContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card product-card">

                    <img src="${element.image}" class="card-img-top" alt="${element.name}">

                    <div class="card-body text-center">

                        <h5 class="card-title">${element.name}</h5>

                        <p class="card-text">${element.discription}</p>

                        <h5 class="text-success">₹${element.price}</h5>

                        <button class="btn btn-primary"
                            onclick="addToCart(${element.id})">
                            Add to Cart
                        </button>

                    </div>
                </div>
            </div>
        `;
    });
}


function displayCart() {

    let cartContainer = document.getElementById("cart-container");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartContainer.innerHTML += `
            <div class="card p-3 mb-3 shadow-sm">

                <div class="row align-items-center">

                    <div class="col-md-2">
                        <img src="${item.image}" class="img-fluid rounded">
                    </div>

                    <div class="col-md-6">
                        <h5>${item.name}</h5>
                        <p>${item.discription}</p>
                    </div>

                    <div class="col-md-2">
                        <h5 class="text-success">₹${item.price}</h5>
                    </div>

                    <div class="col-md-2">
                        <button class="btn btn-danger"
                            onclick="removeFromCart(${index})">
                            Remove
                        </button>
                    </div>

                </div>

            </div>
        `;
    });

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="text-center">
                <h4>Your Cart is Empty!</h4>
                <p>Looks like you haven't added anything to your cart.</p>
                <a href="index.html" class="btn btn-primary">
                    Continue Shopping
                </a>
            </div>
        `;
    }

    document.getElementById("total-price").innerText = "₹" + total;
}


function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();
}


displayProducts();
displayCart();
