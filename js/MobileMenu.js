export default class MobileMenu {
    constructor(hamburgerId, navLinksId) {
        this.hamburger = document.getElementById(hamburgerId);
        this.navLinks = document.getElementById(navLinksId);
        this.links = this.navLinks.querySelectorAll('a');

        if (this.hamburger && this.navLinks) {
            this.init();
        }
    }

    init() {
        this.hamburger.addEventListener('click', () => this.toggleMenu());

        this.links.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
    }

    toggleMenu() {
        this.hamburger.classList.toggle('active');
        this.navLinks.classList.toggle('active');
    }

    closeMenu() {
        this.hamburger.classList.remove('active');
        this.navLinks.classList.remove('active');
    }
}