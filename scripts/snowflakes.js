document.addEventListener('DOMContentLoaded', () => {
    if(window.innerWidth > 600) createSnow();
})

function createSnow() {
    setTimeout(() => {
        generateSnowflakes();
        createSnow();
    }, rand(500, 1000))
}

function generateSnowflakes() {
    const snow = document.createElement("img");
    snow.classList.add("snowflakes");
    const randIndex = rand(1, 7)
    snow.src = `svg/snow${randIndex}.svg`;
    snow.style.width = `${rand(20, 50)}px`;
    snow.style.setProperty("--start-left", `${rand(0, 100)}vw`);
    const duration = rand(20, 35);
    snow.style.setProperty("--fall-duration", `${duration}s`);
    document.body.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);
}

const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;