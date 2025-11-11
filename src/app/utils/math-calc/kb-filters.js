import { equalPress } from './equal-press';

export function kbFilter(value) {
  const output = document.getElementById('output');
  switch (value) {
    case '=':
      if (output.textContent === '') {
        break;
      } else {
        equalPress();
      }
      break;
    case '.':
      if (output.textContent === '') {
        break;
      } else {
        output.textContent += '' + value;
      }
      break;
    case '( )':
      break;
    case 'A C':
      break;
    case 'C':
      break;
    case '-':
    case '+':
    case '/':
    case '*':
    case '%':
      if (output.textContent === '') {
        break;
      } else {
        output.textContent += '' + value;
      }
      break;
    default:
      output.textContent += '' + value;
      break;
  }
}
