// Массив демонстрационных товаров. Цена хранится числом для сортировки.
const products = [
    {
        id: 'pulse', name: 'GERZIX Pulse', category: 'audio', categoryName: 'Наушники',
        price: 4990, image: 'pulse', alt: 'Чёрные игровые наушники с красной окантовкой',
        description: 'Игровые наушники с микрофоном и мягкими амбушюрами.',
        feature: 'Микрофон', popular: true
    },
    {
        id: 'strike', name: 'GERZIX Strike', category: 'mouse', categoryName: 'Мыши',
        price: 2490, image: 'strike', alt: 'Чёрная игровая мышь с красной подсветкой',
        description: 'Проводная мышь с регулируемой чувствительностью до 8000 DPI.',
        feature: '8000 DPI', popular: true
    },
    {
        id: 'core', name: 'GERZIX Core', category: 'keyboard', categoryName: 'Клавиатуры',
        price: 5990, image: 'core', alt: 'Чёрная клавиатура с красной подсветкой',
        description: 'Механическая клавиатура с красной подсветкой и 87 клавишами.',
        feature: '87 клавиш', popular: true
    },
    {
        id: 'pulse-lite', name: 'GERZIX Pulse Lite', category: 'audio', categoryName: 'Наушники',
        price: 2990, image: 'pulse', alt: 'Чёрные игровые наушники с красной окантовкой',
        description: 'Облегчённая гарнитура для игр, общения и учёбы.',
        feature: 'Регулируемое оголовье', popular: false
    },
    {
        id: 'strike-pro', name: 'GERZIX Strike Pro', category: 'mouse', categoryName: 'Мыши',
        price: 4490, image: 'strike', alt: 'Чёрная игровая мышь с красной подсветкой',
        description: 'Игровая мышь повышенной точности с чувствительностью до 16000 DPI.',
        feature: '16000 DPI', popular: false
    },
    {
        id: 'core-mini', name: 'GERZIX Core Mini', category: 'keyboard', categoryName: 'Клавиатуры',
        price: 3990, image: 'core', alt: 'Чёрная клавиатура с красной подсветкой',
        description: 'Компактная механическая клавиатура на 61 клавишу.',
        feature: '61 клавиша', popular: false
    }
];

function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' ₽';
}
