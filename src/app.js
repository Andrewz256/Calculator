//import { MainPage } from "./app/page";
//import { ButtonEl } from "./app/view/component/button/button";
import './app.css';
import { ButtonEl } from './app/view/component/button/button';
import { MathCalcPage } from './app/view/page/math-calc/math-calc';
export class App {
  container;
  headerTitle;

  constructor() {
    this.container = document.body;
    this.header = document.createElement('header');
    this.header.id = 'header';
    this.header.className = 'header';
    this.headerTitle = document.createElement('div');
    this.headerTitle.className = 'title-container';
  }

  createHeaderTitle() {
    const title = document.createElement('h1');
    title.classList.add('title');
    title.innerHTML = 'Calculate Everything';
    this.headerTitle.append(title);
    this.header.append(this.headerTitle);
  }

  createNavigation() {
    const navigation = document.createElement('nav');
    navigation.className = 'nav-menu';
    const buttonMathCalc = ButtonEl.render('mathcalc-btn', 'Math');
    //const buttonWinners = ButtonEl.render('winners-btn', 'Winners');
    // buttonGarage.addEventListener('click', handleClickNavButton);
    // buttonWinners.addEventListener('click', handleClickNavButton);
    navigation.append(buttonMathCalc);
    // navigation.append(buttonWinners);
    this.header.append(navigation);
  }

  async getPage(page) {
    this.container.classList.add('body');
    const header = document.getElementById('header');
    let newPage;
    switch (page) {
      case 'mathcalc':
        newPage = new MathCalcPage('MathCalc');
        break;
      default:
        newPage = new MathCalcPage('MathCalc');
        break;
    }
    const renderPage = newPage.render();
    if (!header) {
      this.createHeaderTitle();
      this.container.append(this.header);
      this.createNavigation();

      this.container.append(await renderPage);
    } else {
      if (this.container.lastElementChild) {
        this.container.removeChild(this.container.lastElementChild);
      }
      this.container.append(await renderPage);
    }
  }

  async render(page) {
    this.getPage(page);
  }
}
