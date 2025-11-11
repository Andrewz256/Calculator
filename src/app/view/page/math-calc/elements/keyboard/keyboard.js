import {
  controlKeys,
  funcKeys,
  numKeys,
} from '../../../../../model/const/kb-key';
import { buttonFieldCreator } from './buttonFieldCreator';
import { pageElementCreator } from '../../../../../utils/pageElementCreator';
import './keyboard.css';

export async function keyBoard() {
  const calcKeyBoard = await pageElementCreator(
    'div',
    'calc-keyboard',
    'calc-keyboard'
  );
  const funcArea = await pageElementCreator('div', 'func-area');
  const keyArea = await pageElementCreator('div', 'key-area');
  const controlArea = await pageElementCreator('div', 'control-area');

  await buttonFieldCreator(controlKeys, 'control-keys', controlArea);
  await buttonFieldCreator(numKeys, 'num-keys', keyArea);
  await buttonFieldCreator(funcKeys, 'func-keys', funcArea);

  calcKeyBoard.append(controlArea);
  calcKeyBoard.append(keyArea);
  calcKeyBoard.append(funcArea);
  return calcKeyBoard;
}
