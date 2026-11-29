import { useState, useMemo } from 'react';
import { ProductCard } from './ProductCard';
import { CatalogFilters } from './catalogFilters';
import { Pagination } from '../../components/pagination/Pagination';
import {
  filterProducts,
  sortProducts,
  type FilterParams,
  type SortOrder,
} from './catalog-utils';
import type { Product } from '../../types/catalog.types';
import parts from './parts.json';
import './ProductList.css';

const products = parts as Product[];
const ITEMS_PER_PAGE = 10;

const initialFilters: FilterParams = {
  query: '',
  category: 'all',
  minPrice: '',
  maxPrice: '',
};

export const ProductList = () => {
  const [filters, setFilters] = useState<FilterParams>(initialFilters);
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [currentPage, setCurrentPage] = useState(1);

  const processedProducts = useMemo(() => {
    const filtered = filterProducts(products, filters);
    return sortProducts(filtered, sortOrder);
  }, [filters, sortOrder]);

  const totalPages = Math.ceil(processedProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentProducts = processedProducts.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const handleFilterChange = (newFilters: FilterParams) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSortChange = (newSortOrder: SortOrder) => {
    setSortOrder(newSortOrder);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setFilters(initialFilters);
    setSortOrder('default');
    setCurrentPage(1);
  };

  return (
    <div className="product-list">
      <h2 className="product-list__title heading-text">Запчасти</h2>

      <CatalogFilters
        filters={filters}
        sortOrder={sortOrder}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
        onReset={handleReset}
      />
      {processedProducts.length === 0 ? (
        <div className="product-list__empty">
          <p className="title-text">По вашему запросу ничего не найдено.</p>
          <button className="action-text" onClick={handleReset}>
            Сбросить фильтры
          </button>
        </div>
      ) : (
        <>
          <div className="product-list__items">
            {currentProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
};
