document.addEventListener("DOMContentLoaded", function () {
    const clock = document.createElement("p");

    clock.style.textAlign = "center";
    clock.style.color = "white";
    clock.style.fontSize = "16px";

    document.body.prepend(clock);

    function updateClock() {
        const now = new Date();
        clock.textContent =
            "Current Time: " + now.toLocaleTimeString();
    }

    updateClock();
    setInterval(updateClock, 1000);
});
fetch("/api/movies")
    .then(response => response.json())
    .then(movies => {
        console.log("Backend connected!");
        console.log(movies);
    })
    .catch(error => console.error(error));