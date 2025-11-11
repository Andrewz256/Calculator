export class Page {
  page;

  constructor(id) {
    this.page = document.createElement('div');
    this.page.id = id;
    this.page.className = id;
  }

  async render() {
    return this.page;
  }
}