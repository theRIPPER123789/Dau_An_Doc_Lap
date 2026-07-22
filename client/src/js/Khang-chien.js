


const fetchData = async () => {
    const response = await fetch("./src//JSON/Khang-chien.json");
    const data = await response.json();
    return data.wars;
}

const displayCourses = async (war) => {

    const warContainer = document.getElementById("warsContainer");
    warContainer.innerHTML = "";

    let htmls = "";
    htmls = war.map(war => {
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

    warContainer.innerHTML = htmls;
};

fetchData().then(displayCourses);