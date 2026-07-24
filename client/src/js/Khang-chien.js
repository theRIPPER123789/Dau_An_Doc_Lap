import { db } from './firebase-config.js';
import { collection, getDocs, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

const fetchWarsFromFirestore = async () => {
    const warContainer = document.getElementById("warsContainer");
    if (!warContainer) return;

    try {
        let querySnapshot = await getDocs(collection(db, "products"));

        // Khởi tạo dữ liệu vào Firestore nếu bộ sưu tập products chưa có dữ liệu
        if (querySnapshot.empty) {
            try {
                const res = await fetch("./src/JSON/Khang-chien.json");
                const jsonData = await res.json();
                if (jsonData.wars && jsonData.wars.length > 0) {
                    for (const war of jsonData.wars) {
                        await addDoc(collection(db, "products"), {
                            name: war.title,
                            timeline: war.time,
                            enemy: war.enemy,
                            leader: war.leader,
                            detail: war.description,
                            process: war.details && war.details.phases ? war.details.phases.map(p => `${p.period} (${p.title}): ${p.content ? p.content.join('; ') : ''}`).join('\n') : "",
                            meaning: war.details && war.details.meaning ? war.details.meaning.join(', ') : "",
                            outcome: war.details && war.details.result ? war.details.result.join(', ') : "",
                            phases: war.details && war.details.phases ? war.details.phases.map(p => `${p.period} – ${p.title}`).join(', ') : "",
                            documents: war.details && war.details.documents ? war.details.documents.join(', ') : "",
                            image: war.image,
                            imageUrl: war.image,
                            createdAt: serverTimestamp(),
                        });
                    }
                    querySnapshot = await getDocs(collection(db, "products"));
                }
            } catch (seedErr) {
                console.error("Lỗi khi tạo dữ liệu mẫu cho Firestore:", seedErr);
            }
        }

        const wars = [];
        querySnapshot.forEach((doc) => {
            const data = doc.data();
            wars.push({
                id: doc.id,
                title: data.name || data.title,
                description: data.detail || data.description,
                image: data.image || data.imageUrl || './src/img/logo.png'
            });
        });

        if (wars.length === 0) {
            warContainer.innerHTML = "<p class='text-center text-white'>Chưa có dữ liệu kháng chiến.</p>";
            return;
        }

        warContainer.innerHTML = wars.map(war => {
            return `
                <div class="war-card">
                    <img class="war-img" src="${war.image}" alt="${war.title}">
                    <div class="war-content">
                        <h3 class="war-title">${war.title}</h3>
                        <p class="war-desc">${war.description}</p>
                        <a class="btn-detail" href="./wars-detail.html?id=${war.id}">Xem chi tiết</a>
                    </div>
                </div>
            `;
        }).join("");
    } catch (error) {
        console.error("Lỗi khi tải danh sách kháng chiến từ Firestore:", error);
    }
};

fetchWarsFromFirestore();