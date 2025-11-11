import './input.css';
class inputEl {
  static render(inputType, valueName, placeholder) {
    const input = document.createElement('input');
    input.className = 'input-field';
    input.id = valueName;
    input.name = valueName;
    input.type = inputType;
    if (placeholder) {
      input.placeholder = placeholder;
    }
    return input;
  }
}

export { inputEl };
