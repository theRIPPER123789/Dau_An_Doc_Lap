import { db } from './firebase-config.js';
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

const fetchDetailWar = async () => {

    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    
    // const response = await fetch('./src//JSON/Khang-chien.json');
    // const data = await response.json();

    const response = await getDoc(doc(db, "products", id));
    const war = response.data();

    // console.log("Chi tiết chiến tranh:", war);

    const detailContainer = document.getElementById('war-detail');

    if (!war) {
        detailContainer.innerHTML = '<p>Không tìm thấy dữ liệu</p>';
        return;
    }

    detailContainer.innerHTML = `
        <h2 class="war-name">${war.name}</h2>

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
                <p><strong>Thời gian:</strong> ${war.timeline}</p>
                <p><strong>Đối thủ:</strong> ${war.enemy}</p>
                <p><strong>Lãnh đạo:</strong> ${createList(war.leader)}</p>
                <p><strong>Mô tả:</strong> ${createList(war.detail)}</p>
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
};

const createList = (data) => {
    if (!data) return "";

    let arr = Array.isArray(data)
        ? data
        : typeof data === "string"
            ? data.split(/,|\n/)
            : [];

    arr = arr.map(i => i.trim()).filter(i => i);

    return `<ul class="war-list">
        ${arr.map(i => `<li>${i}</li>`).join("")}
    </ul>`;
};

// const createPhases = (phases) => {
//     if (!phases) return "";

//     return phases.map(p => `
//         <div class="phase">
//             <h5>${p.period} – ${p.title}</h5>
//             ${createList(p.content)}
//         </div>
//     `).join("");
// };

fetchDetailWar();