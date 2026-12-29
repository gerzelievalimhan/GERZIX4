// Проверки возвращают текст ошибки или пустую строку.
function validateField(field) {
    const value = field.value.trim();
    if (field.id === 'name') {
        return value.length < 2 ? 'Введите имя (не менее 2 символов).' : '';
    }
    if (field.id === 'email') {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Введите корректный email.';
    }
    if (field.id === 'phone') {
        const digits = value.replace(/\D/g, '');
        return /^[+\d\s()-]+$/.test(value) && digits.length >= 10 && digits.length <= 15
            ? '' : 'Введите телефон: от 10 до 15 цифр.';
    }
    if (field.id === 'message') {
        return value.length < 5 ? 'Введите сообщение (не менее 5 символов).' : '';
    }
    return '';
}

function showFieldError(field, error) {
    document.querySelector('#' + field.id + '-error').textContent = error;
    field.classList.toggle('is-invalid', Boolean(error));
    if (error) {
        field.setAttribute('aria-invalid', 'true');
    } else {
        field.removeAttribute('aria-invalid');
    }
}

function initForm() {
    const form = document.querySelector('#form');
    if (!form) return;

    const select = document.querySelector('#product');
    const other = select.querySelector('option[value="Другой вопрос"]');
    products.forEach(function (product) {
        const option = createTextElement('option', '', product.name);
        option.value = product.id;
        select.insertBefore(option, other);
    });
    const requested = new URLSearchParams(location.search).get('product');
    if (products.some(product => product.id === requested)) {
        select.value = requested;
    }

    const fields = [...form.querySelectorAll('input, textarea')];
    const status = document.querySelector('#status');
    document.querySelector('#submit').disabled = false;

    fields.forEach(function (field) {
        field.addEventListener('input', function () {
            if (field.classList.contains('is-invalid')) {
                showFieldError(field, validateField(field));
            }
            status.textContent = '';
        });
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();
        let firstError = null;
        fields.forEach(function (field) {
            const error = validateField(field);
            showFieldError(field, error);
            if (error && !firstError) firstError = field;
        });

        if (firstError) {
            status.textContent = 'Исправьте ошибки в выделенных полях.';
            status.classList.add('form__status--error');
            firstError.focus();
            return;
        }

        status.classList.remove('form__status--error');
        status.textContent = 'Спасибо! Заявка успешно заполнена в учебном режиме. Данные не отправлены.';
        form.reset();
    });
}
