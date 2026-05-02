// Countdown
/*const weddingDate = new Date("Jul 23, 2026 18:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("countdown").innerHTML = days + " days left 💍";
}, 1000);

// Music
/*function playMusic() {
    document.getElementById("music").play();
}*/
const weddingDate = new Date("Jul 23, 2026 18:00:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const el = document.getElementById("countdown");
    if (el) {
        el.innerHTML = days + " days left 💍";
    }
}, 1000);

let attendance = "";

function setAttendance(value) {
    attendance = value;
}

function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

function submitForm() {
    const data = {
        name: document.getElementById("name").value,
        attendance: attendance,
        note: document.getElementById("note").value
    };

    fetch("https://script.google.com/macros/s/AKfycbzI9Oc8pcGigNYCISXg9pldGmcjI24AdbVrASo0_efUYlEVzmhPCDroIFHt7jjdS-b0NA/exec", {
    method: "POST",
    body: JSON.stringify(data)
})
    .then(() => {
        alert("Send SuccessFully to Us");
        closeModal();
    })
    .catch(() => alert("here a problem , try again"));
}

// Splash screen delay
window.addEventListener("load", function () {
    setTimeout(() => {
        document.body.classList.add("loaded");
    }, 3000); // 3 ثواني
});