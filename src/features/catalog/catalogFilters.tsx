import type { Category } from '../../constants';
import { CATEGORIES } from '../../constants';
import type { FilterParams, SortOrder } from './catalog-utils';
import './CatalogFilters.css';

interface CatalogFiltersProps {
  filters: FilterParams;
  sortOrder: SortOrder;
  onFilterChange: (filters: FilterParams) => void;
  onSortChange: (order: SortOrder) => void;
  onReset: () => void;
}

export const CatalogFilters = ({
  filters,
  sortOrder,
  onFilterChange,
  onSortChange,
  onReset,
}: CatalogFiltersProps) => {
  return (
    <div className="catalog-filters">
      <input
        type="text"
        className="catalog-filters__input body-text"
        placeholder="Поиск по названию..."
        value={filters.query}
        onChange={(e) => onFilterChange({ ...filters, query: e.target.value })}
      />

      <select
        className="catalog-filters__select body-text"
        value={filters.category}
        onChange={(e) =>
          onFilterChange({
            ...filters,
            category: e.target.value as Category | 'all',
          })
        }
      >
        <option value="all">Все категории</option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <div className="catalog-filters__price-group">
        <input
          type="number"
          className="catalog-filters__input catalog-filters__input--price body-text"
          placeholder="Цена от (BYN)"
          value={filters.minPrice}
          onChange={(e) =>
            onFilterChange({ ...filters, minPrice: e.target.value })
          }
          min="0"
        />
        <span className="catalog-filters__dash">—</span>
        <input
          type="number"
          className="catalog-filters__input catalog-filters__input--price body-text"
          placeholder="Цена до (BYN)"
          value={filters.maxPrice}
          onChange={(e) =>
            onFilterChange({ ...filters, maxPrice: e.target.value })
          }
          min="0"
        />
      </div>

      <select
        className="catalog-filters__select body-text"
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value as SortOrder)}
      >
        <option value="default">По умолчанию</option>
        <option value="asc">Цена: по возрастанию</option>
        <option value="desc">Цена: по убыванию</option>
      </select>

      <button className="catalog-filters__reset action-text" onClick={onReset}>
        Сбросить
      </button>
    </div>
  );
};
