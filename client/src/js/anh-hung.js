import { db } from './firebase-config.js';
import { collection, getDocs, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-firestore.js";

const fetchHeroesFromFirestore = async () => {
    const heroesContainer = document.getElementById("heroesContainer");
    if (!heroesContainer) return;

    try {
        let querySnapshot = await getDocs(collection(db, "heroes"));

        // Khởi tạo dữ liệu mẫu anh hùng vào Firestore nếu bộ sưu tập chưa có dữ liệu
        if (querySnapshot.empty) {
            try {
                const res = await fetch("./src/JSON/anh-hung.json");
                const jsonData = await res.json();
                if (jsonData.heroes && jsonData.heroes.length > 0) {
                    for (const hero of jsonData.heroes) {
                        await addDoc(collection(db, "heroes"), {
                            name: hero.name,
                            time: hero.time,
                            role: hero.role,
                            image: hero.image,
                            description: hero.description,
                            details: hero.details || {},
                            videoUrl: hero.videoUrl || "https://www.youtube.com/watch?v=G18c1CZdyFk",
                            createdAt: serverTimestamp()
                        });
                    }
                    querySnapshot = await getDocs(collection(db, "heroes"));
                }
            } catch (seedErr) {
                console.error("Lỗi khi tạo dữ liệu anh hùng mẫu vào Firestore:", seedErr);
            }
        }

        const heroes = [];
        querySnapshot.forEach((doc) => {
            heroes.push({
                id: doc.id,
                ...doc.data()
            });
        });

        if (heroes.length === 0) {
            heroesContainer.innerHTML = "<p class='text-center text-white'>Chưa có dữ liệu danh sách anh hùng.</p>";
            return;
        }

        heroesContainer.innerHTML = heroes.map(hero => `
            <div class="hero-card">
                <img src="${hero.image || './src/img/logo.png'}" alt="${hero.name}">
                <h3>${hero.name}</h3>
                <p style="color: #E50914; font-weight: bold; margin-bottom: 5px;">${hero.role || ''} (${hero.time || ''})</p>
                <p>${hero.description}</p>
                <a href="${hero.videoUrl || 'https://www.youtube.com/watch?v=G18c1CZdyFk'}" target="_blank" class="hero-btn">
                    Xem Video
                </a>
            </div>
        `).join("");
    } catch (error) {
        console.error("Lỗi khi tải danh sách anh hùng từ Firestore:", error);
    }
};

fetchHeroesFromFirestore();