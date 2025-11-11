import { kbFilter } from './kb-filters';

document.addEventListener('DOMContentLoaded', () => {
  const calcButton = document.querySelectorAll('.calc-keys');
  console.log(calcButton);
  // const output = document.getElementById('output');
  for (let i = 0; i < calcButton.length; i++) {
    calcButton[i].addEventListener('click', () => {
      kbFilter(calcButton[i].value);
    });
  }
});
