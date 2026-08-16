export default class PortfolioFilter {
    /**
     * @param {string} filterContainerSelector - Класс/селектор контейнера с кнопками
     * @param {string} itemsSelector - Класс элементов портфолио
     */
    constructor(filterContainerSelector, itemsSelector) {
        this.container = document.querySelector(filterContainerSelector);
        this.items = document.querySelectorAll(itemsSelector);

        if (this.container && this.items.length > 0) {
            this.buttons = this.container.querySelectorAll('button');
            this.init();
        }
    }

    init() {
        // Вешаем обработчик события на каждую кнопку
        this.buttons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleFilterClick(e));
        });
    }

    handleFilterClick(e) {
        const clickedBtn = e.target;
        const filterValue = clickedBtn.getAttribute('data-filter');

        // 1. Меняем активный класс у кнопок
        this.buttons.forEach(btn => btn.classList.remove('active'));
        clickedBtn.classList.add('active');

        // 2. Фильтруем элементы
        this.filter(filterValue);
    }

    filter(category) {
        this.items.forEach(item => {
            const itemCategory = item.getAttribute('data-category');

            if (category === 'all' || itemCategory === category) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    }
}