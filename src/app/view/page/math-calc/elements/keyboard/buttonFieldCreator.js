// import { actionChar, separatorChar } from '../model/const/kb-key';

export async function buttonFieldCreator(array, classElement, arrayAria) {
  return array.forEach((key) => {
    const calcButton = document.createElement('button');
    calcButton.classList.add(classElement);
    calcButton.classList.add('calc-keys');
    calcButton.id = key;
    calcButton.value = key;
    calcButton.textContent = key;
    arrayAria.append(calcButton);
  });
}
