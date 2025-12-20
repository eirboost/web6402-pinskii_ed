const profileButton = document.querySelector('.header__profile-button');
const closeButton = document.querySelector('.login__close-btn');
const loginWrapper = document.querySelector('.login__wrapper');

profileButton.addEventListener('click', () => {
  loginWrapper.classList.add('login--active');
});

closeButton.addEventListener('click', () => {
  loginWrapper.classList.remove('login--active');
});