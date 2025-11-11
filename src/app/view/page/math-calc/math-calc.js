import './math-calc.css';
import '../../../utils/math-calc/hardware-kb-events';
import '../../../utils/math-calc/virtual-kb-press';
import { Page } from '../page';
import { keyBoard } from './elements/keyboard/keyboard';
import { resultBoard } from './elements/resultboard/resultboard';

export class MathCalcPage extends Page {
  matchcalcHTML;
  constructor(id) {
    super(id);
    this.matchcalcHTML = document.createElement('div');
    this.matchcalcHTML.id = 'match-calc';
    this.matchcalcHTML.className = 'math-calc';
  }

  async createBoard() {
    const board = document.createElement('div');
    board.classList.add('calculator');
    const result = await resultBoard();
    const keys = await keyBoard();
    board.append(result);
    board.append(keys);
    return board;
  }

  async render() {
    const pageHeader = document.createElement('div');
    pageHeader.classList.add('page-header');
    pageHeader.innerHTML = 'Mathematical Calc';

    this.matchcalcHTML.append(pageHeader);
    this.page.append(this.matchcalcHTML);
    const board = await this.createBoard();

    this.matchcalcHTML.append(board);

    console.log(this.page);
    return this.page;
  }
}
