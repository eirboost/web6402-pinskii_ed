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

const form = document.querySelector('.login__form');

form.addEventListener('submit', (event) => {
  event.preventDefault(); // отменяем отправку на сервер

  const loginValue = document.querySelector('#login').value;
  const passwordValue = document.querySelector('#password').value;
  const agreementValue = document.querySelector('#agreement').checked;

  const loginData = new LoginData(
    loginValue,
    passwordValue,
    agreementValue
  );

  loginData.printToConsole();
  alert('Данные отправлены!');

  form.reset();
});
