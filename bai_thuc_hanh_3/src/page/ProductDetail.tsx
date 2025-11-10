// src/pages/ProductDetail.tsx

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  // Lấy tham số 'id' từ URL (Route '/products/:id')
  const { id } = useParams<{ id: string }>(); 
  const productId = Number(id);
  
  // Lấy state chứa danh sách sản phẩm từ Context
  const { state } = useProducts();

  // Tìm sản phẩm dựa trên ID
  const product = state.products.find(p => p.id === productId);

  if (!product) {
    return <div className="text-center mt-8 text-xl text-red-600">Không tìm thấy sản phẩm!</div>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-xl rounded-lg p-8">
      <h1 className="text-3xl font-bold mb-4">{product.ten}</h1>
      <hr className="mb-4"/>
      
      {/* Hiển thị chi tiết thông tin sản phẩm */}
      <p className="mb-2"><strong>ID:</strong> {product.id}</p>
      <p className="mb-2"><strong>Danh mục:</strong> {product.danhMuc}</p>
      <p className="mb-2"><strong>Giá:</strong> {product.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p className="mb-2"><strong>Số lượng tồn:</strong> {product.soLuong}</p>
      
      <h2 className="text-xl font-semibold mt-6 mb-2">Mô tả:</h2>
      <p className="text-gray-700">{product.moTa}</p>

      {/* Nút điều hướng */}
      <div className="mt-8 flex space-x-4">
        {/* Nút Chỉnh sửa sản phẩm */}
        <Link 
          to={`/edit/${product.id}`} 
          className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600 transition"
        >
          Chỉnh Sửa Sản Phẩm
        </Link>
        {/* Nút Quay lại */}
        <Link 
          to="/" 
          className="bg-gray-500 text-white py-2 px-4 rounded hover:bg-gray-600 transition"
        >
          &larr; Quay lại Trang chủ
        </Link>
      </div>
    </div>
  );
};

export default ProductDetail;