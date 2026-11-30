export const PROMO_CODE = 'SALE10';
export const DISCOUNT_PERCENT = 10;
export const FREE_DELIVERY_FROM = 100000;
export const DELIVERY_COST = 30000;
export const PROMO_MIN_SUBTOTAL = 20000;
export const DESKTOP_BREAKPOINT = 800;
export const CART_STORAGE_KEY = 'parts-by-cart';

export const TEAM = [
  {
    login: 'ak-prg',
    url: 'https://github.com/ak-prg',
    photo: 'team/ak-prg.webp',
    contribution:
      'Разработал корзину: добавление и удаление товаров, изменение ' +
      'количества, расчёт итоговой стоимости с учётом доставки и скидки ' +
      'по промокоду, а также unit-тесты для этой логики. Сверстал шапку ' +
      'сайта с адаптивным бургер-меню для мобильных устройств, футер ' +
      'и страницу «О нас».',
  },
  {
    login: 'rockabil',
    url: 'https://github.com/rockabil',
    photo: 'team/rockabil.webp',
    contribution:
      'Создал дизайн проекта в Figma и задал общий визуальный стиль ' +
      'магазина. Подготовил данные о товарах, включая фото. ' +
      'Разработал каталог: список товаров с карточками, ' +
      'разбиение по категориям и пагинацию, а также фильтр для каталога.',
  },
];

export const CATEGORIES = [
  'Ходовая',
  'Тормозная система',
  'Система питания',
  'Впускная система',
  'Выпускная система',
  'Двигатель',
  'Трансмиссия и КПП',
  'Фильтры',
  'Кузовные детали',
  'Система охлаждения',
  'Система ГРМ',
] as const;

export type Category = (typeof CATEGORIES)[number];
