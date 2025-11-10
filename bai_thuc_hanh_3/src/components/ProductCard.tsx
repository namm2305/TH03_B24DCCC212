// src/components/ProductCard.tsx

import React from 'react';
import { Product } from '../types';
import { useProducts } from '../context/ProductContext';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { dispatch } = useProducts();

  const handleDelete = () => {
    // Yêu cầu: Xóa sản phẩm với xác nhận
    if (window.confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${product.ten}" không?`)) {
      dispatch({ type: 'DELETE_PRODUCT', payload: product.id });
      alert(`Đã xóa sản phẩm: ${product.ten}`);
    }
  };

  return (
    <div className="card p-4 flex-col">
      <div>
        <h3 className="text-lg font-bold mb-2 truncate">{product.ten}</h3>
        <p className="text-sm text-muted mb-1">
          Danh mục: {product.danhMuc}
        </p>
        <p className="text-lg font-bold text-primary mb-3">
          Giá: {product.gia.toLocaleString('vi-VN')} VNĐ
        </p>
        <p className="text-sm text-muted">
          Số lượng: {product.soLuong}
        </p>
      </div>
      <div className="mt-4 flex gap-2">
        <Link 
          to={`/products/${product.id}`}
          className="btn btn-primary"
        >
          Chi tiết
        </Link>
        <Link 
          to={`/edit/${product.id}`}
          className="btn btn-warning"
        >
          Sửa
        </Link>
        <button 
          onClick={handleDelete}
          className="btn btn-danger"
        >
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;