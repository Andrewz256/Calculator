export async function pageElementCreator(
  htmlElement,
  classElement,
  idElement = ''
) {
  const element = document.createElement(htmlElement);
  if (idElement !== '') {
    element.id = idElement;
  }

  element.classList.add(classElement);
  return element;
}
