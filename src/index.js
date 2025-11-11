import './root-style.css';

import { App } from './app.js';
import { mouseOnButton } from './app/view/component/button/button.js';

const app = new App();
app.render('mathcalc');
mouseOnButton();
