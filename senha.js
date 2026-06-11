const senha = document.getElementById("senha");
const olho = document.getElementById("olho");

olho.addEventListener("click", () => {
    senha.type = senha.type === "password" ? "text" : "password";
});