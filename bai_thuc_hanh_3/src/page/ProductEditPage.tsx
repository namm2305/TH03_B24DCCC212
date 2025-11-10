// src/pages/ProductEditPage.tsx

import React from 'react';
import { useParams } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';

const ProductEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // Lấy ID từ URL
  const productId = Number(id);
  const { state, dispatch } = useProducts();

  // Tìm sản phẩm cần chỉnh sửa
  const productToEdit = state.products.find(p => p.id === productId);

  if (!productToEdit) {
    return <div className="text-center mt-8 text-xl text-red-600">Không tìm thấy sản phẩm!</div>;
  }

  const handleUpdateProduct = (data: Omit<Product, 'id'> | Product) => {
    // Action UPDATE_PRODUCT cần dữ liệu đầy đủ có ID
    dispatch({ type: 'UPDATE_PRODUCT', payload: data as Product }); // Update
  };

  return (
    <div>
      <ProductForm initialData={productToEdit} onSubmit={handleUpdateProduct} />
    </div>
  );
};

export default ProductEditPage;