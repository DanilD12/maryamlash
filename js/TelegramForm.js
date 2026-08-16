export default class TelegramForm {
    /**
     * @param {string} formId - ID формы в HTML
     * @param {string} successMsgId - ID блока с успешной отправкой
     * @param {string} token - Токен Телеграм-бота
     * @param {string} chatId - ID чата мастера
     */
    constructor(formId, successMsgId, token, chatId) {
        this.form = document.getElementById(formId);
        this.successMsg = document.getElementById(successMsgId);
        this.token = token;
        this.chatId = chatId;

        // Если форма есть на странице, запускаем инициализацию
        if (this.form) {
            this.init();
        }
    }

    // Метод инициализации (вешаем слушатель событий)
    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    // Обработчик отправки формы
    async handleSubmit(e) {
        e.preventDefault();

        const formData = this.getFormData();
        const messageText = this.formatMessage(formData);

        const isSuccess = await this.sendRequest(messageText);

        if (isSuccess) {
            this.showSuccess();
        } else {
            this.showError();
        }
    }

    // Собираем данные из полей ввода
    getFormData() {
        return {
            name: this.form.querySelector('#name').value,
            phone: this.form.querySelector('#phone').value,
            course: this.form.querySelector('#course-select').value
        };
    }

    // Форматируем сообщение для Telegram
    formatMessage({ name, phone, course }) {
        return `🎯 Новая заявка на курс!\n\n` +
               `👤 Имя: ${name}\n` +
               `📞 Телефон: ${phone}\n` +
               `📚 Курс: ${course}`;
    }

    // Асинхронный метод отправки запроса
    async sendRequest(text) {
        // Режим симуляции (если токен не настроен)
        if (this.token === 'YOUR_BOT_TOKEN') {
            console.log('Имитация отправки (ООП класс):', text);
            return true; 
        }

        const url = `https://api.telegram.org/bot${this.token}/sendMessage`;
        const params = {
            chat_id: this.chatId,
            text: text
        };

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(params)
            });
            return response.ok;
        } catch (error) {
            console.error('Ошибка при отправке запроса:', error);
            return false;
        }
    }

    // Показ окна успешной отправки
    showSuccess() {
        this.successMsg.classList.add('active');
    }

    // Показ ошибки
    showError() {
        alert('Упс! Что-то пошло не так при отправке заявки. Пожалуйста, попробуйте позже.');
    }
}