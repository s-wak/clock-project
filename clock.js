const hour = document.querySelector(".hours");
const minute = document.querySelector(".minutes");
const second = document.querySelector(".seconds");
const btn = document.querySelector(".btn");

function updateClock() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, "0");
    const m = String(now.getMinutes()).padStart(2, "0");
    const s = String(now.getSeconds()).padStart(2, "0");
    hour.textContent = h;
    minute.textContent = m;
    second.textContent = s;
}
// btn.addEventListener("click", function() {
//     updateClock();
// })
updateClock();
setInterval(updateClock, 1000);