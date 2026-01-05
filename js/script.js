'use strict';

const header = document.querySelector('.page-header');
const button = document.querySelector('.navbtn');

button.addEventListener('click', () => {
  const opened = header.classList.toggle('is-open');
  button.setAttribute(
    'aria-label',
    opened ? 'メニューを閉じる' : 'メニューを開く'
  );
});