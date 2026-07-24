import { db } from './firebase-config.js';
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

// Hiển thị danh sách sản phẩm/bài viết trên trang chủ
export async function getProductList(container, limitCount) {
    if (!container) return;
    let htmls = '';
    try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const products = [];
        querySnapshot.forEach((doc) => {
            products.push({
                id: doc.id,
                ...doc.data()
            });
        });

        // Sắp xếp giảm dần theo thời gian tạo (nếu có)
        products.sort((a, b) => {
            const timeA = a.createdAt && a.createdAt.toMillis ? a.createdAt.toMillis() : 0;
            const timeB = b.createdAt && b.createdAt.toMillis ? b.createdAt.toMillis() : 0;
            return timeB - timeA;
        });

        const listToDisplay = limitCount ? products.slice(0, limitCount) : products;

        if (listToDisplay.length === 0) {
            container.innerHTML = '<p class="text-center text-white">Chưa có bài viết lịch sử.</p>';
            return;
        }

        listToDisplay.forEach((product) => {
            const imgSrc = product.image || product.imageUrl || './src/img/logo.png';
            htmls += `
            <div class="card col-md-6 col-lg-4">
                <img src="${imgSrc}" alt="${product.name}">
                <div class="card-body">
                    <h3>${product.name}</h3>
                    <p>${product.detail || ''}</p>
                    <a href="./wars-detail.html?id=${product.id}" class="button mt-auto">
                    Xem chi tiết
                    </a>
                </div>
            </div>
            `;
        });
        container.innerHTML = htmls;

    } catch (error) {
        console.error("Lỗi khi lấy sản phẩm: ", error);
    }
}