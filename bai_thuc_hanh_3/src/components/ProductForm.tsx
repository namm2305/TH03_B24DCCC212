// src/components/ProductForm.tsx

import { useState } from 'react';
import type { FC, ChangeEvent, FormEvent } from 'react';
import type { Product, Category } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProductFormProps {
  initialData?: Product; // Dùng cho chỉnh sửa
  onSubmit: (data: Omit<Product, 'id'> | Product) => void;
}

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

type FormDataType = Omit<Product, 'id'> | Product;

const ProductForm: FC<ProductFormProps> = ({ initialData, onSubmit }) => {
  const navigate = useNavigate();
    
  // Khởi tạo state dựa trên initialData (sửa) hoặc giá trị mặc định (thêm)
  const [formData, setFormData] = useState<FormDataType>(
    initialData || { ten: '', danhMuc: 'Điện tử', gia: 0, soLuong: 0, moTa: '' }
  );
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = (): boolean => {
    let isValid = true;
    const newErrors: { [key: string]: string } = {};

    // Validation: Tên sản phẩm: Bắt buộc, tối thiểu 3 ký tự
    if (!formData.ten || formData.ten.length < 3) {
      newErrors.ten = 'Tên sản phẩm phải có tối thiểu 3 ký tự.';
      isValid = false;
    }

    // Validation: Giá: Bắt buộc, phải là số dương
    if (formData.gia <= 0 || isNaN(formData.gia)) {
      newErrors.gia = 'Giá phải là một số dương.';
      isValid = false;
    }

    // Validation: Số lượng: Bắt buộc, phải là số nguyên dương
    if (formData.soLuong <= 0 || isNaN(formData.soLuong) || !Number.isInteger(formData.soLuong)) {
      newErrors.soLuong = 'Số lượng phải là một số nguyên dương.';
      isValid = false;
    }

    // Validation: Danh mục: Bắt buộc chọn
    if (!formData.danhMuc) {
      newErrors.danhMuc = 'Vui lòng chọn danh mục.';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Xử lý giá trị số cho 'gia' và 'soLuong'
    const processedValue: string | number = (name === 'gia' || name === 'soLuong') ? (value ? Number(value) : 0) : value;

  setFormData(prev => ({ ...prev, [name]: processedValue } as FormDataType));
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
      // Điều hướng về trang chủ sau khi thêm/sửa thành công
      navigate('/'); 
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-6">{initialData ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}</h2>

      {/* Tên sản phẩm */}
      <div className="mb-4">
        <label>Tên sản phẩm</label>
        <input 
          type="text" 
          name="ten" 
          value={formData.ten} 
          onChange={handleChange} 
          style={{borderColor: errors.ten ? 'var(--danger)' : undefined}}
        />
        {errors.ten && <p className="text-red-500 text-sm mt-1">{errors.ten}</p>}
      </div>

      {/* Danh mục */}
      <div className="mb-4">
        <label>Danh mục</label>
        <select 
          name="danhMuc" 
          value={formData.danhMuc} 
          onChange={handleChange}
          style={{borderColor: errors.danhMuc ? 'var(--danger)' : undefined}}
        >
          <option value="">-- Chọn Danh mục --</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        {errors.danhMuc && <p className="text-red-500 text-sm mt-1">{errors.danhMuc}</p>}
      </div>
      
      {/* Giá */}
      <div className="mb-4">
        <label>Giá</label>
        <input 
          type="number" 
          name="gia" 
          value={formData.gia} 
          onChange={handleChange} 
          min="0"
          style={{borderColor: errors.gia ? 'var(--danger)' : undefined}}
        />
        {errors.gia && <p className="text-red-500 text-sm mt-1">{errors.gia}</p>}
      </div>

      {/* Số lượng */}
      <div className="mb-4">
        <label>Số lượng</label>
        <input 
          type="number" 
          name="soLuong" 
          value={formData.soLuong} 
          onChange={handleChange} 
          min="0" 
          step="1"
          style={{borderColor: errors.soLuong ? 'var(--danger)' : undefined}}
        />
        {errors.soLuong && <p className="text-red-500 text-sm mt-1">{errors.soLuong}</p>}
      </div>

      {/* Mô tả */}
      <div className="mb-6">
        <label>Mô tả</label>
        <textarea 
          name="moTa" 
          value={formData.moTa} 
          onChange={handleChange} 
          rows={3}
        ></textarea>
      </div>

      <button type="submit" className="btn btn-primary w-full">
        {initialData ? 'Cập Nhật Sản Phẩm' : 'Thêm Sản Phẩm'}
      </button>
    </form>
  );
};

export default ProductForm;