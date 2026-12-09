const login = document.GetElementById('login');
const password = document.GetElementById('password');
const checkbox = document.GetElementById('checkbox');
const message = document.GetElementById('message');
const LOGIN = 'login123';
const PASSWORD = 'password159';

function loginValidation(login) {
    const isValid = /^[a-zA-Z0-9]+$/;
    if (!login) {
        return 'Заполните все поля!';
    }
    if ((login.length < 5) || (login.length > 20)) {
        return 'Логин может содержать не менее 5 и не более 20 символов!';
    }
    if (!isValid.test(login)) {
        return 'Логин может содержать только буквы и цифры!';
    }
}

const passwordValidation = (password) => {
    const isValid = /^[a-zA-Z0-9]+$/;
    if (!password) {
        return 'Заполните все поля!';
    }
    if (password.length < 5) {
        return 'Пароль может содержать не менее 5 символов!';
    }
    if (!isValid.test(password)) {
        return 'Пароль может содержать только буквы и цифры!';
    }
}

function error(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    errorEl.textContent = message;
    if (message) {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.removeAttribute('aria-invalid');
    }

}

function getMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

login.addEventListener('input', () => showError(inputLogin, ''));
password.addEventListener('input', () => showError(inputPassword, ''));

