// src/context/ProductContext.tsx

import { createContext, useReducer, useContext } from 'react';
import type { ReactNode, Dispatch, FC } from 'react';
import type { Product } from '../types'; // Import từ types.ts
import { initialProducts } from '../data/initialProducts';

// --- 1. Định nghĩa State và Action Types ---
interface ProductState {
  products: Product[];
}

// Các actions cần thiết: add, update, delete
type Action =
  | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }; // payload là id

// --- 2. Reducer Function ---
const productReducer = (state: ProductState, action: Action): ProductState => {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      // Tự động tạo ID
      const newId = Math.max(...state.products.map(p => p.id), 0) + 1;
      const newProduct: Product = { ...action.payload, id: newId };
      return { ...state, products: [...state.products, newProduct] };
    }
      
    case 'UPDATE_PRODUCT': // Chỉnh sửa thông tin sản phẩm
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
      
    case 'DELETE_PRODUCT': // Xóa sản phẩm
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };
      
    default:
      return state;
  }
};

// --- 3. Context và Provider Setup ---
interface ProductContextType {
  state: ProductState;
  dispatch: Dispatch<Action>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provider Component
export const ProductProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, { products: initialProducts });

  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

// Hook tùy chỉnh để sử dụng Context
// eslint-disable-next-line react-refresh/only-export-components
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};