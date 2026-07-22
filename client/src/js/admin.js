import { auth, db } from "./firebase-config.js";
import { collection, getDocs, addDoc, deleteDoc, doc, serverTimestamp, where, query } from 'https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js';
import { checkSession } from './check_session.js';

let userSession = JSON.parse(localStorage.getItem('user_session'));
checkSession();

document.addEventListener("DOMContentLoaded", async () => {
    try {
        if (!userSession) {
            alert("Vui lòng đăng nhập để truy cập!");
            window.location.href = "./index.html";
            return;
        }

        const email = userSession.user.email;
        const q = query(collection(db, "users"), where("email", "==", email));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            alert("Không tìm thấy người dùng!");
            window.location.href = "./index.html";
            return;
        }

        querySnapshot.forEach((doc) => {
            const user = doc.data();
            if (user.role_id !== 1) {
                alert("Bạn không có quyền truy cập!");
                window.location.href = "./index.html";
            }
        });

        await loadProducts();

    } catch (err) {
        console.error("Lỗi khi thêm sản phẩm:", err);
        alert("Có lỗi xảy ra khi thêm sản phẩm!");
    }
})


// Hiển thị sản phẩm 
async function loadProducts() {
    try {
        const productTableBody = document.getElementById("product-table-body");
        let htmls = "";
        let index = 1;
        const querySnapshot = await getDocs(collection(db, "products"));

        querySnapshot.forEach((doc) => {
            const product = doc.data();
            htmls += `
        <tr class="product-item text-center">
             <th>${index}</th>
                <td>
            <img src="${product.image}" alt="${product.name}" class="product-image">
             </td>

            <td>${product.name}</td>


            <td>${product.detail}</td>

            <td>${product.createdAt
                    ? product.createdAt.toDate().toLocaleDateString("vi-VN")
                    : "Chưa có"
                }</td>

                <td>
                    <button class="btn btn-warning btn-sm">
                        Sửa
                    </button>

                    <button class="btn btn-danger btn-sm btn-delete-product" data-id="${doc.id}">
                        Xóa
                    </button>
                </td>
        </tr>
      `;
            index++;
        });

        productTableBody.innerHTML = htmls;

        document.querySelectorAll(".btn-delete-product").forEach((btn) => {
            btn.addEventListener("click", async () => {
                const productId = btn.getAttribute("data-id");
                if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
                    try {
                        await deleteDoc(doc(db, "products", productId));
                        alert("Xóa sản phẩm thành công!");
                        await loadProducts();
                    } catch (error) {
                        console.error("Lỗi khi xóa sản phẩm:", error);
                        alert("Có lỗi xảy ra khi xóa sản phẩm!");
                    }
                }
            });
        });
    } catch (error) {
        console.error("Lỗi khi tải danh sách sản phẩm:", error);
    }
}

// Thêm sản phẩm 
document.getElementById('product-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const productName = document.getElementById("war-title").value;
    const productTimeline = document.getElementById("war-timeline").value;
    const productEnemy = document.getElementById("war-enemy").value;
    const productLeader = document.getElementById("war-leader").value;
    const productDetail = document.getElementById("war-description").value;
    const productProcess = document.getElementById("war-process").value;
    const productMeaning = document.getElementById("war-meaning").value;
    const productOutcome = document.getElementById("war-outcome").value;
    const productPhases = document.getElementById("war-phases").value;
    const productDocuments = document.getElementById("war-documents").value;

    if (!productName || !productTimeline || !productEnemy || !productLeader || !productDetail || !productProcess || !productMeaning || !productOutcome || !productPhases || !productDocuments) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    try {
        await addDoc(collection(db, "products"), {
            name: productName,
            timeline: productTimeline,
            enemy: productEnemy,
            leader: productLeader,
            detail: productDetail,
            process: productProcess,
            meaning: productMeaning,
            outcome: productOutcome,
            phases: productPhases,
            documents: productDocuments,
            imageUrl: "",
            createdAt: serverTimestamp(),
        });

        alert("Thêm sản phẩm thành công!");
        document.getElementById("product-form").reset();
        await loadProducts();
    } catch (error) {
        console.error("Lỗi khi thêm sản phẩm:", error);
        alert("Có lỗi xảy ra khi thêm sản phẩm!");
    }
});

loadProducts();