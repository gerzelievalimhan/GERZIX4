// Мобильное меню. Без JavaScript ссылки остаются видимыми.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('main-nav');
const mobile = window.matchMedia('(max-width: 768px)');

function updateMenu() {
    menuButton.hidden = !mobile.matches;
    navigation.classList.remove("is-open");
    navigation.hidden = mobile.matches;
    menuButton.setAttribute('aria-expanded', 'false');
}

menuButton.addEventListener('click', function () {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
    navigation.hidden = isOpen;
});

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mobile.matches &&
        menuButton.getAttribute('aria-expanded') === 'true') {
        navigation.classList.remove("is-open");
        navigation.hidden = true;
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.focus();
    }
});

mobile.addEventListener('change', updateMenu);
updateMenu();

// Скрипты подключены с defer: DOM уже готов к работе.
const popularGrid = document.querySelector('#popular-products');
if (popularGrid) {
    renderProducts(products.filter(product => product.popular), popularGrid);
}

initCatalog();
renderProductDetail();
initForm();
