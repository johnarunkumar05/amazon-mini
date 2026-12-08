
const heading = document.getElementById("heading");
const message = document.querySelector(".message");
const changeBtn = document.getElementById("changeBtn");
const colorBtn = document.getElementById("colorBtn");
const resetBtn = document.getElementById("resetBtn");
changeBtn.addEventListener("click", () => {
    heading.textContent = "Text Changed!";
});
colorBtn.addEventListener("click", () => {
    message.classList.toggle("highlight");
});
resetBtn.addEventListener("click", () => {
    heading.textContent = "Welcome!";
    message.classList.remove("highlight");
});
async function getData() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Data received successfully!");
        }, 2000);
    });
}
async function displayData() {
    const result = await getData();
    document.getElementById("output").textContent = result;
}

displayData();
