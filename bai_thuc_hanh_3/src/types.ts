// src/types.ts (Đã được cập nhật)

// Định nghĩa các Danh mục sản phẩm
export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

// Định nghĩa cấu trúc Sản phẩm (Product Interface)
export interface Product {
  id: number;
  ten: string; // Tên sản phẩm
  danhMuc: Category; // Danh mục
  gia: number; // Giá
  soLuong: number; // Số lượng
  moTa: string; // Mô tả
}