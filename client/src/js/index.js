import { getProductList } from "./get-products.js";

document.addEventListener("DOMContentLoaded", () => {
    const productContainer = document.querySelector("#product-list");
    productContainer.innerHTML = '<p>Đang tải sản phẩm...</p>';
    getProductList(productContainer, 4);
});