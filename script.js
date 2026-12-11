const mainTitle = document.getElementById("mainTitle");
const changeTextBtn = document.getElementById("changeTextBtn");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");
// Завдання 1. Динамічна зміна тексту
changeTextBtn.addEventListener("click", function () {
    mainTitle.textContent = "Текст успішно змінено!";
    mainTitle.style.color = "#EFE7CA";
    mainTitle.style.fontSize = "30px";
});
// Завдання 2. Введення імені та перевірка
greetBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();
    if (name === "") {
        result.textContent = "Будь ласка, введіть своє ім'я!";
        result.style.color = "red";
    } else {
        result.textContent = `Привіт, ${name}!`;
        result.style.color = "green";
    }
});
// Очищення поля та повідомлення
clearBtn.addEventListener("click", function () {
    nameInput.value = "";
    result.textContent = "";
});