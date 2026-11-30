import { describe, it, expect } from 'vitest';
import { filterProducts, type FilterParams } from './catalog-utils';
import type { Product } from '../../types/catalog.types';

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Колодки тормозные',
    category: 'Тормозная система',
    price: 5000,
    stock: 1,
    key: '',
    partNumber: '',
    origNumber: '',
    producer: '',
    images: [],
  },
  {
    id: '2',
    name: 'Фильтр масляный',
    category: 'Фильтры',
    price: 1500,
    stock: 1,
    key: '',
    partNumber: '',
    origNumber: '',
    producer: '',
    images: [],
  },
  {
    id: '3',
    name: 'Амортизатор подвески',
    category: 'Ходовая',
    price: 12000,
    stock: 1,
    key: '',
    partNumber: '',
    origNumber: '',
    producer: '',
    images: [],
  },
];

const defaultFilters: FilterParams = {
  query: '',
  category: 'all',
  minPrice: '',
  maxPrice: '',
};

describe('catalog-utils', () => {
  describe('filterProducts', () => {
    it('возвращает все товары, если фильтры пустые', () => {
      const result = filterProducts(mockProducts, defaultFilters);
      expect(result).toHaveLength(3);
    });
    it('возвращает пустой массив, если поиск не дал результатов', () => {
      const result = filterProducts(mockProducts, {
        ...defaultFilters,
        query: 'несуществующая деталь',
      });
      expect(result).toHaveLength(0);
    });
    it('фильтрует по категории "От"(включительно)', () => {
      const result = filterProducts(mockProducts, {
        ...defaultFilters,
        maxPrice: '50',
      });
      expect(result).toHaveLength(2);
      expect(result.map((p) => p.id)).toEqual(['1', '2']);
    });
  });
});
