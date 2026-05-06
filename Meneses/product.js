import { products } from "./sourcefile.js";

let html = "";

products.forEach(
    (product) =>
    (html += `
        <div class= "product-container">
            <p class="Product-name">${product.productName}</p>
            <p>${product.price}</p>
            <p>${product.quantity}</p>
            <p>${product.isAvailable ? "Available" : "Not available"}</p>
            <button class="add-button" onclick="addToCart(${product.price})">add to cart</button>
        </div>
    `),
);

document.getElementById("products-parent").innerHTML = html;