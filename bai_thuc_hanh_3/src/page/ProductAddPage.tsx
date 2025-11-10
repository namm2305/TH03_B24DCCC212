// src/pages/ProductAddPage.tsx

import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';

const ProductAddPage: React.FC = () => {
  const { dispatch } = useProducts();

  const handleAddProduct = (data: Omit<Product, 'id'> | Product) => {
    // Action ADD_PRODUCT chỉ cần dữ liệu không có ID
    dispatch({ type: 'ADD_PRODUCT', payload: data as Omit<Product, 'id'> }); // Create
  };

  return (
    <div>
      <ProductForm onSubmit={handleAddProduct} />
    </div>
  );
};

export default ProductAddPage;