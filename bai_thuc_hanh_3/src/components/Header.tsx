// src/components/Header.tsx

import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header style={{ background: 'var(--primary)', color: 'white' }} className="shadow">
      <div className="container flex justify-between items-center p-4">
        <Link to="/" style={{ color: 'white' }} className="text-xl font-bold">
          Quản Lý Sản Phẩm TS
        </Link>
        <nav>
          <Link 
            to="/add"
            className="btn btn-accent"
          >
            Thêm Sản Phẩm
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;