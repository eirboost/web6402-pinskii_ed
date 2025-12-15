class LoginData {
  constructor(login, password, agreement) {
    this.login = login;
    this.password = password;
    this.agreement = agreement;
  }

  printToConsole() {
    console.log('Данные авторизации:');
    console.log(`Логин: ${this.login}`);
    console.log(`Пароль: ${this.password}`);
    console.log(`Согласие на обработку данных: ${this.agreement ? 'Да' : 'Нет'}`);
  }
}

const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const agreementInput = document.getElementById('agreement');

const loginHint = document.getElementById('loginHint');
const passwordHint = document.getElementById('passwordHint');

let isLoginValid = false;
let isPasswordValid = false;

loginInput.addEventListener('input', () => {
  if (loginInput.value.trim().length < 3) {
    loginHint.textContent = 'Логин должен содержать минимум 3 символа';
    loginHint.style.color = 'red';
    isLoginValid = false;
  } else {
    loginHint.textContent = 'Логин корректен';
    loginHint.style.color = 'green';
    isLoginValid = true;
  }
});

passwordInput.addEventListener('input', () => {
  if (passwordInput.value.length < 6) {
    passwordHint.textContent = 'Пароль должен быть не менее 6 символов';
    passwordHint.style.color = 'red';
    isPasswordValid = false;
  } else {
    passwordHint.textContent = 'Пароль корректен';
    passwordHint.style.color = 'green';
    isPasswordValid = true;
  }
});

const form = document.querySelector('.login__form');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!isLoginValid || !isPasswordValid || !agreementInput.checked) {
    alert('Исправьте ошибки формы и подтвердите согласие');
    return;
  }

  const loginData = new LoginData(
    loginInput.value.trim(),
    passwordInput.value,
    agreementInput.checked
  );

  loginData.printToConsole();

  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/posts',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
      }
    );

    if (!response.ok) {
      throw new Error('Ошибка отправки данных');
    }

    const result = await response.json();
    console.log('Ответ сервера:', result);
    alert('Данные успешно отправлены');
  } catch (error) {
    console.error('Ошибка POST-запроса:', error.message);
    alert('Ошибка при отправке формы');
  }
});

async function loadUsers() {
  try {
    const response = await fetch(
      'https://jsonplaceholder.typicode.com/users'
    );

    if (!response.ok) {
      throw new Error('Сервер недоступен');
    }

    const users = await response.json();
    console.log('Полученные данные:', users);
  } catch (error) {
    console.error('Ошибка получения данных:', error.message);
  }
}

/* ===================== */
/* ПЕРИОДИЧЕСКИЙ ЗАПРОС   */
/* ===================== */

// первый вызов сразу
loadUsers();

// повтор каждые 5 минут
setInterval(loadUsers, 300000);