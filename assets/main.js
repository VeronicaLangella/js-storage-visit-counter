console.log("script caricato");

const counter = document.querySelector("#counter");

document.addEventListener("DOMContentLoaded", () => {

    let countVisit = localStorage.getItem("visitNumber")

    counter.textContent = countVisit++;
    localStorage.setItem("visitNumber", countVisit);


});