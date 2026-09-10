export default class CourseToggle {
    /**
     * @param {string} cardSelector - Класс карточки курса
     */
    constructor(cardSelector) {
        this.cards = document.querySelectorAll(cardSelector);
        
        if (this.cards.length > 0) {
            this.init();
        }
    }

    init() {
        this.cards.forEach(card => {
            const btn = card.querySelector('.course-toggle-btn');
            const collapse = card.querySelector('.course-program-collapse');

            if (btn && collapse) {
                btn.addEventListener('click', () => {
                    // Переключаем активные классы для кнопки и шторки
                    btn.classList.toggle('active');
                    collapse.classList.toggle('active');
                });
            }
        });
    }
}