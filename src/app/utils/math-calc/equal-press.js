export function equalPress() {
  const output = document.getElementById('output');

  let numbers = output.textContent.split(new RegExp('[-+/*%]'));
  let symbols = output.textContent
    .split('')
    .filter((sym) => sym.match(new RegExp('[-+/*%]')));

  console.log(numbers);
  console.log(symbols);
}
