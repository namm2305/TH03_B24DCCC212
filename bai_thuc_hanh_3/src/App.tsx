// src/App.tsx

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import HomePage from './page/HomePage'; // Route '/'
import ProductDetail from './page/ProductDetail'; // Route '/products/:id'
import ProductAddPage from './page/ProductAddPage'; // Route '/add'
import ProductEditPage from './page/ProductEditPage'; // Route '/edit/:id'
import Header from './components/Header'; // Component điều hướng

function App() {
  return (
    <Router>
      <ProductProvider>
        <Header />
        <main className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/add" element={<ProductAddPage />} />
            <Route path="/edit/:id" element={<ProductEditPage />} />
          </Routes>
        </main>
      </ProductProvider>
    </Router>
  );
}

export default App;