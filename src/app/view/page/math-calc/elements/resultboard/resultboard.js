import { pageElementCreator } from '../../../../../utils/pageElementCreator';
import './resultboard.css';

export async function resultBoard() {
  const calcResultBoard = document.createElement('div');
  calcResultBoard.id = 'calc-resultboard';
  calcResultBoard.classList.add('calc-resultboard');

  const resultArea = await pageElementCreator(
    'div',
    'result-area',
    'result-area'
  );
  const taskArea = await pageElementCreator('div', 'task-area', 'task-area');
  const outputArea = await pageElementCreator('p', 'output', 'output');
  taskArea.append(outputArea);
  calcResultBoard.append(taskArea);
  calcResultBoard.append(resultArea);

  return calcResultBoard;
}
