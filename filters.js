// Поиск, фильтрация и сортировка работают вместе.
function getFilteredProducts(query, category, sort) {
    const searchText = query.trim().toLowerCase();

    // filter возвращает новый массив и не изменяет исходный products.
    const result = products.filter(function (product) {
        const matchesName = product.name.toLowerCase().includes(searchText);
        const matchesCategory = category === 'all' || product.category === category;
        return matchesName && matchesCategory;
    });

    if (sort === 'price-asc') {
        result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
        result.sort((a, b) => b.price - a.price);
    } else if (sort === 'name-asc') {
        result.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
    } else if (sort === 'name-desc') {
        result.sort((a, b) => b.name.localeCompare(a.name, 'ru'));
    }
    return result;
}

function initCatalog() {
    const grid = document.querySelector('#products-grid');
    if (!grid) return;

    const search = document.querySelector('#search');
    const category = document.querySelector('#category');
    const sort = document.querySelector('#sort');
    const count = document.querySelector('#results-count');
    const emptyState = document.querySelector('#empty-state');

    function updateCatalog() {
        const filtered = getFilteredProducts(search.value, category.value, sort.value);
        renderProducts(filtered, grid);
        count.textContent = 'Найдено товаров: ' + filtered.length + ' из ' + products.length;
        emptyState.hidden = filtered.length !== 0;
    }

    search.addEventListener('input', updateCatalog);
    category.addEventListener('change', updateCatalog);
    sort.addEventListener('change', updateCatalog);
    document.querySelector('#reset-filters').addEventListener('click', function () {
        search.value = '';
        category.value = 'all';
        sort.value = 'default';
        updateCatalog();
        search.focus();
    });

    updateCatalog();
}
