const fetchData = async () => {
    const response = await fetch("./src//JSON/anh-hung.json");
    const data = await response.json();
    return data.wars;
}

const displayCourses = async (war) => {

    const warContainer = document.getElementById("warsContainer");
    warContainer.innerHTML = "";

    let htmls = "";
    htmls = war.map(war => {
        return `
        <section class="heroes container">
            <h2>Danh Sách Anh Hùng</h2>

            <div class="hero-grid">

            <div class="hero-card">
                <img src="./img/Anh hùng/Trần Hưng Đạo.png">
                <h3>Trần Hưng Đạo</h3>
                <p>Vị anh hùng dân tộc lãnh đạo quân dân Đại Việt 3 lần đánh bại quân Nguyên – Mông.</p>
                <a href="https://www.youtube.com/watch?v=G18c1CZdyFk" target="_blank" class="hero-btn">
                    Xem Video
                </a>
            </div>
        </section>
        `
    }).join("");

    warContainer.innerHTML = htmls;
};

fetchData().then(displayCourses);