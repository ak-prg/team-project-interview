import { describe, test, expect } from 'vitest';

import {
  calculateTotalPrice,
  canIncreaseQuantity,
  getIncreasedQuantity,
  getDecreasedQuantity,
  calculateTotalQuantity,
  isInCart,
  formatPrice,
  validateQuantity,
  calculateCartSubtotal,
  calculateOrderTotal,
  calculateDeliveryCosts,
  calculateDiscount,
  isPromoCodeValid,
} from './cart-utils';

import {
  PROMO_CODE,
  DISCOUNT_PERCENT,
  FREE_DELIVERY_FROM,
  DELIVERY_COST,
  PROMO_MIN_SUBTOTAL,
} from '../../constants';

import type { CartItem } from '../../types/cart.types';

const filter = { id: 'p1', name: 'Масляный фильтр', price: 15876, stock: 8 };
const lamp = { id: 'p4', name: 'Лампа H7', price: 2790, stock: 3 };

const createItem = (product: typeof filter, quantity: number): CartItem =>
  ({ product, quantity }) as CartItem;

const getDiscount = (subtotal: number) =>
  Math.round((subtotal * DISCOUNT_PERCENT) / 100);

const createProduct = (price: number) => ({
  id: 'p100',
  name: 'Тестовый товар',
  price,
  stock: 10,
});

const createCart = (price: number) => [createItem(createProduct(price), 1)];

describe('calculateTotalPrice', () => {
  test('умножает цену товара на количество', () => {
    expect(calculateTotalPrice(createItem(lamp, 2))).toBe(5580);
  });

  test('возвращает цену товара при количестве 1', () => {
    expect(calculateTotalPrice(createItem(filter, 1))).toBe(15876);
  });
});

describe('getIncreasedQuantity', () => {
  test('увеличивает количество на 1', () => {
    expect(getIncreasedQuantity(createItem(filter, 2))).toBe(3);
  });

  test('не изменяет исходный товар', () => {
    const item = createItem(filter, 2);
    getIncreasedQuantity(item);
    expect(item.quantity).toBe(2);
  });
});

describe('getDecreasedQuantity', () => {
  test('уменьшает количество на 1', () => {
    expect(getDecreasedQuantity(createItem(filter, 2))).toBe(1);
  });

  test('не изменяет исходный товар', () => {
    const item = createItem(filter, 2);
    getDecreasedQuantity(item);
    expect(item.quantity).toBe(2);
  });
});

describe('calculateTotalQuantity', () => {
  test('возвращает ноль для пустой корзины', () => {
    expect(calculateTotalQuantity([])).toBe(0);
  });

  test('суммирует количество всех товаров', () => {
    const cart = [createItem(filter, 1), createItem(lamp, 2)];
    expect(calculateTotalQuantity(cart)).toBe(3);
  });
});

describe('validateQuantity', () => {
  test('принимает количество в пределах остатка', () => {
    expect(validateQuantity(2, 3)).toBe(true);
  });

  test('принимает количество, равное остатку', () => {
    expect(validateQuantity(3, 3)).toBe(true);
  });

  test('не позволяет указать количество больше остатка', () => {
    expect(validateQuantity(4, 3)).toBe(false);
  });

  test('не принимает нулевое количество', () => {
    expect(validateQuantity(0, 3)).toBe(false);
  });

  test('не принимает отрицательное количество', () => {
    expect(validateQuantity(-1, 3)).toBe(false);
  });

  test('не принимает дробное количество', () => {
    expect(validateQuantity(1.5, 3)).toBe(false);
  });

  test('не принимает NaN', () => {
    expect(validateQuantity(NaN, 3)).toBe(false);
  });
});

describe('canIncreaseQuantity', () => {
  test('разрешает увеличение, если на складе есть остаток', () => {
    expect(canIncreaseQuantity(createItem(lamp, 2))).toBe(true);
  });

  test('запрещает увеличение, если на складе нет данного количества', () => {
    expect(canIncreaseQuantity(createItem(lamp, 3))).toBe(false);
  });
});

describe('isInCart', () => {
  const cart = [createItem(filter, 1), createItem(lamp, 2)];

  test('находит товар в корзине', () => {
    expect(isInCart(cart, 'p4')).toBe(true);
  });

  test('возвращает false для отсутствующего товара', () => {
    expect(isInCart(cart, 'p999')).toBe(false);
  });

  test('возвращает false для пустой корзины', () => {
    expect(isInCart([], 'p1')).toBe(false);
  });
});

describe('formatPrice', () => {
  test('переводит копейки в рубли с двумя знаками', () => {
    expect(formatPrice(15876)).toBe('158.76 BYN');
  });

  test('добавляет нули к целой сумме', () => {
    expect(formatPrice(50000)).toBe('500.00 BYN');
  });

  test('форматирует ноль', () => {
    expect(formatPrice(0)).toBe('0.00 BYN');
  });

  test('форматирует сумму меньше рубля', () => {
    expect(formatPrice(5)).toBe('0.05 BYN');
  });
});

describe('calculateDeliveryCosts', () => {
  test('не берёт доставку за пустую корзину', () => {
    expect(calculateDeliveryCosts([], 0)).toBe(0);
  });

  test('добавляет доставку при сумме ниже порога', () => {
    const subtotal = FREE_DELIVERY_FROM - 1;
    expect(calculateDeliveryCosts(createCart(subtotal), subtotal)).toBe(
      DELIVERY_COST
    );
  });

  test('делает доставку бесплатной при сумме, равной порогу', () => {
    const subtotal = FREE_DELIVERY_FROM;
    expect(calculateDeliveryCosts(createCart(subtotal), subtotal)).toBe(0);
  });

  test('делает доставку бесплатной при сумме выше порога', () => {
    const subtotal = FREE_DELIVERY_FROM + 1;
    expect(calculateDeliveryCosts(createCart(subtotal), subtotal)).toBe(0);
  });
});

describe('calculateDiscount', () => {
  test('применяет промокод к сумме выше минимальной', () => {
    const subtotal = PROMO_MIN_SUBTOTAL + 1;
    expect(calculateDiscount(PROMO_CODE, subtotal)).toBe(getDiscount(subtotal));
  });

  test('применяет промокод к сумме, равной минимальной', () => {
    expect(calculateDiscount(PROMO_CODE, PROMO_MIN_SUBTOTAL)).toBe(
      getDiscount(PROMO_MIN_SUBTOTAL)
    );
  });

  test('не применяет промокод к сумме ниже минимальной', () => {
    expect(calculateDiscount(PROMO_CODE, PROMO_MIN_SUBTOTAL - 1)).toBe(0);
  });

  test('не даёт скидку с неверным промокодом', () => {
    expect(calculateDiscount('HELLO', PROMO_MIN_SUBTOTAL)).toBe(0);
  });

  test('считает скидку 10% от суммы', () => {
    expect(calculateDiscount(PROMO_CODE, 30000)).toBe(3000);
  });

  test('округляет скидку до целых копеек', () => {
    const discount = calculateDiscount(PROMO_CODE, PROMO_MIN_SUBTOTAL + 5);
    expect(Number.isInteger(discount)).toBe(true);
  });
});

describe('isPromoCodeValid', () => {
  test('принимает правильный промокод', () => {
    expect(isPromoCodeValid(PROMO_CODE)).toBe(true);
  });

  test('принимает промокод в нижнем регистре и с пробелами', () => {
    expect(isPromoCodeValid(`  ${PROMO_CODE.toLowerCase()} `)).toBe(true);
  });

  test('отклоняет неизвестный промокод', () => {
    expect(isPromoCodeValid('HELLO')).toBe(false);
  });

  test('отклоняет пустую строку', () => {
    expect(isPromoCodeValid('')).toBe(false);
  });

  test('отклоняет строку из пробелов', () => {
    expect(isPromoCodeValid('   ')).toBe(false);
  });

  test('отклоняет промокод с лишними символами', () => {
    expect(isPromoCodeValid(`${PROMO_CODE}1`)).toBe(false);
    expect(isPromoCodeValid(PROMO_CODE.repeat(2))).toBe(false);
  });
});

describe('calculateCartSubtotal', () => {
  test('возвращает ноль для пустой корзины', () => {
    expect(calculateCartSubtotal([])).toBe(0);
  });

  test('учитывает количество одного товара', () => {
    expect(calculateCartSubtotal([createItem(lamp, 2)])).toBe(5580);
  });

  test('суммирует несколько разных товаров', () => {
    const cart = [createItem(filter, 1), createItem(lamp, 2)];
    expect(calculateCartSubtotal(cart)).toBe(21456);
  });
});

// TOTAL

describe('calculateOrderTotal', () => {
  test('возвращает нули для пустой корзины', () => {
    expect(calculateOrderTotal([], '')).toEqual({
      subtotal: 0,
      discount: 0,
      delivery: 0,
      total: 0,
    });
  });

  test('считает несколько разных товаров с количеством больше одного', () => {
    const cart = [createItem(filter, 2), createItem(lamp, 3)];
    const subtotal = filter.price * 2 + lamp.price * 3;
    const discount = getDiscount(subtotal);
    expect(calculateOrderTotal(cart, PROMO_CODE)).toEqual({
      subtotal,
      discount,
      delivery: DELIVERY_COST,
      total: subtotal - discount + DELIVERY_COST,
    });
  });

  test('итог равен сумме минус скидка плюс доставка', () => {
    const cart = [createItem(filter, 2), createItem(lamp, 3)];
    const { subtotal, discount, delivery, total } = calculateOrderTotal(
      cart,
      PROMO_CODE
    );
    expect(total).toBe(subtotal - discount + delivery);
  });

  test('Повторный расчет дает тот же результат и не мутирует корзину', () => {
    const item = createItem(filter, 2);
    const cart = [item];
    const first = calculateOrderTotal(cart, PROMO_CODE);
    const second = calculateOrderTotal(cart, PROMO_CODE);
    expect(second).toEqual(first);
    expect(item.quantity).toBe(2);
  });

  test('Не применяет скидку дважды', () => {
    const product = createProduct(PROMO_MIN_SUBTOTAL);
    const items = [createItem(product, 1)];
    expect(calculateOrderTotal(items, PROMO_CODE.repeat(2)).discount).toBe(0);
  });
});
