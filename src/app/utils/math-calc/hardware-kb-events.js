import { allCalcKeys } from '../../model/const/kb-key';
import { kbFilter } from './kb-filters';

window.addEventListener(
  'keydown',
  (event) => {
    // let codeKey = `${event.code}`;
    let valueKey = event.key;
    // const output = document.getElementById('output');
    const keyButton = document.getElementsByTagName('button');
    if (valueKey == 'Shift') {
      event.preventDefault();
    } else {
      if (allCalcKeys.includes(valueKey)) {
        kbFilter(valueKey);
        for (let i = 0; i < keyButton.length; i++) {
          if (keyButton[i].value == valueKey) {
            keyButton[i].classList.add('active');
          }
        }
      }
    }
  },
  true
);

window.addEventListener('keyup', (event) => {
  let valueKey = `${event.key}`;
  const keyButton = document.getElementsByTagName('button');
  for (let j = 0; j < keyButton.length; j++) {
    if (keyButton[j].value == valueKey) {
      keyButton[j].classList.remove('active');
    }
  }
});
