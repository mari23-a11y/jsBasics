const form = document.getElementById("registrationForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");
const agreement = document.getElementById("agreement");
const agreementError = document.getElementById("agreementError");
const clearBtn = document.getElementById("clearBtn");
const successMessage = document.getElementById("successMessage");
const fields = [
    nameInput,
    emailInput,
    passwordInput,
    confirmPasswordInput
];
// Перевірка правильності введених даних
function validateField(field) {
    const value = field.value.trim();
    let error = "";
    if (field === nameInput) {
        if (value.length < 2) {
            error = "Ім'я повинно містити мінімум 2 символи.";
        }
    }
    if (field === emailInput) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
            error = "Введіть коректну електронну адресу.";
        }
    }
    if (field === passwordInput) {
        if (field.value.length < 6) {
            error = "Пароль повинен містити мінімум 6 символів.";
        }
    }
    if (field === confirmPasswordInput) {
        if (field.value === "") {
            error = "Підтвердіть пароль.";
        } else if (field.value !== passwordInput.value) {
            error = "Паролі не збігаються.";
        }
    }
    const errorElement = field.parentElement.querySelector(".error");
    if (error) {
        field.classList.remove("valid");
        field.classList.add("invalid");
        errorElement.textContent = error;
        return false;
    } else {
        field.classList.remove("invalid");
        field.classList.add("valid");
        errorElement.textContent = "";
        return true;
    }
}
// Подія input — перевірка під час введення
fields.forEach(function (field) {
    field.addEventListener("input", function () {
        validateField(field);
        if (field === passwordInput &&
            confirmPasswordInput.value !== "") {
            validateField(confirmPasswordInput);
        }
        successMessage.textContent = "";
    });
});
// Подія blur — перевірка після втрати фокуса
fields.forEach(function (field) {
    field.addEventListener("blur", function () {
        validateField(field);
    });
});
// Перевірка погодження з умовами
function validateAgreement() {
    if (!agreement.checked) {
        agreementError.textContent =
            "Необхідно погодитися з умовами.";
        return false;
    }
    agreementError.textContent = "";
    return true;
}
// Подія submit — перевірка всієї форми
form.addEventListener("submit", function (event) {
    event.preventDefault();
    let isFormValid = true;
    fields.forEach(function (field) {
        if (!validateField(field)) {
            isFormValid = false;
        }
    });
    if (!validateAgreement()) {
        isFormValid = false;
    }
    if (isFormValid) {
        successMessage.textContent =
            "Форму успішно заповнено!";
        successMessage.style.color = "green";
    } else {
        successMessage.textContent =
            "Будь ласка, виправте помилки у формі.";
        successMessage.style.color = "red";
    }
});
// Подія click — очищення форми
clearBtn.addEventListener("click", function () {
    form.reset();
    fields.forEach(function (field) {
        field.classList.remove("valid", "invalid");

        const errorElement =
            field.parentElement.querySelector(".error");

        errorElement.textContent = "";
    });
    agreementError.textContent = "";
    successMessage.textContent = "";
});