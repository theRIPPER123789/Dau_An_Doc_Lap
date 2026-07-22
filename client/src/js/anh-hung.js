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
                <img src="${war.image}" alt="${war.name}">
                <h3>${war.name}</h3>
                <p>${war.description}</p>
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