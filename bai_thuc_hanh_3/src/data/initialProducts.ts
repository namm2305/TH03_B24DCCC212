// src/data/initialProducts.ts

import { Product, Category } from '../types';

export const initialProducts: Product[] = [
  { id: 1, ten: 'iPhone 15 Pro', danhMuc: 'Điện tử' as Category, gia: 25000000, soLuong: 10, moTa: 'Điện thoại thông minh cao cấp.' },
  { id: 2, ten: 'Áo Thun Nam', danhMuc: 'Quần áo' as Category, gia: 150000, soLuong: 50, moTa: 'Áo thun cotton, thoáng mát.' },
  { id: 3, ten: 'Sách Lập Trình', danhMuc: 'Sách' as Category, gia: 350000, soLuong: 20, moTa: 'Sách hướng dẫn lập trình nâng cao.' },
  { id: 4, ten: 'Bánh Gạo Hàn Quốc', danhMuc: 'Đồ ăn' as Category, gia: 45000, soLuong: 100, moTa: 'Snack ăn liền.' },
  { id: 5, ten: 'Laptop Dell XPS', danhMuc: 'Điện tử' as Category, gia: 30000000, soLuong: 5, moTa: 'Máy tính xách tay mạnh mẽ.' },
  { id: 6, ten: 'Quần Jeans Nữ', danhMuc: 'Quần áo' as Category, gia: 500000, soLuong: 30, moTa: 'Quần bò co giãn.' },
  { id: 7, ten: 'Truyện Tranh', danhMuc: 'Sách' as Category, gia: 15000, soLuong: 200, moTa: 'Bộ truyện tranh thiếu nhi.' },
  { id: 8, ten: 'Socola Đen', danhMuc: 'Đồ ăn' as Category, gia: 90000, soLuong: 75, moTa: 'Socola 70% cacao.' },
  { id: 9, ten: 'Tai Nghe Bluetooth', danhMuc: 'Điện tử' as Category, gia: 2500000, soLuong: 40, moTa: 'Tai nghe chống ồn.' },
  { id: 10, ten: 'Kem Đánh Răng', danhMuc: 'Khác' as Category, gia: 55000, soLuong: 150, moTa: 'Kem đánh răng diệt khuẩn.' },
];