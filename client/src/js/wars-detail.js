import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

const fetchDetailWar = async () => {
    const detailContainer = document.getElementById('war-detail');
    if (!detailContainer) return;

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');

    if (!id) {
        detailContainer.innerHTML = '<p class="text-center text-white mt-4">Không tìm thấy mã bài viết!</p>';
        return;
    }

    try {
        const response = await getDoc(doc(db, "products", id));
        if (!response.exists()) {
            detailContainer.innerHTML = '<p class="text-center text-white mt-4">Bài viết không tồn tại!</p>';
            return;
        }

        const war = response.data();

        detailContainer.innerHTML = `
            <h2 class="war-name">${war.name || war.title}</h2>

            ${war.image || war.imageUrl ? `<div class="text-center mb-4"><img src="${war.image || war.imageUrl}" style="max-width: 100%; max-height: 400px; border-radius: 10px; object-fit: cover;" alt="${war.name || war.title}"></div>` : ''}

            <ul class="nav nav-pills justify-content-center mb-4">
                <li class="nav-item">
                    <button class="nav-link active" data-bs-toggle="pill" data-bs-target="#time">Thời gian</button>
                </li>
                <li class="nav-item">
                    <button class="nav-link" data-bs-toggle="pill" data-bs-target="#process">Quá trình</button>
                </li>
                <li class="nav-item">
                    <button class="nav-link" data-bs-toggle="pill" data-bs-target="#meaning">Ý nghĩa</button>
                </li>
                <li class="nav-item">
                    <button class="nav-link" data-bs-toggle="pill" data-bs-target="#result">Kết quả</button>
                </li>
            </ul>

            <div class="tab-content">
                <div class="tab-pane fade show active" id="time">
                    <p><strong>Thời gian:</strong> ${war.timeline || war.time || 'Đang cập nhật'}</p>
                    <p><strong>Đối thủ:</strong> ${war.enemy || 'Đang cập nhật'}</p>
                    <p><strong>Lãnh đạo:</strong> ${createList(war.leader)}</p>
                    <p><strong>Mô tả:</strong> ${createList(war.detail || war.description)}</p>
                </div>

                <div class="tab-pane fade" id="process">
                    <h4><strong>Quá trình</strong></h4>
                    ${createList(war.process)}

                    <h4><strong>Các giai đoạn</strong></h4>
                    ${createList(war.phases)}
                </div>

                <div class="tab-pane fade" id="meaning">
                    ${createList(war.meaning)}
                </div>

                <div class="tab-pane fade" id="result">
                    <h4><strong>Kết quả</strong></h4>
                    ${createList(war.outcome)}

                    <h4><strong>Tư liệu</strong></h4>
                    ${createList(war.documents)}
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Lỗi khi lấy chi tiết bài viết:", error);
        detailContainer.innerHTML = '<p class="text-center text-white mt-4">Có lỗi xảy ra khi tải dữ liệu!</p>';
    }
};

const createList = (data) => {
    if (!data) return "Chưa cập nhật";

    let arr = Array.isArray(data)
        ? data
        : typeof data === "string"
            ? data.split(/,|\n/)
            : [];

    arr = arr.map(i => i.trim()).filter(i => i);

    if (arr.length === 0) return "Chưa cập nhật";

    return `<ul class="war-list">
        ${arr.map(i => `<li>${i}</li>`).join("")}
    </ul>`;
};

fetchDetailWar();