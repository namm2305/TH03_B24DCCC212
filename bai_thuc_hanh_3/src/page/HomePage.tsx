// src/pages/HomePage.tsx

import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import { Category } from '../types';
import ProductList from '../components/ProductList';
import SearchFilter from '../components/SearchFilter';
import Pagination from '../components/Pagination';
import { Link } from 'react-router-dom';

const PRODUCTS_PER_PAGE = 6; // Yêu cầu: Hiển thị 6 sản phẩm mỗi trang

const HomePage: React.FC = () => {
  const { state } = useProducts();
  const allProducts = state.products;

  // State cho Tìm kiếm/Lọc
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<Category | ''>('');
  const [filterMinPrice, setFilterMinPrice] = useState<number>(0);
  const [filterMaxPrice, setFilterMaxPrice] = useState<number>(Infinity);
  
  // State cho Phân trang
  const [currentPage, setCurrentPage] = useState(1);

  // --- 1. Logic Tìm kiếm và Lọc (Tối ưu bằng useMemo) ---
  const filteredProducts = useMemo(() => {
    let result = allProducts;

    // 1. Tìm kiếm theo Tên sản phẩm
    if (searchTerm) {
      result = result.filter(product =>
        product.ten.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Lọc theo Danh mục
    if (filterCategory) {
      result = result.filter(product => product.danhMuc === filterCategory);
    }

    // 3. Lọc theo Khoảng giá
    result = result.filter(product =>
      product.gia >= filterMinPrice && product.gia <= filterMaxPrice
    );

    // *Quan trọng*: Khi bộ lọc/tìm kiếm thay đổi, reset về trang 1
    setCurrentPage(1); 
    
    return result;
  }, [allProducts, searchTerm, filterCategory, filterMinPrice, filterMaxPrice]);

  // --- 2. Logic Phân trang ---
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );
  
  const totalItemsText = `Tổng số sản phẩm: ${filteredProducts.length}. Trang hiện tại: ${currentPage}/${totalPages}`;

  return (
    <div className="container">
      <h1 className="text-xl font-bold mb-6 text-center">Trang Chủ Quản Lý Sản Phẩm</h1>
      
      {/* Thông tin Tổng quan và Nút Thêm */}
      <div className="flex justify-between items-center mb-4 border">
        <Link to="/add" className="btn btn-accent">
          + Thêm Sản Phẩm Mới
        </Link>
        <p className="text-sm text-muted">{totalItemsText}</p>
      </div>

      {/* Component Tìm kiếm và Lọc */}
      <SearchFilter 
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        setFilterCategory={setFilterCategory}
        setFilterMinPrice={setFilterMinPrice}
        setFilterMaxPrice={setFilterMaxPrice}
      />
      
      {/* Component Danh sách Sản phẩm */}
      <div className="mb-6">
        <ProductList products={currentProducts} />
      </div>

      {/* Component Phân trang */}
      <Pagination 
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
};

export default HomePage;