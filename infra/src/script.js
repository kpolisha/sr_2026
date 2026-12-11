const form = document.getElementById('form');
const login = document.getElementById('login');
const password = document.getElementById('password');
const checkbox = document.getElementById('checkbox');
const message = document.getElementById('message');
const LOGIN = 'login123';
const PASSWORD = 'password123';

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
    return '';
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
    return '';
}

function setError(input, message) {
    const errorEl = document.getElementById(`${input.id}-error`);
    errorEl.textContent = message;
    if (message) {
        input.setAttribute('aria-invalid', 'true');
    } else {
        input.removeAttribute('aria-invalid');
    }
}

function setMessage(text, style) {
    message.textContent = text;
    message.className = `message ${style}`;
}

login.addEventListener('input', () => setError(login, ''));
password.addEventListener('input', () => setError(password, ''));

const savedUser = localStorage.getItem('user');
if (savedUser) {
    const user = JSON.parse(savedUser);
    login.value = user.login;
    password.value = user.password;
    checkbox.checked = true;
}

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const loginError = loginValidation(login.value);
    const passwordError = passwordValidation(password.value);

    setError(login, loginError);
    setError(password, passwordError);

    if (loginError || passwordError) {
        setMessage('Исправьте ошибки в форме', 'error');
        return;
    }

    if (!check(login.value, password.value)) return;
    
    if (checkbox.checked) {
        const user = { login: login.value, password: password.value };
        localStorage.setItem('user', JSON.stringify(user));
    } else {
        localStorage.removeItem('user');
    }
    check(login.value, password.value);
});


function check(login, password) {
    if ((login == LOGIN) && (password == PASSWORD)) {
        setMessage('Успешный вход', 'success');
        confetti();
        return true;
    }
    setMessage('Неверный логин или пароль', 'error');
    return false;
}

function confetti(count = 120, duration = 3000) {
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    document.body.appendChild(layer);

    const colors = ['#580cda', '#b15aeb', '#e40a1c', '#f49828',
                    '#1c26df', '#799bdd', '#bfff00'];

    for (let i = 0; i < count; i++) {
        const piece = document.createElement('div');
        piece.className = 'confetti';

        const size = 5 + Math.random() * 5;
        const left = Math.random() * 100;
        const dx = (Math.random() - 0.5) * 200;
        const delay = Math.random() * 200;
        const fall = duration + Math.random() * 1000;

        piece.style.left = left + 'vw';
        piece.style.width = size + 'px';
        piece.style.height = (size * 0.5) + 'px';
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty('--dx', dx + 'px');
        piece.style.animationDuration = fall + 'ms';
        piece.style.animationDelay = delay + 'ms';

        layer.appendChild(piece);
    }
    setTimeout(() => layer.remove(), duration + 2000);
}