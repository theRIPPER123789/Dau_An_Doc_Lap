import { db } from './firebase-config.js';
import { collection, query, orderBy, limit, getDocs, doc, getDoc, addDoc, updateDoc, where } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";
import { checkSession } from './check_session.js';

// Hiển thị danh sách sản phẩm
export async function getProductList(container, limitCount) {
    let htmls = '';
    try {
        const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'), limit(limitCount));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach((doc) => {
            const product = doc.data();
            const productId = doc.id;
            htmls += `
            <div class="card col-md-6 col-lg-4">
                <img src="${product.image}" alt="${product.name}">
                <div class="card-body">
                    <h3>${product.name}</h3>
                    <p>${product.detail}</p>
                    <a href="./wars-detail.html?id=${productId}" class="button mt-auto">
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