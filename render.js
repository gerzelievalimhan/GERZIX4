// Создание элементов DOM без вставки HTML из строк.
function createTextElement(tag, className, value) {
    const element = document.createElement(tag);
    if (className) {
        element.classList.add(className);
    }
    element.textContent = value;
    return element;
}

function createProductImage(product, detail = false) {
    const image = document.createElement('img');
    image.classList.add(detail ? 'product-detail__image' : 'product-card__img');
    image.src = product.image + '-480.webp';
    image.srcset = product.image + '-480.webp 480w, ' + product.image + '-960.webp 960w';
    image.sizes = detail
        ? '(max-width: 768px) 92vw, (max-width: 1217px) 45vw, 532px'
        : '(max-width: 480px) calc(92vw - 28px), (max-width: 768px) calc(46vw - 48px), (max-width: 1217px) calc(31vw - 50px), 322px';
    image.width = 960;
    image.height = 640;
    image.alt = product.alt;
    image.loading = 'eager'; // Всего шесть лёгких локальных изображений.
    image.decoding = 'async';
    return image;
}

function createProductCard(product) {
    const card = document.createElement('article');
    card.classList.add('product-card');
    const category = createTextElement('p', 'product-card__category', product.categoryName);
    const title = createTextElement('h3', 'product-card__title', product.name);
    const description = createTextElement('p', 'product-card__description', product.description);
    const price = createTextElement('p', 'product-card__price', formatPrice(product.price));
    const link = createTextElement('a', 'button', 'Подробнее');
    link.href = 'product.html?id=' + encodeURIComponent(product.id);
    link.setAttribute('aria-label', 'Подробнее о ' + product.name);
    card.append(createProductImage(product), category, title, description, price, link);
    return card;
}

// Перерисовка каталога из переданного массива.
function renderProducts(list, container) {
    container.replaceChildren();
    list.forEach(function (product) {
        container.append(createProductCard(product));
    });
}

// Страница товара: идентификатор передаётся через URL.
function renderProductDetail() {
    const detail = document.querySelector('#product-detail');
    if (!detail) return;

    const id = new URLSearchParams(location.search).get('id') || 'pulse';
    const product = products.find(item => item.id === id);
    if (!product) {
        detail.hidden = true;
        document.querySelector('#product-not-found').hidden = false;
        return;
    }

    document.title = 'GERZIX — ' + product.name;
    document.querySelector('#product-crumb').textContent = product.name;
    const info = document.createElement('div');
    info.classList.add('product-detail__info');
    const name = createTextElement('h1', 'page-title', product.name);
    const price = createTextElement('p', 'product-detail__price', formatPrice(product.price));
    const description = createTextElement('p', 'section__intro', product.description);
    const link = createTextElement('a', 'button', 'Оставить заявку');
    link.href = 'contacts.html?product=' + encodeURIComponent(product.id) + '#form';
    info.append(name, price, description, link);
    detail.append(createProductImage(product, true), info);

    // Создаём строки таблицы характеристик.
    const specs = [['Категория', product.categoryName], ['Подключение', 'USB'],
        ['Особенность', product.feature], ['Цвет', 'Чёрный / красный']];
    document.querySelector('#spec-caption').textContent = 'Характеристики ' + product.name;
    const body = document.querySelector('#spec-body');
    specs.forEach(function ([label, value]) {
        const row = document.createElement('tr');
        const th = createTextElement('th', '', label);
        th.scope = 'row';
        row.append(th, createTextElement('td', '', value));
        body.append(row);
    });
    document.querySelector('#product-specs').hidden = false;
}
