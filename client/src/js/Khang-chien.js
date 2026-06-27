const fetchData = async () => {
    const response = await fetch("./data/Khang-chien.json");
    const data = await response.json();
    return data.wars;
}

const displayCourses = async (war) => {

    const coursesContainer = document.getElementById("warsContainer");
    coursesContainer.innerHTML = "";

    let htmls = "";
    htmls = courses.map(war => {
        return `
            <div class="war-card">

                <img class="war-img" src="${war.image}" alt="${war.title}">

                <div class="war-content">

                    <h3 class="war-title">${war.title}</h3>

                    <p class="war-desc">${war.description}</p>

                    <a class="btn-detail" href="./wars-detail.html?id=${war.id}">Xem chi tiết</a>

                </div>

            </div>
        `
    }).join("");

    coursesContainer.innerHTML = htmls;
};

fetchData().then(displayCourses);