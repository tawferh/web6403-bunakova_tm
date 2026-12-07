class Registration {
	constructor(email, password, agree) {
		this.email = email;
		this.password = password;
		this.agree = agree;
	}

	printToConsole() {
		console.group('Новая регистрация в «Пенке»');
		console.table({
			Почта: this.email,
			Пароль: '*'.repeat(this.password.length),
			Согласие: this.agree ? 'да' : 'нет',
		});
		console.groupEnd();
	}
}

const form = document.querySelector('.form');
const formStatus = document.querySelector('.form__status');

const emailInput = document.getElementById('guest-email');
const passwordInput = document.getElementById('guest-password');
const agreeInput = document.getElementById('guest-agree');

const emailHint = document.getElementById('email-hint');
const passwordHint = document.getElementById('password-hint');
const agreeHint = document.getElementById('agree-hint');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Каждая функция показывает подсказку и возвращает true, если поле верно
function checkEmail() {
	const value = emailInput.value.trim();
	let message = '';
	if (value === '') {
		message = 'Введите электронную почту';
	} else if (!EMAIL_REGEX.test(value)) {
		message = 'Почта должна быть вида name@example.ru';
	}
	emailHint.textContent = message;
	return message === '';
}

function checkPassword() {
	const value = passwordInput.value;
	let message = '';
	if (value.length < 6) {
		message = 'Пароль должен быть не короче 6 символов (сейчас ' + value.length + ')';
	}
	passwordHint.textContent = message;
	return message === '';
}

function checkAgree() {
	const message = agreeInput.checked ? '' : 'Нужно согласие на обработку данных';
	agreeHint.textContent = message;
	return message === '';
}

// Проверка в процессе ввода
emailInput.addEventListener('input', checkEmail);
passwordInput.addEventListener('input', checkPassword);
agreeInput.addEventListener('change', checkAgree);

form.addEventListener('submit', function (event) {
	event.preventDefault();

	// массив, а не &&, чтобы подсказки показались у всех неверных полей сразу
	const isValid = [checkEmail(), checkPassword(), checkAgree()].every(Boolean);
	if (!isValid) {
		formStatus.textContent = 'Исправьте ошибки в форме';
		return;
	}

	const registration = new Registration(emailInput.value, passwordInput.value, agreeInput.checked);
	registration.printToConsole();

	formStatus.textContent = 'Отправляем…';

	fetch(form.action, {
		method: 'POST',
		body: new FormData(form),
	})
		.then(function (response) {
			if (response.ok) {
				formStatus.textContent = 'Спасибо! Регистрация отправлена.';
				form.reset();
			} else {
				formStatus.textContent = 'Сервер вернул ошибку: ' + response.status;
			}
		})
		.catch(function () {
			formStatus.textContent = 'Не удалось связаться с сервером. Проверьте интернет.';
		});
});