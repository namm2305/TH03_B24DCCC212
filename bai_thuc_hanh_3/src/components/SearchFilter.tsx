// src/components/SearchFilter.tsx

import React from 'react';
import { Category } from '../types';

interface SearchFilterProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setFilterCategory: (category: Category | '') => void;
  setFilterMinPrice: (price: number) => void;
  setFilterMaxPrice: (price: number) => void;
}

const allCategories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const SearchFilter: React.FC<SearchFilterProps> = ({ 
    searchTerm, setSearchTerm, setFilterCategory, setFilterMinPrice, setFilterMaxPrice 
}) => {

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    // Chuyển đổi giá trị nhập vào thành số, nếu rỗng thì là 0 (min) hoặc Infinity (max)
    const price = value ? Number(value) : (name === 'minPrice' ? 0 : Infinity);

    if (name === 'minPrice') {
      setFilterMinPrice(price);
    } else {
      setFilterMaxPrice(price);
    }
  };

  return (
    <div className="card p-4 mb-6">
      {/* 1. Tìm kiếm theo tên sản phẩm (real-time search) */}
      <div className="flex flex-wrap gap-4">
        <div style={{flex: '1', minWidth: '200px'}}>
          <label>Tìm kiếm theo Tên:</label>
          <input
            type="text"
            placeholder="Nhập tên sản phẩm..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* 2. Lọc theo Danh mục */}
        <div style={{flex: '1', minWidth: '150px'}}>
          <label>Lọc theo Danh mục:</label>
          <select
            onChange={(e) => setFilterCategory(e.target.value as Category | '')}
            defaultValue=""
          >
            <option value="">Tất cả</option>
            {allCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>

        {/* 3. Lọc theo Khoảng giá (min-max) */}
        <div style={{flex: '1', minWidth: '100px'}}>
          <label>Giá từ:</label>
          <input
            type="number"
            name="minPrice"
            placeholder="Min"
            onChange={handlePriceChange}
            min="0"
          />
        </div>

        <div style={{flex: '1', minWidth: '100px'}}>
          <label>Giá đến:</label>
          <input
            type="number"
            name="maxPrice"
            placeholder="Max"
            onChange={handlePriceChange}
            min="0"
          />
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;