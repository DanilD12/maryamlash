import TelegramForm from './TelegramForm.js';
import PortfolioFilter from './PortfolioFilter.js';
// 1. Импортируем класс мобильного меню
import MobileMenu from './MobileMenu.js';
import CourseToggle from './CourseToggle.js';

document.addEventListener('DOMContentLoaded', () => {
    
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,
            offset: 100
        });
    }

    // Инициализация формы заявки
    const BOT_TOKEN = '8970897602:AAFU7G7pmqlnbXnFZZX8Wt-c9J3olLNl1Y8'; 
    const CHAT_ID = '6860094099';     
    const courseForm = new TelegramForm('tg-form', 'success-msg', BOT_TOKEN, CHAT_ID);
    
    // Инициализируем фильтр портфолио
    const portfolioFilter = new PortfolioFilter('.portfolio-filters', '.portfolio-item');

    // 2. Инициализируем мобильное меню
    const mobileMenu = new MobileMenu('hamburger', 'nav-links');
    
    const courseToggle = new CourseToggle('.course-premium-card');
});