import './button.css';
export class ButtonEl {
  static render(className, name) {
    const button = document.createElement('div');
    button.className = 'button ' + className;
    button.innerText = name;
    button.title = name;
    button.id = className;
    return button;
  }
}

export function mouseOnButton() {
  const buttons = document.querySelectorAll('.button');
  buttons.forEach((button) => {
    button.addEventListener('mouseover', () => {
      button.classList.add('focused');
    });
    button.addEventListener('mouseout', () => {
      button.classList.remove('focused');
    });
  });
}
